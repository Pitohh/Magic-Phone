import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';

export default function KidDashboard() {
  const navigate = useNavigate();
  const { contacts, isLoading, fetchContacts } = useAppStore();

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-12">
      <h1 className="text-5xl font-bold text-center mb-16 text-primary">
        Qui veux-tu appeler ?
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-6xl mx-auto">
        {contacts.map(contact => (
          <button
            key={contact.id}
            onClick={() => navigate(`/kid/record/${contact.id}`)}
            className="group flex flex-col items-center gap-6 transition-transform hover:scale-105 active:scale-95"
          >
            <div className="relative w-48 h-48">
              <div 
                className="absolute inset-0 rounded-full p-2"
                style={{ background: `linear-gradient(135deg, ${contact.color}, #F59E0B)` }}
              >
                <img
                  src={contact.photoUrl}
                  alt={contact.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
            
            <p className="text-4xl font-bold text-text">
              {contact.name}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
