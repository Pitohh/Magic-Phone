export interface Contact {
  id: string;
  name: string;
  photoUrl: string;
  color: string;
  role: 'admin' | 'family' | 'friend';
}

export interface VideoMessage {
  id: string;
  senderId: string;
  recipientId: string;
  videoUrl: string;
  duration: number;
  fileSize: number;
  status: 'sent' | 'viewed';
  viewedAt?: string;
  createdAt: string;
}

// Pour les erreurs import.meta.env
interface ImportMeta {
  readonly env: {
    readonly VITE_USE_MOCK?: string;
    readonly VITE_SUPABASE_URL?: string;
    readonly VITE_SUPABASE_ANON_KEY?: string;
    readonly VITE_API_URL?: string;
    readonly MODE?: string;
  };
}