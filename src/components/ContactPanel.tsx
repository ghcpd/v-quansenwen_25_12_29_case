import { Conversation, User } from '../types';
import { getUserById } from '../data/mockData';

interface ContactPanelProps {
  conversation: Conversation | null;
}

export const ContactPanel = ({ conversation }: ContactPanelProps) => {
  if (!conversation) {
    return (
      <div className="h-full bg-gray-50 border-l border-gray-200 p-6 flex flex-col items-center justify-center text-gray-500">
        <div className="text-5xl mb-3">👥</div>
        <p>No conversation selected</p>
      </div>
    );
  }

  const otherParticipant: User | undefined = getUserById(
    conversation.participants.find((id) => id !== 'user-1') || ''
  );

  return (
    <div className="h-full bg-white border-l border-gray-200 overflow-y-auto">
      <div className="p-6">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="text-6xl mb-3">{conversation.avatar}</div>
          <h2 className="text-xl font-bold text-gray-900 mb-1">{conversation.name}</h2>
          {otherParticipant && (
            <div className="flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  otherParticipant.status === 'online'
                    ? 'bg-green-500'
                    : otherParticipant.status === 'away'
                    ? 'bg-yellow-500'
                    : 'bg-gray-400'
                }`}
              />
              <span className="text-sm text-gray-600 capitalize">{otherParticipant.status}</span>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Chat Information</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Messages</span>
                <span className="text-gray-900 font-medium">
                  {conversation.lastMessage ? 'Active' : 'No messages'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Unread</span>
                <span className="text-gray-900 font-medium">{conversation.unreadCount}</span>
              </div>
            </div>
          </div>

          {otherParticipant && (
            <div className="border-t border-gray-200 pt-4">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Contact Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Name</span>
                  <span className="text-gray-900 font-medium">{otherParticipant.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status</span>
                  <span className="text-gray-900 font-medium capitalize">
                    {otherParticipant.status}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Actions</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-gray-700">
                View shared media
              </button>
              <button className="w-full px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-gray-700">
                Mute notifications
              </button>
              <button className="w-full px-4 py-2 text-sm bg-red-50 hover:bg-red-100 rounded-lg transition-colors text-red-600">
                Delete conversation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
