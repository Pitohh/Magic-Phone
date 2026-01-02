import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';
import KidDashboard from './pages/kid/Dashboard';
import KidRecorder from './pages/kid/Recorder';
import KidSuccess from './pages/kid/Success';
import ParentDashboard from './pages/parent/Dashboard';
import ParentSettings from './pages/parent/Settings';
import ParentPlayer from './pages/parent/Player';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/parent" replace />} />
        <Route path="/kid" element={<KidDashboard />} />
        <Route path="/kid/record/:contactId" element={<KidRecorder />} />
        <Route path="/kid/success" element={<KidSuccess />} />
        <Route path="/parent" element={<ParentDashboard />} />
        <Route path="/parent/settings" element={<ParentSettings />} />
        <Route path="/parent/player/:messageId" element={<ParentPlayer />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;