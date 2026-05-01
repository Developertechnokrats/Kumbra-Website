import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import FixedIncome from './pages/services/FixedIncome';
import ManagedFunds from './pages/services/ManagedFunds';
import Equities from './pages/services/Equities';
import PreIPO from './pages/PreIPO';
import Contact from './pages/Contact';
import News from './pages/News';
import ApplyAccount from './pages/ApplyAccount';
import InvestorTiers from './pages/InvestorTiers';
import ClientPortal from './pages/ClientPortal';
import PrivacyPolicy from './pages/legal/PrivacyPolicy';
import Terms from './pages/legal/Terms';
import Disclaimer from './pages/legal/Disclaimer';
import Cookies from './pages/legal/Cookies';
import RegulationLEI from './pages/legal/RegulationLEI';
import LoginModal from './components/LoginModal';
import PreIPOLanding from './pages/funnel/PreIPOLanding';
import PreIPOSelect from './pages/funnel/PreIPOSelect';
import PreIPOPurchase from './pages/funnel/PreIPOPurchase';
import PreIPOPersonalInfo from './pages/funnel/PreIPOPersonalInfo';
import PreIPODocuments from './pages/funnel/PreIPODocuments';
import PreIPOPayment from './pages/funnel/PreIPOPayment';
import PreIPOConfirmation from './pages/funnel/PreIPOConfirmation';
import AdminEmail from './pages/AdminEmail';
import TestEmail from './pages/TestEmail';
import ViewApplications from './pages/ViewApplications';
import PreIPOTemplates from './pages/PreIPOTemplates';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [funnelData, setFunnelData] = useState<any>({});

  useEffect(() => {
    // Check for hash-based navigation on initial load
    const hash = window.location.hash.slice(1);
    console.log('Initial hash:', hash);
    if (hash && hash !== currentPage) {
      console.log('Setting page to:', hash);
      setCurrentPage(hash);
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Update hash when page changes
    if (currentPage !== 'home') {
      window.location.hash = currentPage;
    } else {
      window.location.hash = '';
    }
  }, [currentPage]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsAuthenticated(!!session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleNavigate = (page: string, data?: any) => {
    if (page === 'portal' && !isAuthenticated) {
      setIsLoginModalOpen(true);
      return;
    }
    if (data) {
      setFunnelData((prev) => ({ ...prev, ...data }));
    }
    setCurrentPage(page);
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setCurrentPage('portal');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const renderPage = () => {
    console.log('Rendering page:', currentPage);
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'about':
        return <About />;
      case 'services':
        return <Services onNavigate={handleNavigate} />;
      case 'fixed-income':
        return <FixedIncome onNavigate={handleNavigate} />;
      case 'managed-funds':
        return <ManagedFunds onNavigate={handleNavigate} />;
      case 'equities':
        return <Equities onNavigate={handleNavigate} />;
      case 'preipo':
        return <PreIPO onNavigate={handleNavigate} />;
      case 'contact':
        return <Contact />;
      case 'news':
        return <News onNavigate={handleNavigate} />;
      case 'apply':
        return <ApplyAccount onNavigate={handleNavigate} />;
      case 'apply-account':
        return <ApplyAccount onNavigate={handleNavigate} />;
      case 'investor-tiers':
        return <InvestorTiers onNavigate={handleNavigate} />;
      case 'portal':
        return isAuthenticated ? (
          <ClientPortal onNavigate={handleNavigate} onLogout={handleLogout} />
        ) : (
          <Home onNavigate={handleNavigate} />
        );
      case 'privacy':
        return <PrivacyPolicy />;
      case 'terms':
        return <Terms />;
      case 'disclaimer':
        return <Disclaimer />;
      case 'cookies':
        return <Cookies />;
      case 'regulation-lei':
        return <RegulationLEI />;
      case 'preipo-landing':
        return <PreIPOLanding onNavigate={handleNavigate} />;
      case 'preipo-select':
        return <PreIPOSelect onNavigate={handleNavigate} />;
      case 'preipo-purchase':
        return <PreIPOPurchase onNavigate={handleNavigate} company={funnelData.company} />;
      case 'preipo-personal-info':
        return <PreIPOPersonalInfo onNavigate={handleNavigate} investmentData={funnelData} />;
      case 'preipo-documents':
        return <PreIPODocuments onNavigate={handleNavigate} investmentData={funnelData} />;
      case 'preipo-payment':
        return <PreIPOPayment onNavigate={handleNavigate} investmentData={funnelData} />;
      case 'preipo-confirmation':
        return <PreIPOConfirmation onNavigate={handleNavigate} investmentData={funnelData} />;
      case 'admin-email':
        return isAuthenticated ? (
          <AdminEmail />
        ) : (
          <Home onNavigate={handleNavigate} />
        );
      case 'test-email':
        return <TestEmail />;
      case 'view-applications':
        return <ViewApplications />;
      case 'preipo-templates':
        return <PreIPOTemplates />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Header
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onLoginClick={() => setIsLoginModalOpen(true)}
        />
        <main>{renderPage()}</main>
        <Footer onNavigate={handleNavigate} />
        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
          onSuccess={handleLoginSuccess}
          onNavigateToSignup={() => {
            setIsLoginModalOpen(false);
            handleNavigate('apply-account');
          }}
        />
      </div>
    </LanguageProvider>
  );
}

export default App;
