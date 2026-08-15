import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { Home } from './pages/Home';
import { AuthPage } from './pages/AuthPage';
import { Dashboard } from './pages/Dashboard';
import { ResourcesPage } from './pages/ResourcesPage';
import { SeniorsPage } from './pages/SeniorsPage';
import { CollegesPage } from './pages/CollegesPage';
import { BooksPage } from './pages/BooksPage';
import { RewardsPage } from './pages/RewardsPage';
import { PlacementTalksPage } from './pages/PlacementTalksPage';
import { UploadModal } from './components/resources/UploadModal';
import { AskSeniorModal } from './components/seniors/AskSeniorModal';

const AppContent: React.FC = () => {
  const { activeTab, user } = useAuth();
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isAskSeniorOpen, setIsAskSeniorOpen] = useState(false);

  const handleResourceSuccess = (newResource: any) => {
    alert(`Resource "${newResource.title}" published successfully! +50 Points Awarded.`);
  };

  const handleQuestionSuccess = (newQuestion: any) => {
    alert(`Question posted directly to verified seniors of ${user?.college_short || 'your college'}!`);
  };

  const renderCurrentPage = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'auth':
        return <AuthPage />;
      case 'placements':
        return <PlacementTalksPage />;
      case 'dashboard':
        return <Dashboard onOpenUpload={() => setIsUploadOpen(true)} onOpenAskSenior={() => setIsAskSeniorOpen(true)} />;
      case 'resources':
        return <ResourcesPage onOpenUpload={() => setIsUploadOpen(true)} />;
      case 'seniors':
        return <SeniorsPage onOpenAskSenior={() => setIsAskSeniorOpen(true)} />;
      case 'colleges':
      case 'college-connect':
        return <CollegesPage />;
      case 'books':
        return <BooksPage />;
      case 'rewards':
        return <RewardsPage />;
      default:
        return <AuthPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-slate-100 font-sans">
      <Navbar
        onOpenUpload={() => setIsUploadOpen(true)}
        onOpenSearch={() => alert('Global Search Activated')}
      />

      <main className={`flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 ${user && activeTab !== 'auth' ? 'flex gap-8' : 'block'}`}>
        {user && activeTab !== 'auth' && <Sidebar />}

        <div className="flex-1 min-w-0">
          {renderCurrentPage()}
        </div>
      </main>

      <footer className="border-t border-slate-800 py-8 text-center text-xs text-slate-500 glass-panel mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-4">
          <p>© 2026 StudySwap — College Verified Academic Network. Built for Indian Higher Education.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-300 cursor-pointer">Community Guidelines</span>
          </div>
        </div>
      </footer>

      {/* Global Modals */}
      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onSuccess={handleResourceSuccess}
      />

      <AskSeniorModal
        isOpen={isAskSeniorOpen}
        onClose={() => setIsAskSeniorOpen(false)}
        onSuccess={handleQuestionSuccess}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
