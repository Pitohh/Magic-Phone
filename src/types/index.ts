export type Role = 'admin' | 'kid';

export interface Contact {
  id: string;
  name: string;
  photoUrl: string;
  color: string;
  role: Role;
}

export interface VideoMessage {
  id: string;
  senderId: string;
  recipientId: string;
  videoUrl: string;
  thumbnailUrl?: string;
  duration: number;
  size: number;
  createdAt: string;
  viewedAt?: string;
  status: 'uploading' | 'sent' | 'viewed';
}

export interface DailyQuota {
  userId: string;
  date: string;
  messagesSent: number;
  totalSize: number;
}

export interface User {
  id: string;
  name: string;
  role: Role;
  isPremium: boolean;
}
