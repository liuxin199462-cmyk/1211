
import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Routes, Route, Outlet, useLocation, useNavigate, Navigate } from 'react-router-dom';

// Pages
import Launch from './pages/auth/Launch';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import BindPhone from './pages/auth/BindPhone';
import UserAgreement from './pages/auth/UserAgreement';
import PrivacyPolicy from './pages/auth/PrivacyPolicy';
import Home from './pages/home/Home';
import City from './pages/city/City';
import Publish from './pages/publish/Publish';
import Messages from './pages/messages/Messages';
import Me from './pages/me/Me';
import ActivityDetail from './pages/activity/ActivityDetail';
import Chat from './pages/chat/Chat';
import Settings from './pages/settings/Settings';
import TopicDetail from './pages/topic/TopicDetail';
import SeasonalRecommendations from './pages/home/SeasonalRecommendations';
import Rankings from './pages/home/Rankings';
import AIGuide from './pages/home/AIGuide';
import ActivityList from './pages/activity/ActivityList';
import UserProfile from './pages/user/UserProfile';
import NoteDetail from './pages/note/NoteDetail';

// Layout Component with Bottom Navigation
const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Hide bottom nav on specific pages
  const hideNavRoutes = [
    '/login', '/register', '/forgot-password', '/bind-phone', '/user-agreement', '/privacy-policy', '/launch', 
    '/chat', '/activity', '/settings', '/publish', '/topic', 
    '/seasonal', '/rankings', '/ai-guide', '/activity-list', '/user', '/note'
  ];
  const shouldShowNav = !hideNavRoutes.some(route => location.pathname.startsWith(route) || location.pathname === route);

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col relative overflow-hidden bg-background-light dark:bg-background-dark shadow-2xl">
      <main className="flex-grow overflow-y-auto no-scrollbar relative z-0">
        <Outlet />
      </main>
      
      {shouldShowNav && (
        <nav className="sticky bottom-0 left-0 right-0 bg-white/90 dark:bg-[#181522]/90 backdrop-blur-xl border-t border-border-light dark:border-border-dark z-50 pb-safe">
          <div className="flex justify-around items-end h-[64px] pb-3">
            <NavItem to="/" icon="home" label="首页" active={location.pathname === '/'} />
            <NavItem to="/city" icon="public" label="同城" active={location.pathname === '/city'} />
            
            <div className="flex flex-col items-center justify-center w-1/5 h-full group cursor-pointer -mt-6" onClick={() => navigate('/publish')}>
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#A855F7] to-[#EC4899] flex items-center justify-center text-white shadow-lg shadow-purple-500/40 mb-1 active:scale-95 transition-transform">
                <span className="material-symbols-outlined text-[32px]">add</span>
              </div>
              <span className="text-[10px] font-medium text-text-secondary-light dark:text-text-secondary-dark">发布</span>
            </div>

            <NavItem to="/messages" icon="chat_bubble" label="消息" active={location.pathname === '/messages'} />
            <NavItem to="/me" icon="person" label="我的" active={location.pathname === '/me'} />
          </div>
        </nav>
      )}
    </div>
  );
};

const NavItem = ({ to, icon, label, active }: { to: string; icon: string; label: string; active: boolean }) => {
  const navigate = useNavigate();
  return (
    <div 
      onClick={() => navigate(to)}
      className={`flex flex-col items-center justify-center w-1/5 h-full space-y-1 cursor-pointer transition-colors ${active ? 'text-primary' : 'text-text-secondary-light dark:text-text-secondary-dark hover:text-primary'}`}
    >
      <span className={`material-symbols-outlined text-[26px] ${active ? 'icon-filled' : ''}`}>{icon}</span>
      <span className={`text-[10px] font-medium ${active ? 'font-bold' : ''}`}>{label}</span>
    </div>
  );
};

const App = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/launch" element={<Launch />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/bind-phone" element={<BindPhone />} />
        <Route path="/user-agreement" element={<UserAgreement />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/city" element={<City />} />
          <Route path="/publish" element={<Publish />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/me" element={<Me />} />
          <Route path="/activity/:id" element={<ActivityDetail />} />
          <Route path="/topic/:id" element={<TopicDetail />} />
          <Route path="/chat/:id" element={<Chat />} />
          <Route path="/settings" element={<Settings />} />
          
          <Route path="/seasonal" element={<SeasonalRecommendations />} />
          <Route path="/rankings" element={<Rankings />} />
          <Route path="/ai-guide" element={<AIGuide />} />
          <Route path="/activity-list" element={<ActivityList />} />
          <Route path="/user/:id" element={<UserProfile />} />
          <Route path="/note/:id" element={<NoteDetail />} />
        </Route>

        {/* Catch-all route to redirect to launch page */}
        <Route path="*" element={<Navigate to="/launch" replace />} />
      </Routes>
    </HashRouter>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
