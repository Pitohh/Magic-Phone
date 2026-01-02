import { create } from 'zustand';
import { Contact, VideoMessage } from '@/types';
import { API } from '@/services';

interface AppState {
  // Auth
  currentUserId: string | null;
  setCurrentUser: (id: string) => void;

  // Contacts
  contacts: Contact[];
  isLoading: boolean;
  fetchContacts: () => Promise<void>;

  // Messages
  messages: VideoMessage[];
  fetchMessages: () => Promise<void>;
  sendMessage: (blob: Blob, contactId: string, duration: number) => Promise<void>;
  markAsViewed: (messageId: string) => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Auth
  currentUserId: 'child-1', // Hardcodé pour MVP
  setCurrentUser: (id) => set({ currentUserId: id }),

  // Contacts
  contacts: [],
  isLoading: false,
  
  fetchContacts: async () => {
    set({ isLoading: true });
    try {
      const contacts = await API.getContacts(get().currentUserId || 'child-1');
      set({ contacts, isLoading: false });
    } catch (error) {
      console.error('Erreur fetch contacts:', error);
      set({ isLoading: false });
    }
  },

  // Messages
  messages: [],
  
  fetchMessages: async () => {
    try {
      const messages = await API.getMessages(get().currentUserId || 'child-1');
      set({ messages });
    } catch (error) {
      console.error('Erreur fetch messages:', error);
    }
  },

  sendMessage: async (blob, contactId, duration) => {
    try {
      const videoUrl = await API.uploadVideo(blob, {
        senderId: get().currentUserId || 'child-1',
        recipientId: contactId
      });

      await API.createMessage({
        senderId: get().currentUserId || 'child-1',
        recipientId: contactId,
        videoUrl,
        duration,
        size: blob.size,
        status: 'sent'
      });
    } catch (error) {
      console.error('Erreur envoi message:', error);
      throw error;
    }
  },

  markAsViewed: async (messageId) => {
    try {
      await API.markAsViewed(messageId);
      set({
        messages: get().messages.map(msg =>
          msg.id === messageId
            ? { ...msg, status: 'viewed', viewedAt: new Date().toISOString() }
            : msg
        )
      });
    } catch (error) {
      console.error('Erreur marquage vu:', error);
    }
  }
}));
