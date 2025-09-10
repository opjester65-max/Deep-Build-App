import React, { useLayoutEffect, useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ThreeBackground from './components/effects/ThreeBackground';
import MainPage from './components/pages/MainPage';
import LearningPage from './components/pages/LearningPage';
import ServicesPage from './components/pages/ServicesPage';
import AffiliatePage from './components/pages/AffiliatePage';
import TalentPage from './components/pages/TalentPage';
import { TransitionProvider, useTransition } from './contexts/TransitionContext';
import { SpaceshipAnimation } from './components/effects/SpaceshipAnimation';
import BackToTopButton from './components/common/BackToTopButton';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import Toast from './components/common/Toast';

const PageWrapper: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const location = useLocation();
  
  const getPageClass = () => {
    if (location.pathname.startsWith('/services')) {
      return 'page-services';
    }
    if (location.pathname.startsWith('/learning')) {
      return 'page-learning';
    }
    if (location.pathname.startsWith('/affiliates')) {
      return 'page-affiliates';
    }
    if (location.pathname.startsWith('/talent')) {
      return 'page-talent';
    }
    return 'page-home';
  };

  // Scroll to top or to anchor on page change
  useLayoutEffect(() => {
    if (location.hash) {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
            // Delay scrolling to allow for page transitions and rendering
            const timer = setTimeout(() => {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
            return () => clearTimeout(timer);
        }
    }
    document.documentElement.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return <div className={getPageClass()}>{children}</div>;
};

const AppContent: React.FC = () => {
  const { isTransitioning } = useTransition();
  const { theme } = useTheme();
  const [showThemeToast, setShowThemeToast] = useState(false);
  const [showWelcomeToast, setShowWelcomeToast] = useState(false);
  const originalTitle = "Deep Build: Master AI, Transform Your Future – Courses & Services";

  useEffect(() => {
    if (theme === 'light') {
        setShowThemeToast(true);
    }
  }, [theme]);

  // Welcome toast logic (once per session)
  useEffect(() => {
    const welcomeShown = sessionStorage.getItem('welcomeToastShown');
    if (!welcomeShown) {
        // Delay welcome message to not overwhelm the user
        const timer = setTimeout(() => {
            setShowWelcomeToast(true);
            sessionStorage.setItem('welcomeToastShown', 'true');
        }, 2500);
        return () => clearTimeout(timer);
    }
  }, []);
  
  // Dynamic page title logic
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.title = 'Ready to build? ✨';
      } else {
        document.title = originalTitle;
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.title = originalTitle; // Restore on component unmount
    };
  }, [originalTitle]);

  return (
    <>
      <ThreeBackground />
      <SpaceshipAnimation isActive={isTransitioning} />
      <div id="main-content" className="relative z-10">
        <Header />
        <main>
          <PageWrapper>
            <Routes>
              <Route path="/learning" element={<LearningPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/affiliates" element={<AffiliatePage />} />
              <Route path="/talent" element={<TalentPage />} />
              <Route path="/" element={<MainPage />} />
            </Routes>
          </PageWrapper>
        </main>
        <Footer />
      </div>
      <BackToTopButton />
      <Toast 
        message="For the best experience, we recommend dark mode as light mode is still under development. Thank you!"
        show={showThemeToast}
        onClose={() => setShowThemeToast(false)}
      />
      <Toast 
        message="Welcome, visionary! Ready to build your future?"
        show={showWelcomeToast}
        onClose={() => setShowWelcomeToast(false)}
        duration={5000}
      />
    </>
  );
}


const App: React.FC = () => {
  return (
    <HashRouter>
      <TransitionProvider>
        <ThemeProvider>
            <AppContent />
        </ThemeProvider>
      </TransitionProvider>
    </HashRouter>
  );
};

export default App;