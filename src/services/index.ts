import { MockService } from './mock';
import { SupabaseService } from './supabase';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export const API = USE_MOCK ? MockService : SupabaseService;

console.log(`🔧 Backend: ${USE_MOCK ? 'Mock' : 'Supabase'}`);
