import React, { useState, useEffect } from 'react';

function Header({ isLoggedIn, onLoginClick, onProfileClick, isLandingPage, onLinkClick }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (!isLandingPage) {
      setIsScrolled(true);
      return;
    }

    const handleScroll = () => {
      if (window.scrollY > window.innerHeight * 0.7) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    handleScroll(); // Check initial scroll

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [isLandingPage]);

  // Determine styles based on scroll state
  const isHeaderTransparent = isLandingPage && !isScrolled;

  const headerClass = isHeaderTransparent
    ? 'bg-transparent border-b border-transparent shadow-none'
    : 'bg-[#002c85]/100 backdrop-blur-lg border-b border-white/10 shadow-[0_10px_30px_rgba(0,65,199,0.15)]';

  const linkClass = 'text-white/80 hover:text-white pb-1 transition-all duration-300 font-medium';

  const loginButtonClass = isHeaderTransparent
    ? 'hidden md:flex items-center justify-center bg-white/10 backdrop-blur-sm text-white font-label-sm text-label-sm px-8 py-2.5 rounded-full border border-white/20 hover:bg-white hover:text-[#0041c7] transition-all duration-300'
    : 'hidden md:flex items-center justify-center bg-white text-[#0041c7] font-label-sm text-label-sm px-8 py-2.5 rounded-full hover:bg-white/95 transition-all duration-300 shadow-md';

  const profileButtonClass = 'hidden md:flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-label-sm px-4 py-2 rounded-full border border-white/20 hover:bg-white/20 transition-all';

  const menuButtonClass = 'md:hidden text-white';

  return (
    <header className={`${headerClass} fixed top-0 w-full z-50 transition-all duration-500`}>
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex justify-between items-center h-20">
        {/* Brand */}
        <div className="flex items-center tracking-tight cursor-pointer relative h-10 w-28 md:w-32" onClick={() => onLinkClick && onLinkClick('home')}>
          {/* Logo is always light/white logo because backdrop is always dark/blue */}
          <img
            alt="AIBOX Official Logo"
            className="h-10 object-contain"
            src="/logo.png"
          />
        </div>

        {/* Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-8 font-label-sm text-label-sm">
          <a
            className={linkClass}
            href="#home"
            onClick={(e) => { e.preventDefault(); onLinkClick && onLinkClick('home'); }}
          >
            Home
          </a>
          <a
            className={linkClass}
            href="#features"
            onClick={(e) => { e.preventDefault(); onLinkClick && onLinkClick('features'); }}
          >
            Features
          </a>
          <a
            className={linkClass}
            href="#gallery"
            onClick={(e) => { e.preventDefault(); onLinkClick && onLinkClick('gallery'); }}
          >
            Gallery
          </a>
          <a
            className={linkClass}
            href="#pricing"
            onClick={(e) => { e.preventDefault(); onLinkClick && onLinkClick('pricing'); }}
          >
            Pricing
          </a>
        </nav>

        {/* Trailing Action */}
        <div className="flex items-center gap-4">
          {!isLoggedIn ? (
            <button
              onClick={onLoginClick}
              className={loginButtonClass}
            >
              Login
            </button>
          ) : (
            <button
              onClick={onProfileClick}
              className={profileButtonClass}
            >
              <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">A</div>
              <span>My Profile</span>
            </button>
          )}

          {/* Mobile Menu Icon */}
          <button aria-label="Menu" className={menuButtonClass}>
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
