import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { useCamera } from '@/hooks/useCamera';
import { Circle, Square, Send, Trash2, X } from 'lucide-react';

export default function KidRecorder() {
  const { contactId } = useParams<{ contactId: string }>();
  const navigate = useNavigate();
  const { contacts, sendMessage } = useAppStore();
  const [uploading, setUploading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const {
    videoRef,
    isRecording,
    recordedBlob,
    duration,
    error,
    startCamera,
    stopCamera,
    startRecording,
    stopRecording,
    resetRecording
  } = useCamera();

  const contact = contacts.find(c => c.id === contactId);

  useEffect(() => {
    startCamera();

    // Cleanup: arrêter la caméra quand on quitte la page
    return () => {
      stopCamera();
    };
  }, [startCamera, stopCamera]);

  useEffect(() => {
    if (recordedBlob) {
      setShowPreview(true);
    }
  }, [recordedBlob]);

  const handleClose = () => {
    stopCamera();
    navigate('/kid');
  };

  const handleDelete = () => {
    resetRecording();
    setShowPreview(false);
  };

  const handleSend = async () => {
    if (!recordedBlob || !contactId) return;

    setUploading(true);
    try {
      await sendMessage(recordedBlob, contactId, duration);
      stopCamera(); // Arrêter la caméra
      navigate('/kid/success');
    } catch (err) {
      console.error('Erreur envoi:', err);
      alert('Erreur lors de l\'envoi');
      setUploading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-text text-2xl mb-4">{error}</p>
          <button onClick={handleClose} className="px-6 py-3 bg-primary rounded-lg text-background font-bold">
            Retour
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 flex justify-between items-center p-6">
        <div className="text-text">
          <p className="text-2xl font-bold">Message pour {contact?.name}</p>
        </div>

        <button
          onClick={handleClose}
          className="w-12 h-12 bg-surface rounded-full flex items-center justify-center hover:bg-primary transition-colors"
        >
          <X className="text-text" size={24} />
        </button>
      </div>

      {/* Vidéo */}
      <div className="h-screen flex items-center justify-center">
        {!showPreview ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full max-w-2xl aspect-video object-cover rounded-lg"
            style={{ transform: 'scaleX(-1)' }}
          />
        ) : (
          <video
            src={recordedBlob ? URL.createObjectURL(recordedBlob) : undefined}
            autoPlay
            loop
            playsInline
            className="w-full max-w-2xl aspect-video object-cover rounded-lg"
          />
        )}
      </div>

      {/* Controls */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pb-12">
        {!showPreview ? (
          <div className="flex flex-col items-center gap-6">
            <div className="text-text text-4xl font-mono bg-surface px-6 py-3 rounded-full">
              {formatTime(duration)} / 00:30
            </div>

            <button
              onClick={isRecording ? stopRecording : startRecording}
              disabled={uploading}
              className={`
                w-24 h-24 rounded-full border-4 border-text
                flex items-center justify-center
                transition-all active:scale-95
                ${isRecording ? 'bg-danger' : 'bg-primary'}
              `}
            >
              {isRecording ? (
                <Square className="text-text" size={40} fill="currentColor" />
              ) : (
                <Circle className="text-background" size={48} fill="currentColor" />
              )}
            </button>
          </div>
        ) : (
          <div className="flex justify-center items-center gap-8">
            <button
              onClick={handleDelete}
              disabled={uploading}
              className="flex items-center gap-3 px-8 py-4 bg-danger rounded-full text-text font-bold text-xl hover:scale-105 transition-transform active:scale-95 disabled:opacity-50"
            >
              <Trash2 size={32} />
              <span>Recommencer</span>
            </button>

            <button
              onClick={handleSend}
              disabled={uploading}
              className="flex items-center gap-3 px-8 py-4 bg-primary rounded-full text-background font-bold text-xl hover:scale-105 transition-transform active:scale-95 disabled:opacity-50"
            >
              <Send size={32} />
              <span>{uploading ? 'Envoi...' : 'Envoyer'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}