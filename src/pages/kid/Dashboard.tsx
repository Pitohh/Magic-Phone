import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { Video } from 'lucide-react';

export default function KidDashboard() {
  const navigate = useNavigate();
  const { contacts, fetchContacts } = useAppStore();

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  return (
    <div className="min-h-screen bg-background p-6">
      <header className="mb-12 text-center">
        <h1 className="text-6xl font-bold text-primary mb-4">Magic Interphone</h1>
        <p className="text-text text-2xl">Choisis qui tu veux appeler</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {contacts.map((contact) => (
          <button
            key={contact.id}
            onClick={() => navigate(`/kid/record/${contact.id}`)}
            className="group bg-surface rounded-3xl p-8 hover:scale-105 transition-transform duration-300"
            style={{ borderColor: contact.color }}
          >
            <div className="flex flex-col items-center">
              <div className="relative mb-6">
                <img
                  src={contact.photoUrl}
                  alt={contact.name}
                  className="w-32 h-32 rounded-full object-cover border-8 group-hover:border-primary transition-colors"
                  style={{ borderColor: contact.color }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${contact.name}&background=${contact.color.replace('#', '')}&color=fff`;
                  }}
                />
                <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                  <Video className="text-background" size={32} />
                </div>
              </div>
              
              <h2 className="text-4xl font-bold text-text mb-2">{contact.name}</h2>
              <div className="w-24 h-3 rounded-full" style={{ backgroundColor: contact.color }}></div>
            </div>
          </button>
        ))}
      </div>

      <footer className="mt-16 text-center">
        <button
          onClick={() => navigate('/parent')}
          className="px-8 py-4 bg-primary text-background text-xl rounded-full font-bold hover:scale-105 transition-transform"
        >
          Mode Parent
        </button>
      </footer>
    </div>
  );
}