import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import KidDashboard from './pages/kid/Dashboard';
import KidRecorder from './pages/kid/Recorder';
import KidSuccess from './pages/kid/Success';
import ParentInbox from './pages/parent/Inbox';

function App() {
  useEffect(() => {
    document.body.style.backgroundColor = '#0F172A';
  }, []);

  return (
    <div className="min-h-screen text-text font-sans antialiased">
      <BrowserRouter>
        <Routes>
          {/* Routes Enfant */}
          <Route path="/kid" element={<KidDashboard />} />
          <Route path="/kid/record/:contactId" element={<KidRecorder />} />
          <Route path="/kid/success" element={<KidSuccess />} />

          {/* Routes Parent */}
          <Route path="/parent" element={<ParentInbox />} />

          {/* Redirection par défaut */}
          <Route path="/" element={<Navigate to="/kid" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;