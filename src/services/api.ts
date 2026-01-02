import type { Contact, VideoMessage } from '@/types';

const API_URL = 'http://localhost:3001/api';

export const ApiService = {
  async getContacts(): Promise<Contact[]> {
    try {
      const response = await fetch(`${API_URL}/contacts`);
      if (!response.ok) throw new Error('Failed to fetch contacts');
      
      const result = await response.json();
      if (!result.success) throw new Error(result.error || 'API error');
      
      return result.data.map((item: any) => ({
        id: item.id,
        name: item.name,
        photoUrl: item.photo_url,
        color: item.color,
        role: item.role as 'admin' | 'family' | 'friend'
      }));
    } catch (error) {
      console.error('Error in getContacts:', error);
      throw error;
    }
  },

  async uploadVideo(file: Blob): Promise<string> {
    // Pour le MVP, on utilise toujours les URLs blob
    console.log('📤 Uploading video:', file.size, 'bytes');
    return URL.createObjectURL(file);
  },

  async createMessage(message: Omit<VideoMessage, 'id' | 'createdAt'>): Promise<VideoMessage> {
    try {
      const response = await fetch(`${API_URL}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message)
      });
      
      if (!response.ok) throw new Error('Failed to create message');
      
      const result = await response.json();
      if (!result.success) throw new Error(result.error || 'API error');
      
      const data = result.data;
      return {
        id: data.id,
        senderId: data.sender_id,
        recipientId: data.recipient_id,
        videoUrl: data.video_url,
        duration: data.duration,
        fileSize: data.file_size,
        status: data.status as 'sent' | 'viewed',
        viewedAt: data.viewed_at,
        createdAt: data.created_at
      };
    } catch (error) {
      console.error('Error in createMessage:', error);
      throw error;
    }
  },

  async getMessages(): Promise<VideoMessage[]> {
    try {
      const response = await fetch(`${API_URL}/messages`);
      if (!response.ok) throw new Error('Failed to fetch messages');
      
      const result = await response.json();
      if (!result.success) throw new Error(result.error || 'API error');
      
      return result.data.map((item: any) => ({
        id: item.id,
        senderId: item.sender_id,
        recipientId: item.recipient_id,
        videoUrl: item.video_url,
        duration: item.duration,
        fileSize: item.file_size,
        status: item.status as 'sent' | 'viewed',
        viewedAt: item.viewed_at,
        createdAt: item.created_at
      }));
    } catch (error) {
      console.error('Error in getMessages:', error);
      throw error;
    }
  },

  async markAsViewed(messageId: string): Promise<void> {
    try {
      const response = await fetch(`${API_URL}/messages/${messageId}/view`, {
        method: 'PUT'
      });
      
      if (!response.ok) throw new Error('Failed to mark as viewed');
      
      const result = await response.json();
      if (!result.success) throw new Error(result.error || 'API error');
    } catch (error) {
      console.error('Error in markAsViewed:', error);
      throw error;
    }
  },

  async addContact(contact: Omit<Contact, 'id'>): Promise<Contact> {
    try {
      const response = await fetch(`${API_URL}/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contact)
      });
      
      if (!response.ok) throw new Error('Failed to add contact');
      
      const result = await response.json();
      if (!result.success) throw new Error(result.error || 'API error');
      
      const data = result.data;
      return {
        id: data.id,
        name: data.name,
        photoUrl: data.photo_url,
        color: data.color,
        role: data.role as 'admin' | 'family' | 'friend'
      };
    } catch (error) {
      console.error('Error in addContact:', error);
      throw error;
    }
  },

  async removeContact(contactId: string): Promise<void> {
    try {
      const response = await fetch(`${API_URL}/contacts/${contactId}`, {
        method: 'DELETE'
      });
      
      if (!response.ok) throw new Error('Failed to remove contact');
      
      const result = await response.json();
      if (!result.success) throw new Error(result.error || 'API error');
    } catch (error) {
      console.error('Error in removeContact:', error);
      throw error;
    }
  }
};
