import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { Settings, Play, CheckCircle, Clock, User } from 'lucide-react';

export default function ParentDashboard() {
  const { messages, contacts, fetchMessages, fetchContacts } = useAppStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchMessages(), fetchContacts()]);
      setLoading(false);
    };
    loadData();
  }, [fetchMessages, fetchContacts]);

  const getContactName = (contactId: string) => {
    const contact = contacts.find(c => c.id === contactId);
    return contact?.name || 'Inconnu';
  };

  const getContactPhoto = (contactId: string) => {
    const contact = contacts.find(c => c.id === contactId);
    return contact?.photoUrl;
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);

      if (diffMins < 1) return 'À l\'instant';
      if (diffMins < 60) return `Il y a ${diffMins} min`;
      if (diffHours < 24) return `Il y a ${diffHours} h`;
      if (diffDays === 1) return 'Hier';
      if (diffDays < 7) return `Il y a ${diffDays} jours`;
      
      return date.toLocaleDateString('fr-FR');
    } catch {
      return 'Date inconnue';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-text text-xl">Chargement des messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-5xl font-bold text-primary">Magic Interphone</h1>
          <p className="text-text text-lg mt-2">Messages reçus</p>
        </div>
        
        <div className="flex items-center gap-4">
          <Link 
            to="/parent/settings" 
            className="w-12 h-12 bg-surface rounded-full flex items-center justify-center hover:bg-primary transition-colors"
          >
            <Settings className="text-text" size={24} />
          </Link>
          <Link 
            to="/kid" 
            className="px-6 py-3 bg-primary text-background rounded-lg font-bold hover:scale-105 transition-transform"
          >
            Mode Enfant
          </Link>
        </div>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface p-6 rounded-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <Play className="text-primary" size={24} />
            </div>
            <div>
              <p className="text-text text-2xl font-bold">{messages.length}</p>
              <p className="text-muted">Messages totaux</p>
            </div>
          </div>
        </div>

        <div className="bg-surface p-6 rounded-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-success/20 rounded-lg flex items-center justify-center">
              <CheckCircle className="text-success" size={24} />
            </div>
            <div>
              <p className="text-text text-2xl font-bold">
                {messages.filter(m => m.status === 'viewed').length}
              </p>
              <p className="text-muted">Messages vus</p>
            </div>
          </div>
        </div>

        <div className="bg-surface p-6 rounded-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-warning/20 rounded-lg flex items-center justify-center">
              <Clock className="text-warning" size={24} />
            </div>
            <div>
              <p className="text-text text-2xl font-bold">
                {messages.filter(m => m.status === 'sent').length}
              </p>
              <p className="text-muted">Non vus</p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages List */}
      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="text-center py-12">
            <User className="w-16 h-16 text-muted mx-auto mb-4" />
            <p className="text-text text-2xl">Aucun message pour le moment</p>
            <p className="text-muted mt-2">Les messages de votre enfant apparaîtront ici</p>
          </div>
        ) : (
          messages.map((message) => (
            <Link
              key={message.id}
              to={`/parent/player/${message.id}`}
              className="block bg-surface rounded-xl p-6 hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="flex items-start gap-4">
                {/* Contact Photo */}
                <div className="relative">
                  <img
                    src={getContactPhoto(message.recipientId)}
                    alt={getContactName(message.recipientId)}
                    className="w-16 h-16 rounded-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${getContactName(message.recipientId)}&background=0F172A&color=F59E0B`;
                    }}
                  />
                  {message.status === 'sent' && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-warning rounded-full border-2 border-surface"></div>
                  )}
                </div>

                {/* Message Info */}
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-text text-xl font-bold">
                        {getContactName(message.recipientId)}
                      </h3>
                      <p className="text-muted">
                        {formatDate(message.createdAt)}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                        message.status === 'viewed' 
                          ? 'bg-success/20 text-success' 
                          : 'bg-warning/20 text-warning'
                      }`}>
                        {message.status === 'viewed' ? 'Vu' : 'Nouveau'}
                      </span>
                      <span className="text-muted">
                        {Math.round(message.duration)}s
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-text text-sm">Progression</span>
                      <span className="text-text text-sm">
                        {message.status === 'viewed' ? 'Complète' : 'En attente'}
                      </span>
                    </div>
                    <div className="w-full bg-background rounded-full h-2">
                      <div 
                        className={`h-full rounded-full ${
                          message.status === 'viewed' 
                            ? 'bg-success w-full' 
                            : 'bg-warning w-1/2'
                        }`}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}