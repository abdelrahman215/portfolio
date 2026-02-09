import { useState, useEffect } from 'react';
import { Navigation } from '@/app/components/Navigation';
import { Footer } from '@/app/components/Footer';
import { HomePage } from '@/app/pages/HomePage';
import { ServicesPage } from '@/app/pages/ServicesPage';
import { PortfolioPage } from '@/app/pages/PortfolioPage';
import { AboutPage } from '@/app/pages/AboutPage';
import { ContactPage } from '@/app/pages/ContactPage';
import { BookCallPage } from '@/app/pages/BookCallPage';
import { AdminLoginPage } from '@/app/pages/admin/AdminLoginPage';
import { AdminDashboardPage } from '@/app/pages/admin/AdminDashboardPage';
import { AuthProvider, useAuth } from '@/app/contexts/AuthContext';
import { Toaster } from '@/app/components/ui/sonner';

type Page = 'home' | 'services' | 'portfolio' | 'about' | 'contact' | 'book-call' | 'admin';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    const handleNavigate = (event: Event) => {
      const customEvent = event as CustomEvent;
      setCurrentPage(customEvent.detail as Page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('navigate', handleNavigate);
    return () => window.removeEventListener('navigate', handleNavigate);
  }, []);

  // If on admin page
  if (currentPage === 'admin') {
    if (loading) {
      return (
        <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        </div>
      );
    }

    if (!user) {
      return <AdminLoginPage />;
    }

    return <AdminDashboardPage />;
  }

  // Regular pages
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'services':
        return <ServicesPage />;
      case 'portfolio':
        return <PortfolioPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'book-call':
        return <BookCallPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a0f]">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster position="top-right" theme="dark" />
    </AuthProvider>
  );
}

export default App;