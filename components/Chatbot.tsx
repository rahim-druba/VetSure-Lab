import React, { useState, useRef, useEffect, useContext } from 'react';
import { MessageCircle, X, Send, Loader2 } from 'lucide-react';
import { LanguageContext } from '../App';
import { useChat } from '../context/ChatContext';
import { sendChatMessage } from '../lib/chatApi';
import type { ChatMessage } from '../lib/chatApi';

interface ChatbotProps {
  systemContext?: string;
  /** Optional: only show on these paths */
  showOnPaths?: string[];
}

const Chatbot: React.FC<ChatbotProps> = ({ systemContext, showOnPaths }) => {
  const { lang } = useContext(LanguageContext);
  const { pendingMessage, consumePendingMessage } = useChat();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const location = window.location.pathname;

  const visible = showOnPaths
    ? showOnPaths.some((p) => location === p || location.startsWith(p + '/'))
    : true;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Open chat and pre-fill when another component requests it (e.g. Services page AI prompts)
  useEffect(() => {
    if (!pendingMessage) return;
    const msg = consumePendingMessage();
    if (msg) {
      setOpen(true);
      setInput(msg);
    }
  }, [pendingMessage]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput('');
    setMessages((m) => [...m, { role: 'user', content: text }]);
    setLoading(true);
    setError(null);
    const newHistory: ChatMessage[] = [...messages, { role: 'user', content: text }];
    const result = await sendChatMessage(newHistory, systemContext);
    setLoading(false);
    if ('error' in result) {
      setError(result.error);
      setMessages((m) => m.slice(0, -1));
    } else {
      setMessages((m) => [...m, { role: 'assistant', content: result.content }]);
    }
  };

  if (!visible) return null;

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#d5af34] hover:bg-[#c49d2a] shadow-lg hover:shadow-xl transition-all flex items-center justify-center"
        aria-label="Open chat"
      >
        {open ? <X size={24} className="text-[#1a3f71]" strokeWidth={2} /> : <MessageCircle size={24} className="text-white" strokeWidth={2} />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] bg-white rounded-xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-[#1a3f71] text-white px-4 py-3 flex items-center justify-between">
            <span className="font-bold text-sm uppercase tracking-wide flex items-center gap-2">
              <MessageCircle size={18} /> VetSure Lab AI Assistant
            </span>
          </div>
          <div className="flex-1 overflow-y-auto max-h-[340px] p-4 space-y-3 bg-slate-50">
            {messages.length === 0 && (
              <p className="text-slate-500 text-sm">
                {lang === 'EN' && 'Ask about labs, vets, test prices, or our services.'}
                {lang === 'KK' && 'Зертханалар, дәрігерлер, тест бағасы немесе қызметтер туралы сұраңыз.'}
                {lang === 'RU' && 'Спросите о лабораториях, ветврачах, ценах на анализы или наших услугах.'}
                {lang === 'KK' && 'Зертханалар, дәрігерлер, тест бағасы немесе қызметтер туралы сұраңыз.'}
                {lang === 'RU' && 'Спросите о лабораториях, ветврачах, ценах на анализы или наших услугах.'}
              </p>
            )}
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${
                    m.role === 'user'
                      ? 'bg-[#1a3f71] text-white'
                      : 'bg-white border border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{m.content}</div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 rounded-lg px-3 py-2">
                  <Loader2 size={18} className="animate-spin text-[#1a3f71]" />
                </div>
              </div>
            )}
            {error && (
              <p className="text-red-600 text-xs">{error}</p>
            )}
            <div ref={bottomRef} />
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="p-3 border-t border-slate-200 flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={lang === 'EN' ? 'Type your question...' : lang === 'KK' ? 'Сұрағыңызды енгізіңіз...' : 'Введите вопрос...'}
              className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#d5af34]/30 focus:border-[#d5af34] outline-none"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-[#1a3f71] text-white p-2 rounded-lg hover:bg-[#0d2547] disabled:opacity-50 transition-colors"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;
