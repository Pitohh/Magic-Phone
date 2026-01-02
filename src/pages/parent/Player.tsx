import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { X, Download, Share2 } from 'lucide-react';

export default function ParentPlayer() {
  const { messageId } = useParams<{ messageId: string }>();
  const navigate = useNavigate();
  const { messages, markAsViewed } = useAppStore();
  const [hasViewed, setHasViewed] = useState(false);

  const message = messages.find(m => m.id === messageId);

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      if (!hasViewed && message.status !== 'viewed') {
        markAsViewed(message.id);
        setHasViewed(true);
      }
    }, 3000); // Marque vu après 3s

    return () => clearTimeout(timer);
  }, [message, hasViewed, markAsViewed]);

  if (!message) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-text text-2xl">Message introuvable</p>
      </div>
    );
  }

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = message.videoUrl;
    a.download = `magic-phone-${message.id}.webm`;
    a.click();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Magic Interphone',
          text: 'Regarde ce message vidéo !',
          url: message.videoUrl
        });
      } catch (err) {
        console.log('Partage annulé');
      }
    } else {
      alert('Partage non supporté sur ce navigateur');
    }
  };

  return (
    <div className="min-h-screen bg-background relative flex items-center justify-center">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 p-6 flex justify-between items-center">
        <div>
          <p className="text-text text-2xl font-bold">
            Message vidéo
          </p>
          <p className="text-muted text-lg">
            {new Date(message.createdAt).toLocaleDateString('fr-FR')}
          </p>
        </div>
        
        <button
          onClick={() => navigate('/parent')}
          className="w-12 h-12 bg-surface rounded-full flex items-center justify-center hover:bg-primary transition-colors"
        >
          <X className="text-text" size={24} />
        </button>
      </div>

      {/* Vidéo */}
      <video
        src={message.videoUrl}
        controls
        autoPlay
        className="max-w-4xl w-full aspect-video rounded-lg"
      />

      {/* Actions */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-6 flex justify-center gap-4">
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-6 py-3 bg-surface rounded-lg hover:bg-primary transition-colors"
        >
          <Download className="text-text" size={20} />
          <span className="text-text font-bold">Télécharger</span>
        </button>

        <button
          onClick={handleShare}
          className="flex items-center gap-2 px-6 py-3 bg-surface rounded-lg hover:bg-primary transition-colors"
        >
          <Share2 className="text-text" size={20} />
          <span className="text-text font-bold">Partager</span>
        </button>
      </div>
    </div>
  );
}
```
