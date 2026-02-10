# Web IM - Instant Messaging Application

A modern, responsive instant messaging web application built with React, TypeScript, and Tailwind CSS.

## 🚀 Tech Stack

- **React 18.2** - UI library for building component-based interfaces
- **TypeScript 5.2** - Type-safe JavaScript
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **Vite 5.0** - Fast build tool and development server
- **pnpm** - Fast, disk space efficient package manager

## 📁 Folder Structure

```
web-im-app/
├── src/
│   ├── components/           # React components
│   │   ├── ChatWindow.tsx    # Main chat interface with messages
│   │   ├── ContactPanel.tsx  # Right panel showing contact details
│   │   ├── ConversationItem.tsx  # Individual conversation list item
│   │   ├── ConversationList.tsx  # Left panel with all conversations
│   │   ├── MessageBubble.tsx     # Individual message bubble
│   │   └── MessageInput.tsx      # Message input with send button
│   ├── data/
│   │   └── mockData.ts       # Mock data for users, conversations, messages
│   ├── types/
│   │   └── index.ts          # TypeScript interfaces and types
│   ├── App.tsx               # Main application component
│   ├── main.tsx              # Application entry point
│   └── index.css             # Global styles with Tailwind directives
├── index.html                # HTML entry point
├── package.json              # Project dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── postcss.config.js         # PostCSS configuration
├── vite.config.ts            # Vite configuration
└── README.md                 # This file
```

## 🎨 Features

### Core Features
- **3-Column Layout**: Conversations list, chat window, and contact panel
- **Responsive Design**: Mobile-friendly with switchable panels on small screens
- **Real-time Message Sending**: Send messages with Enter key or Send button
- **Conversation Search**: Filter conversations by name
- **Unread Filter**: Toggle to show only unread conversations
- **Auto-mark as Read**: Conversations marked as read when opened
- **Status Indicators**: Online, away, and offline status for contacts
- **Unread Badges**: Visual indicators for unread message counts
- **Empty States**: Proper handling for no conversations, no messages, and no search results

### UI/UX Features
- Clean, modern instant messaging interface
- Message bubbles aligned by sender (self vs others)
- Timestamps for messages in human-readable format
- Auto-scroll to latest messages
- Avatar emojis for users
- Highlighted active conversation
- Responsive mobile navigation with tabs

### Interactive Features Implemented
1. ✅ **Send Message** - Type and send messages with Enter or Shift+Enter
2. ✅ **Search Conversations** - Real-time search filtering
3. ✅ **Unread-only Filter** - Toggle to show only unread conversations
4. ✅ **Mark as Read** - Auto-mark conversations as read when opened

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- pnpm installed (if not: `npm install -g pnpm`)

### Steps

1. **Navigate to project directory:**
   ```bash
   cd c:\Users\v-quansenwen\work\bug-related\UI\1229\Claude-Sonnet-4.5
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Start development server:**
   ```bash
   pnpm dev
   ```

4. **Open browser:**
   - Navigate to `http://localhost:5173` (or the URL shown in terminal)

## 🎮 How to Use

### Desktop View
1. **Left Panel**: Browse and search conversations
2. **Middle Panel**: View and send messages in the selected conversation
3. **Right Panel**: View contact details and conversation info

### Mobile View
1. Use the tabs at the top to switch between:
   - **Chats**: View conversation list
   - **Messages**: View active chat
   - **Info**: View contact details

### Interactions
- Click on a conversation to open it
- Type in the message input and press Enter to send
- Use Shift+Enter for multi-line messages
- Use the search box to filter conversations
- Toggle "Show unread only" to filter by unread status

## 🔧 Development Scripts

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Run TypeScript linter
pnpm lint
```

## 📊 Data Structure

### TypeScript Interfaces

```typescript
interface User {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
}

interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  timestamp: Date;
  isRead: boolean;
}

interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage?: string;
  lastMessageTime?: Date;
  unreadCount: number;
  participants: string[];
}
```

## ⚠️ Known Limitations

1. **No Backend**: All data is mocked and stored in-memory
2. **No Persistence**: Messages and state reset on page reload
3. **No Real-time Updates**: No WebSocket or polling for live updates
4. **Limited Features**: No file sharing, voice/video calls, or group chats
5. **Mock Authentication**: No user authentication system
6. **Single User**: Only one user (current user) can send messages
7. **Static Contacts**: Contact list is predefined and cannot be modified

## 🎯 Component Architecture

- **App.tsx**: Main application state management and layout orchestration
- **ConversationList**: Manages conversation filtering and selection
- **ChatWindow**: Displays messages and handles message sending
- **ContactPanel**: Shows detailed information about the selected contact
- **MessageBubble**: Renders individual messages with proper styling
- **MessageInput**: Handles user input with keyboard shortcuts
- **ConversationItem**: Displays conversation preview with unread badges

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 Notes

- This is a UI-focused demonstration project
- All timestamps are localized to the user's timezone
- The application uses emoji avatars instead of images for simplicity
- State management is handled with React hooks (useState)
- No external state management library is needed for this scope

---

**Built with ❤️ as a UI case study for instant messaging applications**
