import { createClient } from '@supabase/supabase-js';
import { Contact, VideoMessage } from '@/types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder';

export const supabase = createClient(supabaseUrl, supabaseKey);

export const SupabaseService = {
  // Contacts
  async getContacts(childId: string): Promise<Contact[]> {
    const { data, error } = await supabase
      .from('contacts')
      .select('*')
      .eq('child_id', childId);
    
    if (error) throw error;
    return data || [];
  },

  // Upload vidéo
  async uploadVideo(file: Blob, metadata: { senderId: string; recipientId: string }): Promise<string> {
    const fileName = `${metadata.senderId}/${Date.now()}.webm`;
    
    const { data, error } = await supabase.storage
      .from('videos')
      .upload(fileName, file);
    
    if (error) throw error;
    
    const { data: urlData } = supabase.storage
      .from('videos')
      .getPublicUrl(fileName);
    
    return urlData.publicUrl;
  },

  // Créer message
  async createMessage(message: Omit<VideoMessage, 'id' | 'createdAt'>): Promise<VideoMessage> {
    const { data, error } = await supabase
      .from('messages')
      .insert({
        sender_id: message.senderId,
        recipient_id: message.recipientId,
        video_url: message.videoUrl,
        duration: message.duration,
        file_size: message.size,
        status: message.status
      })
      .select()
      .single();
    
    if (error) throw error;
    
    return {
      id: data.id,
      senderId: data.sender_id,
      recipientId: data.recipient_id,
      videoUrl: data.video_url,
      duration: data.duration,
      size: data.file_size,
      createdAt: data.created_at,
      viewedAt: data.viewed_at,
      status: data.status
    };
  },

  // Messages reçus
  async getMessages(userId: string): Promise<VideoMessage[]> {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .or(`sender_id.eq.${userId},recipient_id.eq.${userId}`)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    
    return (data || []).map(msg => ({
      id: msg.id,
      senderId: msg.sender_id,
      recipientId: msg.recipient_id,
      videoUrl: msg.video_url,
      duration: msg.duration,
      size: msg.file_size,
      createdAt: msg.created_at,
      viewedAt: msg.viewed_at,
      status: msg.status
    }));
  },

  // Marquer comme vu
  async markAsViewed(messageId: string): Promise<void> {
    const { error } = await supabase
      .from('messages')
      .update({ 
        status: 'viewed',
        viewed_at: new Date().toISOString()
      })
      .eq('id', messageId);
    
    if (error) throw error;
  }
};
