import { Conversation } from '../types';

export const conversationsMock: Conversation[] = [
  {
    id: 'c1',
    name: 'Design Team',
    avatar: 'https://ui-avatars.com/api/?name=Design&background=2563eb&color=fff',
    lastMessagePreview: 'Let us finalize the hero graphics.',
    lastMessageTime: '09:45',
    unreadCount: 3,
    isOnline: true,
    messages: [
      {
        id: 'm1',
        senderId: 'self',
        senderName: 'You',
        content: 'Morning! Updated the mockups in Figma.',
        timestamp: '09:15',
      },
      {
        id: 'm2',
        senderId: 'alice',
        senderName: 'Alice',
        content: 'Great, checking now.',
        timestamp: '09:20',
      },
      {
        id: 'm3',
        senderId: 'bob',
        senderName: 'Bob',
        content: 'Let us finalize the hero graphics.',
        timestamp: '09:45',
      },
    ],
  },
  {
    id: 'c2',
    name: 'Product Crew',
    avatar: 'https://ui-avatars.com/api/?name=Product&background=475569&color=fff',
    lastMessagePreview: 'Sprint review starts at 2 PM.',
    lastMessageTime: '08:10',
    unreadCount: 0,
    isOnline: false,
    messages: [
      {
        id: 'm4',
        senderId: 'carol',
        senderName: 'Carol',
        content: 'Sprint review starts at 2 PM.',
        timestamp: '08:10',
      },
    ],
  },
  {
    id: 'c3',
    name: 'Alex Johnson',
    avatar: 'https://ui-avatars.com/api/?name=Alex+J&background=0f172a&color=fff',
    lastMessagePreview: 'Thanks for the quick turnaround!',
    lastMessageTime: 'Yesterday',
    unreadCount: 1,
    isOnline: true,
    messages: [
      {
        id: 'm5',
        senderId: 'alex',
        senderName: 'Alex',
        content: 'Thanks for the quick turnaround!',
        timestamp: 'Yesterday 18:30',
      },
    ],
  },
];
