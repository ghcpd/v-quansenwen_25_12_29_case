import { useMemo, useState } from 'react';
import { conversationsMock } from './data/mockData';
import { Conversation } from './types';
import { ConversationList } from './components/ConversationList';
import { ChatWindow } from './components/ChatWindow';
import { ContactPanel } from './components/ContactPanel';

const getTimeLabel = () => {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const App = () => {
  const [conversations, setConversations] = useState<Conversation[]>(conversationsMock);
  const [activeId, setActiveId] = useState<string | null>(conversationsMock[0]?.id ?? null);
  const [search, setSearch] = useState('');

  const filteredConversations = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return conversations;
    return conversations.filter((c) =>
      c.name.toLowerCase().includes(q) || c.lastMessagePreview.toLowerCase().includes(q),
    );
  }, [conversations, search]);

  const activeConversation = conversations.find((c) => c.id === activeId) ?? null;

  const handleSelectConversation = (id: string) => {
    setActiveId(id);
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c)),
    );
  };

  const handleSendMessage = (content: string) => {
    if (!activeConversation) return;
    const timestamp = getTimeLabel();
    const newMessage = {
      id: `${activeConversation.id}-${Date.now()}`,
      senderId: 'self',
      senderName: 'You',
      content,
      timestamp,
    };

    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id !== activeConversation.id) return conv;
        const updatedMessages = [...conv.messages, newMessage];
        return {
          ...conv,
          messages: updatedMessages,
          lastMessagePreview: content,
          lastMessageTime: timestamp,
          unreadCount: 0,
        };
      }),
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-white">
      <div className="max-w-6xl mx-auto py-8 px-4">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Web IM</p>
            <h1 className="text-2xl font-bold text-slate-900">Instant Messaging Workspace</h1>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 bg-white px-3 py-1.5 rounded-full shadow-sm">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span>All systems go</span>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row bg-white rounded-2xl shadow-xl overflow-hidden h-[80vh] border border-slate-200">
          <div className="lg:w-80 w-full h-[32vh] lg:h-auto">
            <ConversationList
              conversations={filteredConversations}
              activeId={activeId}
              onSelect={handleSelectConversation}
              search={search}
              onSearchChange={setSearch}
            />
          </div>

          <div className="flex-1 border-t lg:border-t-0 lg:border-l lg:border-r border-slate-200 min-h-[40vh]">
            <ChatWindow activeConversation={activeConversation} onSend={handleSendMessage} />
          </div>

          <div className="lg:w-72 w-full h-[28vh] lg:h-auto">
            <ContactPanel conversation={activeConversation} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
