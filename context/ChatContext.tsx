import React, { createContext, useContext, useCallback, useState } from 'react';

type ChatContextType = {
  openChatWithMessage: (message: string) => void;
  pendingMessage: string | null;
  consumePendingMessage: () => string | null;
};

const ChatContext = createContext<ChatContextType>({
  openChatWithMessage: () => {},
  pendingMessage: null,
  consumePendingMessage: () => null,
});

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [pendingMessage, setPendingMessage] = useState<string | null>(null);

  const openChatWithMessage = useCallback((message: string) => {
    setPendingMessage(message);
  }, []);

  const consumePendingMessage = useCallback(() => {
    const msg = pendingMessage;
    setPendingMessage(null);
    return msg;
  }, [pendingMessage]);

  return (
    <ChatContext.Provider value={{ openChatWithMessage, pendingMessage, consumePendingMessage }}>
      {children}
    </ChatContext.Provider>
  );
}

export const useChat = () => useContext(ChatContext);
