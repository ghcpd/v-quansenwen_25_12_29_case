import { User, Conversation, Message } from '../types';

export const currentUser: User = {
  id: 'user-1',
  name: 'You',
  avatar: '👤',
  status: 'online',
};

export const users: User[] = [
  currentUser,
  {
    id: 'user-2',
    name: 'Alice Johnson',
    avatar: '👩',
    status: 'online',
  },
  {
    id: 'user-3',
    name: 'Bob Smith',
    avatar: '👨',
    status: 'away',
  },
  {
    id: 'user-4',
    name: 'Carol White',
    avatar: '👧',
    status: 'offline',
  },
  {
    id: 'user-5',
    name: 'David Brown',
    avatar: '🧑',
    status: 'online',
  },
  {
    id: 'user-6',
    name: 'Emma Davis',
    avatar: '👩‍💼',
    status: 'online',
  },
];

export const conversations: Conversation[] = [
  {
    id: 'conv-1',
    name: 'Alice Johnson',
    avatar: '👩',
    lastMessage: 'Hey! How are you doing?',
    lastMessageTime: new Date('2025-12-29T10:30:00'),
    unreadCount: 2,
    participants: ['user-1', 'user-2'],
  },
  {
    id: 'conv-2',
    name: 'Bob Smith',
    avatar: '👨',
    lastMessage: 'Thanks for your help yesterday!',
    lastMessageTime: new Date('2025-12-29T09:15:00'),
    unreadCount: 0,
    participants: ['user-1', 'user-3'],
  },
  {
    id: 'conv-3',
    name: 'Carol White',
    avatar: '👧',
    lastMessage: 'See you at the meeting',
    lastMessageTime: new Date('2025-12-28T18:45:00'),
    unreadCount: 1,
    participants: ['user-1', 'user-4'],
  },
  {
    id: 'conv-4',
    name: 'David Brown',
    avatar: '🧑',
    lastMessage: 'Let me know when you are free',
    lastMessageTime: new Date('2025-12-28T14:20:00'),
    unreadCount: 0,
    participants: ['user-1', 'user-5'],
  },
  {
    id: 'conv-5',
    name: 'Emma Davis',
    avatar: '👩‍💼',
    lastMessage: 'Great job on the presentation!',
    lastMessageTime: new Date('2025-12-27T16:00:00'),
    unreadCount: 0,
    participants: ['user-1', 'user-6'],
  },
];

export const messages: Message[] = [
  // Conversation with Alice (conv-1)
  {
    id: 'msg-1',
    conversationId: 'conv-1',
    senderId: 'user-2',
    content: 'Hi there! How have you been?',
    timestamp: new Date('2025-12-29T10:25:00'),
    isRead: true,
  },
  {
    id: 'msg-2',
    conversationId: 'conv-1',
    senderId: 'user-1',
    content: 'I\'ve been great! How about you?',
    timestamp: new Date('2025-12-29T10:26:00'),
    isRead: true,
  },
  {
    id: 'msg-3',
    conversationId: 'conv-1',
    senderId: 'user-2',
    content: 'Doing well! Working on some interesting projects.',
    timestamp: new Date('2025-12-29T10:28:00'),
    isRead: false,
  },
  {
    id: 'msg-4',
    conversationId: 'conv-1',
    senderId: 'user-2',
    content: 'Hey! How are you doing?',
    timestamp: new Date('2025-12-29T10:30:00'),
    isRead: false,
  },
  // Conversation with Bob (conv-2)
  {
    id: 'msg-5',
    conversationId: 'conv-2',
    senderId: 'user-1',
    content: 'No problem! Happy to help.',
    timestamp: new Date('2025-12-29T09:10:00'),
    isRead: true,
  },
  {
    id: 'msg-6',
    conversationId: 'conv-2',
    senderId: 'user-3',
    content: 'Thanks for your help yesterday!',
    timestamp: new Date('2025-12-29T09:15:00'),
    isRead: true,
  },
  // Conversation with Carol (conv-3)
  {
    id: 'msg-7',
    conversationId: 'conv-3',
    senderId: 'user-4',
    content: 'Don\'t forget about the meeting tomorrow at 2 PM',
    timestamp: new Date('2025-12-28T18:40:00'),
    isRead: true,
  },
  {
    id: 'msg-8',
    conversationId: 'conv-3',
    senderId: 'user-1',
    content: 'Got it, I\'ll be there!',
    timestamp: new Date('2025-12-28T18:42:00'),
    isRead: true,
  },
  {
    id: 'msg-9',
    conversationId: 'conv-3',
    senderId: 'user-4',
    content: 'See you at the meeting',
    timestamp: new Date('2025-12-28T18:45:00'),
    isRead: false,
  },
  // Conversation with David (conv-4)
  {
    id: 'msg-10',
    conversationId: 'conv-4',
    senderId: 'user-5',
    content: 'Hey, I wanted to discuss the new feature',
    timestamp: new Date('2025-12-28T14:15:00'),
    isRead: true,
  },
  {
    id: 'msg-11',
    conversationId: 'conv-4',
    senderId: 'user-5',
    content: 'Let me know when you are free',
    timestamp: new Date('2025-12-28T14:20:00'),
    isRead: true,
  },
  // Conversation with Emma (conv-5)
  {
    id: 'msg-12',
    conversationId: 'conv-5',
    senderId: 'user-6',
    content: 'Great job on the presentation!',
    timestamp: new Date('2025-12-27T16:00:00'),
    isRead: true,
  },
  {
    id: 'msg-13',
    conversationId: 'conv-5',
    senderId: 'user-1',
    content: 'Thank you! I appreciate it.',
    timestamp: new Date('2025-12-27T16:05:00'),
    isRead: true,
  },
];

export const getUserById = (id: string): User | undefined => {
  return users.find(user => user.id === id);
};

export const getMessagesByConversationId = (conversationId: string): Message[] => {
  return messages.filter(msg => msg.conversationId === conversationId);
};
