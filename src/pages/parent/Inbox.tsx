import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Play } from 'lucide-react';

export default function ParentInbox() {
  const navigate = useNavigate();
  const { messages, fetchMessages, contacts } = useAppStore();

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const getContactName = (senderId: string) => {
    const contact = contacts.find(c => c.id === senderId);
    return contact?.name || 'Inconnu';
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <header className="mb-8">
        <h1 className="text-5xl font-bold text-primary mb-2">
          Mes Messages
        </h1>
        <p className="text-muted text-xl">
          {messages.length} message{messages.length > 1 ? 's' : ''}
        </p>
      </header>

      <div className="grid gap-4 max-w-4xl mx-auto">
        {messages.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted text-2xl">
              Aucun message pour le moment
            </p>
          </div>
        ) : (
          messages.map(msg => (
            <button
              key={msg.id}
              onClick={() => navigate(`/parent/player/${msg.id}`)}
              className="bg-surface p-6 rounded-lg hover:bg-primary/10 transition-colors text-left relative group"
            >
              <div className="flex items-center gap-6">
                <div className="relative w-40 h-24 bg-background rounded overflow-hidden flex-shrink-0">
                  <video
                    src={msg.videoUrl}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                    <Play className="text-primary" size={40} fill="currentColor" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold text-text">
                      {getContactName(msg.senderId)}
                    </h3>
                    {msg.status !== 'viewed' && (
                      <span className="px-3 py-1 bg-primary rounded-full text-background text-sm font-bold">
                        NOUVEAU
                      </span>
                    )}
                  </div>
                  
                  <p className="text-muted text-lg">
                    {formatDistanceToNow(new Date(msg.createdAt), { 
                      addSuffix: true,
                      locale: fr 
                    })}
                  </p>
                  
                  <p className="text-muted text-base mt-1">
                    Durée : {msg.duration}s
                  </p>
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
