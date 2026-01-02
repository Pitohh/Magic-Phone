import { create } from 'zustand';
import { api } from '@/services';
import type { Contact, VideoMessage } from '@/types';

interface AppState {
  // Données
  messages: VideoMessage[];
  contacts: Contact[];
  loading: boolean;
  isLoading: boolean; // Pour la compatibilité avec les pages enfant
  
  // Actions
  fetchMessages: () => Promise<void>;
  fetchContacts: () => Promise<void>;
  createMessage: (message: Omit<VideoMessage, 'id' | 'createdAt'>) => Promise<void>;
  sendMessage: (message: Omit<VideoMessage, 'id' | 'createdAt'>) => Promise<void>; // Alias pour createMessage
  markAsViewed: (messageId: string) => Promise<void>;
  addContact: (contact: Omit<Contact, 'id'>) => void;
  removeContact: (contactId: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // État initial
  messages: [],
  contacts: [],
  loading: false,
  isLoading: false,

  // Actions
  fetchMessages: async () => {
    set({ loading: true });
    try {
      const messages = await api.getMessages();
      set({ messages, loading: false });
    } catch (error) {
      console.error('Erreur chargement messages:', error);
      set({ loading: false });
    }
  },

  fetchContacts: async () => {
    set({ isLoading: true });
    try {
      const contacts = await api.getContacts();
      set({ contacts, isLoading: false });
    } catch (error) {
      console.error('Erreur chargement contacts:', error);
      set({ isLoading: false });
    }
  },

  createMessage: async (messageData) => {
    try {
      const newMessage = await api.createMessage(messageData);
      set((state) => ({
        messages: [newMessage, ...state.messages],
      }));
    } catch (error) {
      console.error('Erreur création message:', error);
    }
  },

  sendMessage: async (messageData) => {
    // Alias pour createMessage pour la compatibilité
    try {
      const newMessage = await api.createMessage(messageData);
      set((state) => ({
        messages: [newMessage, ...state.messages],
      }));
    } catch (error) {
      console.error('Erreur envoi message:', error);
    }
  },

  markAsViewed: async (messageId) => {
    try {
      await api.markAsViewed(messageId);
      set((state) => ({
        messages: state.messages.map((msg) =>
          msg.id === messageId
            ? { ...msg, status: 'viewed', viewedAt: new Date().toISOString() }
            : msg
        ),
      }));
    } catch (error) {
      console.error('Erreur marquage message:', error);
    }
  },

  addContact: (newContact) => {
    const contact: Contact = {
      ...newContact,
      id: `contact-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    set((state) => ({
      contacts: [...state.contacts, contact],
    }));
    console.log('✅ Contact ajouté:', contact);
  },

  removeContact: (contactId) => {
    set((state) => ({
      contacts: state.contacts.filter(c => c.id !== contactId),
    }));
    console.log('🗑️ Contact supprimé:', contactId);
  },
}));