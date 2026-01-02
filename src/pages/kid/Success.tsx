import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function KidSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/kid');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center">
      <div className="text-center">
        <div className="text-9xl mb-8 animate-bounce">
          ✨
        </div>

        <h1 className="text-6xl font-bold text-primary mb-4">
          Bravo !
        </h1>

        <p className="text-3xl text-text">
          Ton message a bien été envoyé 🎉
        </p>
      </div>
    </div>
  );
}
