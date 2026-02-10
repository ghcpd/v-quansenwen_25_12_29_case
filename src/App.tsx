import { useState } from 'react';
import { ConversationList } from './components/ConversationList';
import { ChatWindow } from './components/ChatWindow';
import { ContactPanel } from './components/ContactPanel';
import { conversations as initialConversations, messages as initialMessages, currentUser } from './data/mockData';
import { Conversation, Message } from './types';

function App() {
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [showMobilePanel, setShowMobilePanel] = useState<'conversations' | 'chat' | 'contact'>('conversations');

  const activeConversation = conversations.find((c) => c.id === activeConversationId) || null;
  const activeMessages = messages.filter((m) => m.conversationId === activeConversationId);

  const handleSelectConversation = (id: string) => {
    setActiveConversationId(id);
    setShowMobilePanel('chat');
    
    // Mark conversation as read
    setConversations((prevConversations) =>
      prevConversations.map((conv) =>
        conv.id === id ? { ...conv, unreadCount: 0 } : conv
      )
    );

    // Mark messages as read
    setMessages((prevMessages) =>
      prevMessages.map((msg) =>
        msg.conversationId === id ? { ...msg, isRead: true } : msg
      )
    );
  };

  const handleSendMessage = (content: string) => {
    if (!activeConversationId) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      conversationId: activeConversationId,
      senderId: currentUser.id,
      content,
      timestamp: new Date(),
      isRead: true,
    };

    setMessages([...messages, newMessage]);

    // Update conversation's last message
    setConversations((prevConversations) =>
      prevConversations.map((conv) =>
        conv.id === activeConversationId
          ? {
              ...conv,
              lastMessage: content,
              lastMessageTime: new Date(),
            }
          : conv
      )
    );
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Web IM</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setShowMobilePanel('conversations')}
              className={`px-3 py-1 rounded text-sm ${
                showMobilePanel === 'conversations'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              Chats
            </button>
            {activeConversationId && (
              <>
                <button
                  onClick={() => setShowMobilePanel('chat')}
                  className={`px-3 py-1 rounded text-sm ${
                    showMobilePanel === 'chat'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  Messages
                </button>
                <button
                  onClick={() => setShowMobilePanel('contact')}
                  className={`px-3 py-1 rounded text-sm ${
                    showMobilePanel === 'contact'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  Info
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Conversation List - Left Panel */}
        <div
          className={`w-full lg:w-80 lg:block flex-shrink-0 ${
            showMobilePanel === 'conversations' ? 'block' : 'hidden'
          }`}
        >
          <ConversationList
            conversations={conversations}
            activeConversationId={activeConversationId}
            onSelectConversation={handleSelectConversation}
          />
        </div>

        {/* Chat Window - Middle Panel */}
        <div
          className={`flex-1 lg:block ${showMobilePanel === 'chat' ? 'block' : 'hidden'}`}
        >
          <ChatWindow
            conversation={activeConversation}
            messages={activeMessages}
            onSendMessage={handleSendMessage}
          />
        </div>

        {/* Contact Panel - Right Panel */}
        <div
          className={`w-full lg:w-80 lg:block flex-shrink-0 ${
            showMobilePanel === 'contact' ? 'block' : 'hidden'
          }`}
        >
          <ContactPanel conversation={activeConversation} />
        </div>
      </div>
    </div>
  );
}

export default App;
