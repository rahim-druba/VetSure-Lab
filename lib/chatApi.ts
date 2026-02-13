import { supabaseUrl } from './supabase';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

/** Convert app messages to /api/chat contents format (role + parts). */
function toContents(messages: ChatMessage[]): { role: string; parts: { text: string }[] }[] {
  return messages.map((m) => ({
    role: m.role,
    parts: [{ text: m.content }],
  }));
}

/**
 * Send chat message. Uses Netlify /api/chat when same-origin (production);
 * falls back to Supabase Edge Function when configured (e.g. local dev).
 */
export async function sendChatMessage(
  messages: ChatMessage[],
  systemContext?: string
): Promise<{ content: string } | { error: string }> {
  // Prefer same-origin /api/chat (Netlify function or Vite proxy)
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: toContents(messages),
        config: {
          systemInstruction: systemContext,
          temperature: 0.5,
        },
      }),
    });
    const data = (await res.json()) as { text?: string; error?: string };
    if (res.ok && (data.text !== undefined || data.error)) {
      if (data.error) return { error: data.error };
      return { content: data.text ?? '' };
    }
    if (res.status === 404 && supabaseUrl) {
      // No /api/chat (e.g. local dev without proxy) → use Supabase
      return sendChatMessageSupabase(messages, systemContext);
    }
    return { error: data?.error || 'Request failed' };
  } catch (e) {
    if (supabaseUrl) return sendChatMessageSupabase(messages, systemContext);
    return { error: e instanceof Error ? e.message : 'Network error' };
  }
}

async function sendChatMessageSupabase(
  messages: ChatMessage[],
  systemContext?: string
): Promise<{ content: string } | { error: string }> {
  const url = `${supabaseUrl}/functions/v1/chat-with-groq`;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
        systemContext,
      }),
    });
    const data = await res.json();
    if (!res.ok) return { error: data?.error || 'Request failed' };
    if (data.error) return { error: data.error };
    return { content: data.content || '' };
  } catch (e) {
    return { error: e instanceof Error ? e.message : 'Network error' };
  }
}
