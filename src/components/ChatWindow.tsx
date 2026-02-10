import { useEffect, useRef, useState } from 'react';
import { Conversation, Message } from '../types';
import { EmptyState } from './EmptyState';

interface ChatWindowProps {
  activeConversation: Conversation | null;
  onSend: (content: string) => void;
}

export const ChatWindow = ({ activeConversation, onSend }: ChatWindowProps) => {
  const [draft, setDraft] = useState('');
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [activeConversation]);

  const handleSend = () => {
    const trimmed = draft.trim();
    if (!trimmed || !activeConversation) return;
    onSend(trimmed);
    setDraft('');
    requestAnimationFrame(() => {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
    });
  };

  const renderMessage = (message: Message) => {
    const isSelf = message.senderId === 'self';
    return (
      <div key={message.id} className={`flex ${isSelf ? 'justify-end' : 'justify-start'}`}>
        <div
          className={`max-w-[70%] rounded-2xl px-4 py-2 text-sm shadow-sm ${
            isSelf ? 'bg-primary text-white rounded-br-sm' : 'bg-white text-slate-800 rounded-bl-sm'
          }`}
        >
          <div className="flex items-center justify-between gap-3 text-[11px] mb-1">
            <span className={`${isSelf ? 'text-white/80' : 'text-slate-500'}`}>{message.senderName}</span>
            <span className={`${isSelf ? 'text-white/80' : 'text-slate-400'}`}>{message.timestamp}</span>
          </div>
          <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
        </div>
      </div>
    );
  };

  if (!activeConversation) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-50">
        <EmptyState title="No chat selected" description="Pick a conversation from the left to start chatting." />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-50">
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-white">
        <div className="flex items-center gap-3">
          <span className={`w-2.5 h-2.5 rounded-full ${activeConversation.isOnline ? 'bg-green-500' : 'bg-slate-300'}`} />
          <div>
            <p className="font-semibold text-slate-900">{activeConversation.name}</p>
            <p className="text-xs text-slate-500">{activeConversation.isOnline ? 'Online' : 'Offline'}</p>
          </div>
        </div>
        <button className="text-xs text-primary font-semibold border border-primary rounded-full px-3 py-1 hover:bg-primary hover:text-white transition">
          View profile
        </button>
      </header>

      <div ref={listRef} className="flex-1 overflow-y-auto px-6 py-4 space-y-3 scrollbar-thin">
        {activeConversation.messages.length === 0 ? (
          <EmptyState title="No messages yet" description="Say hello to start the conversation." />
        ) : (
          activeConversation.messages.map(renderMessage)
        )}
      </div>

      <div className="border-t border-slate-200 bg-white px-4 py-3">
        <div className="flex items-end gap-3">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Type a message..."
            className="flex-1 min-h-[48px] max-h-32 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-primary focus:outline-none"
          />
          <button
            onClick={handleSend}
            className="h-10 px-4 rounded-xl bg-primary text-white text-sm font-semibold shadow-sm hover:bg-blue-600 disabled:opacity-50"
            disabled={!draft.trim()}
          >
            Send
          </button>
        </div>
        <p className="text-[11px] text-slate-400 mt-1">Enter to send · Shift+Enter for newline</p>
      </div>
    </div>
  );
};
