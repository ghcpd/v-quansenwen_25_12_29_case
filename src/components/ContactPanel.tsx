import { Conversation } from '../types';
import { EmptyState } from './EmptyState';

interface ContactPanelProps {
  conversation: Conversation | null;
}

export const ContactPanel = ({ conversation }: ContactPanelProps) => {
  if (!conversation) {
    return (
      <aside className="w-full lg:w-72 border-l border-slate-200 bg-white flex items-center justify-center">
        <EmptyState title="Details" description="Select a chat to see profile info." />
      </aside>
    );
  }

  return (
    <aside className="w-full lg:w-72 border-l border-slate-200 bg-white p-4 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <img src={conversation.avatar} alt={conversation.name} className="w-12 h-12 rounded-full object-cover" />
        <div>
          <p className="font-semibold text-slate-900">{conversation.name}</p>
          <p className="text-xs text-slate-500">{conversation.isOnline ? 'Active now' : 'Last seen recently'}</p>
        </div>
      </div>

      <div className="bg-slate-50 rounded-lg p-3 text-sm text-slate-700">
        <p className="font-semibold text-slate-800 mb-1">Chat stats</p>
        <div className="flex justify-between text-xs text-slate-500">
          <span>Messages</span>
          <span>{conversation.messages.length}</span>
        </div>
        <div className="flex justify-between text-xs text-slate-500">
          <span>Unread</span>
          <span>{conversation.unreadCount}</span>
        </div>
        <div className="flex justify-between text-xs text-slate-500">
          <span>Last activity</span>
          <span>{conversation.lastMessageTime}</span>
        </div>
      </div>

      <div className="text-xs text-slate-500 leading-relaxed">
        This is a mock contact card. In a real product, you would see richer presence, notification, and privacy controls here.
      </div>
    </aside>
  );
};
