import React, { useState, useEffect, useCallback } from 'react';
import { TransitionLink } from './TransitionLink';
import ThemeToggle from './ThemeToggle';

const logoSrc = "deepbuildlogo.jpg";
const contactLink = "https://ig.me/m/deepbuild_";

// A unified component for the header content, used in both the main bar and the overlay.
const HeaderContent: React.FC<{
  isOverlay: boolean;
  onMenuToggle: () => void;
  onLinkClick?: () => void;
  isNavCollapsed?: boolean;
}> = ({ isOverlay, onMenuToggle, onLinkClick, isNavCollapsed }) => {
  const navLinkClasses = ({ isActive }: { isActive: boolean }): string => {
    const baseClasses = "text-sm md:text-base font-semibold text-[var(--text-primary)] hover:opacity-80 transition-opacity duration-300";
    return isActive ? `${baseClasses} !opacity-100 border-b-2 border-[var(--border-accent)] pb-1` : baseClasses;
  };
  
  return (
    <div className="flex items-center justify-between px-4 sm:px-6 h-16 w-full max-w-7xl mx-auto">
      {/* Group 1: Logo */}
      <div className="flex-1 flex justify-start">
        <TransitionLink to="/" className="flex items-center space-x-3" onClick={isNavCollapsed ? (e) => e.preventDefault() : onLinkClick}>
          <img src={logoSrc} alt="Deep Build Logo" className="w-10 h-10 object-contain" />
          <span className="deep-build-title text-xl md:text-2xl font-black master-gradient-text hover:opacity-80 transition-opacity hidden sm:block">
            Deep Build
          </span>
        </TransitionLink>
      </div>

      {/* Group 2: Desktop Nav Links (Centrally positioned) */}
      <nav className="hidden md:flex items-center justify-center space-x-6">
        <TransitionLink to="/" className={({ isActive }) => `${navLinkClasses({ isActive })} nav-link-dominant`} onClick={onLinkClick} navlink end>Home</TransitionLink>
        <TransitionLink to="/learning" className={({ isActive }) => `${navLinkClasses({ isActive })} nav-link-dominant`} onClick={onLinkClick} navlink>Courses</TransitionLink>
        <TransitionLink to="/services" className={({ isActive }) => `${navLinkClasses({ isActive })} nav-link-dominant`} onClick={onLinkClick} navlink>Services</TransitionLink>
        <TransitionLink to="/affiliates" className={navLinkClasses} onClick={onLinkClick} navlink>Affiliates</TransitionLink>
        <TransitionLink to="/talent" className={navLinkClasses} onClick={onLinkClick} navlink>Join Us</TransitionLink>
        <a href="mailto:deepbuildx@gmail.com" className="text-sm font-semibold text-pink-400 hover:text-orange-400 transition-colors">Gmail</a>
      </nav>

      {/* Group 3: Right side Actions (Desktop) & Mobile Hamburger */}
      <div className="flex-1 flex items-center justify-end gap-4">
          <div className="hidden md:flex items-center gap-4">
              <ThemeToggle />
              <a href={contactLink} target="_blank" rel="noopener noreferrer" className="cta-button cta-button-header text-sm !py-2 !px-5" aria-label="Chat on Instagram">
                Chat on Instagram <span className="star">★</span>
              </a>
          </div>
          <div className="md:hidden">
              <button
                  onClick={onMenuToggle}
                  className="p-2 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--border-primary)] focus:outline-none transition-colors"
                  aria-label={isOverlay ? "Close main menu" : "Open main menu"}
                  aria-expanded={isOverlay}
              >
                  {isOverlay ? (
                      <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                  ) : (
                      <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                      </svg>
                  )}
              </button>
          </div>
      </div>
    </div>
  );
};


const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavCollapsed, setIsNavCollapsed] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;
    setIsScrolled(scrollY > 10);
    setIsNavCollapsed(scrollY > 100); // Collapse after scrolling 100px
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  // Effect to lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);
  
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  const handleHeaderClick = () => {
    if (isNavCollapsed) {
        setIsMenuOpen(true);
    }
  };
  
  const mobileMenuContent = (
    <div className="flex flex-col justify-between p-8 sm:p-12 h-full text-left">
        {/* Top section with main links */}
        <div className="flex flex-col space-y-12">
            <TransitionLink to="/" className="text-4xl font-bold text-[var(--text-primary)] hover:text-[var(--color-pink)] transition-colors duration-300" onClick={handleLinkClick}>Home</TransitionLink>
            <TransitionLink to="/learning" className="text-4xl font-bold text-[var(--text-primary)] hover:text-[var(--color-pink)] transition-colors duration-300" onClick={handleLinkClick}>Courses</TransitionLink>
            <TransitionLink to="/services" className="text-4xl font-bold text-[var(--text-primary)] hover:text-[var(--color-pink)] transition-colors duration-300" onClick={handleLinkClick}>Services</TransitionLink>
            <TransitionLink to="/affiliates" className="text-4xl font-bold text-[var(--text-primary)] hover:text-[var(--color-pink)] transition-colors duration-300" onClick={handleLinkClick}>Affiliates</TransitionLink>
            <TransitionLink to="/talent" className="text-4xl font-bold text-[var(--text-primary)] hover:text-[var(--color-pink)] transition-colors duration-300" onClick={handleLinkClick}>Join Us</TransitionLink>
        </div>
        
        {/* Bottom section with contact info */}
        <div className="mt-auto pt-8">
            <div className="border-t border-[var(--border-primary)] mb-8"></div>
            <div className="flex flex-col space-y-6 items-start">
                <ThemeToggle />
                <a href="mailto:deepbuildx@gmail.com" className="text-lg font-semibold text-pink-400 hover:text-orange-400 transition-colors" onClick={handleLinkClick}>Gmail</a>
                <a href={contactLink} target="_blank" rel="noopener noreferrer" className="cta-button cta-button-header w-full text-center" onClick={handleLinkClick}>
                    Chat on Instagram <span className="star">★</span>
                </a>
            </div>
        </div>
    </div>
  );

  return (
    <>
      <header 
        id="main-nav" 
        className={`starry-nav-background fixed top-0 left-0 right-0 z-50 ${isScrolled ? 'scrolled' : ''} ${isNavCollapsed ? 'collapsed' : ''}`}
        aria-label="Main Navigation"
        onClick={handleHeaderClick}
      >
        <HeaderContent isOverlay={false} onMenuToggle={() => setIsMenuOpen(true)} isNavCollapsed={isNavCollapsed} />
      </header>
      
      {/* Fullscreen Menu Panel */}
      <div id="nav-overlay" className={isMenuOpen ? 'open' : ''}>
        <div className="relative w-full h-full flex flex-col">
            <div id="nav-overlay-content" className="relative starry-nav-background">
              {/* Replicated header content for a consistent look */}
              <HeaderContent isOverlay={true} onMenuToggle={() => setIsMenuOpen(false)} onLinkClick={handleLinkClick} />
            </div>
            
            {/* Mobile-specific links for the overlay */}
            <div className="md:hidden flex-grow overflow-y-auto">
              {mobileMenuContent}
            </div>

            {/* Close button for desktop overlay */}
             <button
                onClick={() => setIsMenuOpen(false)}
                className="hidden md:block absolute top-6 right-6 p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--border-primary)] focus:outline-none transition-all"
                aria-label="Close main menu"
            >
                <svg className="h-8 w-8" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
      </div>
    </>
  );
};

export default Header;