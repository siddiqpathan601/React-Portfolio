import React, { useState, useEffect, useRef, useMemo } from 'react';
/* eslint-disable-next-line no-unused-vars */
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollGlow, setScrollGlow] = useState(1);
  const navRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const menuButtonRef = useRef(null);
  const drawerRef = useRef(null);

  // Navigation items for center pill
  const navItems = useMemo(() => [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Certifications', href: '#certifications', id: 'certifications' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ], []);



  // ============================================
  // FEATURE 1: Scroll-Based Active Navigation
  // ============================================
  // Uses IntersectionObserver API for efficient scroll detection
  // Updates active state when section enters viewport
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // Trigger when section is in middle of viewport
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          setActiveSection(sectionId);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections
    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => {
      navItems.forEach((item) => {
        const element = document.getElementById(item.id);
        if (element) observer.unobserve(element);
      });
    };
  }, [navItems]);

  // ============================================
  // FEATURE 4: Parallax Scroll Effect
  // ============================================
  // Lightweight scroll listener that adjusts glow intensity
  // based on scroll position for parallax depth effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollProgress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      // Glow intensity ranges from 0.7 to 1.3 based on scroll position
      const glowIntensity = 0.7 + scrollProgress * 0.6;
      setScrollGlow(glowIntensity);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Focus trap for mobile drawer: trap Tab within drawer and handle Esc to close
  useEffect(() => {
    if (!isOpen || !drawerRef.current) return undefined;

    const focusableSelector = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
    const focusable = Array.from(drawerRef.current.querySelectorAll(focusableSelector));
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    // Move focus into the drawer
    if (first) first.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }

      if (e.key === 'Tab') {
        if (focusable.length === 0) {
          e.preventDefault();
          return;
        }

        if (e.shiftKey) {
          // Shift + Tab
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          // Tab
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);


  // Smooth scroll helper
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <motion.nav 
      ref={navRef}
      className="fixed top-0 w-full z-50 pt-4 px-4 sm:px-6 lg:px-8"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.8, ease: 'easeOut' }}
    >
      {/* Navbar background video (black-hole effect) */}
      <video
        className="navbar-video pointer-events-none"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/Nav-bar clip.mp4" type="video/mp4" />
      </video>
      <div className="navbar-overlay" />
      <div className="max-w-7xl mx-auto relative z-20">
        {/* 
          ============================================
          3-LAYER LAYOUT: Center + Right
          ============================================
          Layer 1 (Center): Pill navbar with nav links
          Layer 2 (Right): Social icons + theme toggle
          
          This grid layout ensures perfect centering:
          - Center pill takes flexible space
          - Right icons stay pinned to right edge
          - No shift when icons are added/removed
        */}
        <div className="flex justify-center items-center relative">
          
          {/* 
            ============================================
            CENTER FLOATING PILL NAVBAR (Layer 1)
            ============================================
            Hidden on mobile, visible on desktop
            Uses absolute positioning within flex container
            to maintain perfect centering
          */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="hidden md:flex glass-navbar-pill"
            style={{
              boxShadow: `
                0 8px 32px rgba(0, 0, 0, 0.3),
                inset 0 1px 0 rgba(255, 255, 255, 0.1),
                0 0 40px rgba(139, 92, 246, ${0.15 * scrollGlow})
              `,
            }}
          >
            {navItems.map((item, index) => (
              <motion.button
                key={index}
                onClick={() => scrollToSection(item.href)}
                className={`nav-link px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  activeSection === item.id
                    ? 'text-accent glow-purple bg-white/10'
                    : 'text-white/70 hover:text-white'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                {item.label}
              </motion.button>
            ))}
          </motion.div>

          <div className="absolute right-0 flex items-center space-x-2">
            {/* Mobile Menu Button */}
            <motion.button
              ref={menuButtonRef}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden glass-icon-button"
              aria-label="Toggle mobile menu"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </motion.button>
          </div>
        </div>

        {/* 
          ============================================
          MOBILE GLASSMORPHISM DRAWER (Layer 3)
          ============================================
          Slides in from right on mobile
          Contains all nav links + social icons
          Framer Motion handles smooth animations
        */}
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Backdrop Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setIsOpen(false)}
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              />

              {/* Drawer Panel */}
              <motion.div
                ref={drawerRef}
                role="dialog"
                aria-modal="true"
                aria-label="Mobile Navigation"
                initial={{ x: '100%', opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: '100%', opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="fixed right-0 top-0 h-screen w-64 glass-drawer z-40 overflow-y-auto"
              >
                <div className="p-6 space-y-2 pt-24">
                  {/* Mobile Nav Links */}
                  {navItems.map((item, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.06 }}
                      onClick={() => scrollToSection(item.href)}
                      className={`block w-full text-left px-4 py-3 text-sm font-medium rounded-lg transition-all duration-300 ${
                        activeSection === item.id
                          ? 'text-accent bg-white/10 glow-purple'
                          : 'text-white/70 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </motion.button>
                  ))}

                  {/* Divider */}
                  <div className="my-4 h-px bg-white/10" />


                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};
