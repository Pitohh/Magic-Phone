import { MockService } from './mock';
import { ApiService } from './api';

// IMPORTANT : false pour utiliser PostgreSQL via l'API
const USE_MOCK = false;

export const api = USE_MOCK ? MockService : ApiService;
export default api;
