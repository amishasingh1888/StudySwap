import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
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
import { AdminDashboard } from './pages/AdminDashboard';
import { VerificationPendingScreen } from './components/auth/VerificationPendingScreen';
import { UploadModal } from './components/resources/UploadModal';
import { AskSeniorModal } from './components/seniors/AskSeniorModal';
import { BranchYearPickerModal } from './components/profile/BranchYearPickerModal';

const AppContent: React.FC = () => {
  const { activeTab, user, setActiveTab } = useAuth();
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isAskSeniorOpen, setIsAskSeniorOpen] = useState(false);
  const [isBranchPickerDismissed, setIsBranchPickerDismissed] = useState(false);

  const shouldShowBranchPicker = Boolean(
    user && 
    user.role === 'student' && 
    (!user.branch_id || !user.current_year) &&
    !isBranchPickerDismissed
  );

  const handleOpenUploadChecked = () => {
    if (user?.role !== 'admin' && user?.verification_status !== 'approved') {
      alert('🔒 Note upload is restricted: Your student ID verification is currently pending admin review.');
      return;
    }
    setIsUploadOpen(true);
  };

  const handleResourceSuccess = (newResource: any) => {
    alert(`Resource "${newResource.title}" published successfully! +50 Points Awarded.`);
  };

  const handleQuestionSuccess = (newQuestion: any) => {
    alert(`Question posted directly to verified seniors of ${user?.college_short || 'your college'}!`);
  };

  const renderCurrentPage = () => {
    // If student is not verified yet and visiting dashboard, show Verification Pending Screen
    if (user && user.role !== 'admin' && user.verification_status !== 'approved' && activeTab === 'dashboard') {
      return <VerificationPendingScreen />;
    }

    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'auth':
        return <AuthPage />;
      case 'admin':
        return <AdminDashboard />;
      case 'verification-status':
        return <VerificationPendingScreen />;
      case 'placements':
        return <PlacementTalksPage />;
      case 'dashboard':
        return <Dashboard onOpenUpload={handleOpenUploadChecked} onOpenAskSenior={() => setIsAskSeniorOpen(true)} />;
      case 'resources':
        return <ResourcesPage onOpenUpload={handleOpenUploadChecked} />;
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
    <div className="min-h-screen flex flex-col bg-background text-[var(--text-main)] font-sans transition-colors duration-200">
      <Navbar
        onOpenUpload={handleOpenUploadChecked}
        onOpenSearch={() => alert('Global Search Activated')}
      />

      <main className={`flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 ${user && activeTab !== 'auth' ? 'flex gap-8' : 'block'}`}>
        {user && activeTab !== 'auth' && <Sidebar />}

        <div className="flex-1 min-w-0">
          {renderCurrentPage()}
        </div>
      </main>

      <footer className="border-t-2 border-[var(--border-main)] py-8 text-center text-xs text-[var(--text-sub)] bg-[var(--bg-card)] mt-12 transition-colors">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-4">
          <p className="font-bold">© 2026 StudySwap — College Verified Academic Network. Built for Indian Higher Education.</p>
          <div className="flex items-center gap-4 font-semibold">
            <span className="hover:text-[var(--text-main)] cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[var(--text-main)] cursor-pointer">Terms of Service</span>
            <span className="hover:text-[var(--text-main)] cursor-pointer">Community Guidelines</span>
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

      <BranchYearPickerModal
        isOpen={shouldShowBranchPicker}
        onClose={() => setIsBranchPickerDismissed(true)}
        canDismiss={false}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;

