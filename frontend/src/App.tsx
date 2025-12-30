import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import PageHeader from './components/PageHeader';
import SocialMediaPage from './pages/SocialMediaPage';
import VideoStudioPage from './pages/VideoStudioPage';
import CompetitorPage from './pages/CompetitorPage';
import MarketAnalysis from './pages/MarketAnalysis';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import CreativeStudioPage from './pages/CreativeStudioPage';
import CommandCenter from './pages/CommandCenter';
import { ProfileProvider } from './context/ProfileContext';
import AIAssistant from './components/AIAssistant';

const AppContent = () => {
  const location = useLocation();
  const isDashboard = location.pathname === '/' || location.pathname === '/dashboard' || location.pathname === '/command-center';

  return (
    <div className="flex bg-black min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-[280px] min-h-screen flex flex-col">
        {!isDashboard && <PageHeader />}
        <div className={isDashboard ? "flex-1 overflow-y-auto" : "p-8 flex-1 overflow-y-auto"}>
          <Routes>
            <Route path="/" element={<CommandCenter />} />
            <Route path="/dashboard" element={<CommandCenter />} />
            <Route path="/command-center" element={<CommandCenter />} />
            <Route path="/social-media" element={<SocialMediaPage />} />
            <Route path="/video-studio" element={<VideoStudioPage />} />
            <Route path="/creative-studio" element={<CreativeStudioPage />} />
            <Route path="/competitor-analysis" element={<CompetitorPage />} />
            <Route path="/market-research" element={<MarketAnalysis />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
      <AIAssistant />
    </div>
  );
};

const App = () => {
  return (
    <ProfileProvider>
      <Router>
        <AppContent />
      </Router>
    </ProfileProvider>
  );
};

export default App;

