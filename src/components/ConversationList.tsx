import { Conversation } from '../types';
import { EmptyState } from './EmptyState';

interface ConversationListProps {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

export const ConversationList = ({
  conversations,
  activeId,
  onSelect,
  search,
  onSearchChange,
}: ConversationListProps) => {
  return (
    <div className="flex flex-col h-full border-r border-slate-200 bg-white">
      <div className="p-3 border-b border-slate-200">
        <div className="text-xs uppercase tracking-wide text-slate-500 mb-2">Chats</div>
        <div className="relative">
          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search conversations"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-primary focus:outline-none"
          />
          <span className="absolute right-3 top-2.5 text-slate-400 text-xs">⌕</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {conversations.length === 0 ? (
          <EmptyState
            title={search ? 'No matches found' : 'No conversations yet'}
            description={search ? 'Try a different keyword.' : 'Start a conversation to see it appear here.'}
          />
        ) : (
          <ul className="divide-y divide-slate-100">
            {conversations.map((conv) => (
              <li
                key={conv.id}
                className={`flex gap-3 px-3 py-3 cursor-pointer transition hover:bg-slate-50 ${
                  conv.id === activeId ? 'bg-slate-100' : ''
                }`}
                onClick={() => onSelect(conv.id)}
              >
                <img src={conv.avatar} alt={conv.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-slate-800 truncate">{conv.name}</p>
                    <span className="text-xs text-slate-400 whitespace-nowrap">{conv.lastMessageTime}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm text-slate-600 truncate">{conv.lastMessagePreview}</p>
                    {conv.unreadCount > 0 && (
                      <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-white">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
