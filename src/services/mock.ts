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

export const MockService = {
  async getContacts(): Promise<Contact[]> {
    await new Promise(r => setTimeout(r, 500));
    return MOCK_CONTACTS;
  },

  async uploadVideo(file: Blob): Promise<string> {
    console.log('📤 Upload démarré...', file.size, 'bytes');
    await new Promise(r => setTimeout(r, 300)); // Réduit à 300ms
    console.log('✅ Upload terminé');
    return URL.createObjectURL(file);
  },

  async createMessage(message: Omit<VideoMessage, 'id' | 'createdAt'>): Promise<VideoMessage> {
    console.log('💾 Création message...');
    await new Promise(r => setTimeout(r, 100)); // Réduit à 100ms
    console.log('✅ Message créé');
    return {
      ...message,
      id: `msg-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
  },

  async getMessages(): Promise<VideoMessage[]> {
    await new Promise(r => setTimeout(r, 300));
    return [];
  },

  async markAsViewed(): Promise<void> {
    await new Promise(r => setTimeout(r, 100));
  }
};