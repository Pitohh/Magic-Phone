import { Contact, VideoMessage } from '@/types';

const MOCK_CONTACTS: Contact[] = [
  { 
    id: 'parent-1', 
    name: 'Papa', 
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', 
    color: '#3B82F6', 
    role: 'admin' 
  },
  { 
    id: 'parent-2', 
    name: 'Maman', 
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400', 
    color: '#EC4899', 
    role: 'admin' 
  },
  { 
    id: 'parent-3', 
    name: 'Mamie', 
    photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400', 
    color: '#10B981', 
    role: 'admin' 
  }
];

// Stockage persistant localStorage
const STORAGE_KEY = 'magic-interphone-messages';

const getStoredMessages = (): VideoMessage[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

const saveMessages = (messages: VideoMessage[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
};

export const MockService = {
  async getContacts(): Promise<Contact[]> {
    await new Promise(r => setTimeout(r, 500));
    return MOCK_CONTACTS;
  },

  async uploadVideo(file: Blob): Promise<string> {
    console.log('📤 Upload mock:', file.size, 'bytes');
    await new Promise(r => setTimeout(r, 300));
    return URL.createObjectURL(file);
  },

  async createMessage(message: Omit<VideoMessage, 'id' | 'createdAt'>): Promise<VideoMessage> {
    const newMsg: VideoMessage = {
      ...message,
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString()
    };
    
    const messages = getStoredMessages();
    messages.unshift(newMsg);
    saveMessages(messages);
    
    console.log('✅ Message sauvegardé:', newMsg.id);
    return newMsg;
  },

  async getMessages(): Promise<VideoMessage[]> {
    await new Promise(r => setTimeout(r, 300));
    return getStoredMessages();
  },

  async markAsViewed(messageId: string): Promise<void> {
    const messages = getStoredMessages();
    const updated = messages.map(msg => {
      if (msg.id === messageId) {
        return { 
          ...msg, 
          status: 'viewed' as const, // Type assertion explicite
          viewedAt: new Date().toISOString() 
        };
      }
      return msg;
    });
    saveMessages(updated);
  }
};