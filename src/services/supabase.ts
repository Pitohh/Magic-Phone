import { createClient } from '@supabase/supabase-js';
import type { Contact, VideoMessage } from '@/types';

// Configuration sécurisée
const getEnv = (key: string, defaultValue: string = ''): string => {
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    const value = (import.meta.env as any)[key];
    return value || defaultValue;
  }
  return defaultValue;
};

const supabaseUrl = getEnv('VITE_SUPABASE_URL', 'https://placeholder.supabase.co');
const supabaseKey = getEnv('VITE_SUPABASE_ANON_KEY', 'placeholder');

export const supabase = createClient(supabaseUrl, supabaseKey);

export const SupabaseService = {
  async getContacts(): Promise<Contact[]> {
    const { data, error } = await supabase
      .from('contacts')
      .select('*')
      .order('name');

    if (error) throw error;
    return data || [];
  },

  async uploadVideo(file: Blob): Promise<string> {
    const fileName = `video-${Date.now()}-${Math.random().toString(36).substr(2, 9)}.webm`;
    
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('videos')
      .upload(fileName, file);

    if (uploadError) throw uploadError;

    const { data: urlData } = supabase.storage
      .from('videos')
      .getPublicUrl(fileName);

    return urlData.publicUrl;
  },

  async createMessage(message: Omit<VideoMessage, 'id' | 'createdAt'>): Promise<VideoMessage> {
    const newMessage = {
      ...message,
      created_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from('messages')
      .insert([newMessage])
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      senderId: data.sender_id,
      recipientId: data.recipient_id,
      videoUrl: data.video_url,
      duration: data.duration,
      fileSize: data.file_size,
      status: data.status,
      viewedAt: data.viewed_at,
      createdAt: data.created_at,
    };
  },

  async getMessages(): Promise<VideoMessage[]> {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return (data || []).map((item) => ({
      id: item.id,
      senderId: item.sender_id,
      recipientId: item.recipient_id,
      videoUrl: item.video_url,
      duration: item.duration,
      fileSize: item.file_size,
      status: item.status,
      viewedAt: item.viewed_at,
      createdAt: item.created_at,
    }));
  },

  async markAsViewed(messageId: string): Promise<void> {
    const { error } = await supabase
      .from('messages')
      .update({ 
        status: 'viewed', 
        viewed_at: new Date().toISOString() 
      })
      .eq('id', messageId);

    if (error) throw error;
  },
};