import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { colors } from '../lib/colors';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguageStore, t, Language } from '../lib/i18n';

const links = [
  { to: '/', key: 'nav.home' },
  { to: '/services', key: 'nav.services' },
  { to: '/moeglichkeiten', key: 'nav.moeglichkeiten' },
  { to: '/about', key: 'nav.about' },
  { to: '/contact', key: 'nav.contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage } = useLanguageStore();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setIsOpen(false), [pathname]);

  const toggleLanguage = () => {
    const newLanguage: Language = language === 'de' ? 'en' : 'de';
    setLanguage(newLanguage);
  };

  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

  return (
    <nav className="fixed inset-x-0 top-0 z-50 px-3 sm:px-4 pt-3">
      <div
        className={`glass-nav max-w-7xl mx-auto px-4 sm:px-6 transition-shadow duration-300 ${
          scrolled ? 'shadow-xl' : ''
        }`}
      >
        <div className="flex justify-between items-center h-14">
          <Link to="/" className="flex-shrink-0 flex items-center gap-2" aria-label="Liberdade AI – Startseite">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-baseline"
            >
              <span style={{ color: colors.primary }} className="text-2xl font-bold tracking-tight">
                liberdade
              </span>
              <span
                className="text-2xl font-bold ml-1.5 bg-clip-text text-transparent"
                style={{ backgroundImage: `linear-gradient(135deg, ${colors.secondary}, ${colors.accent})` }}
              >
                AI
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className={`nav-link ${isActive(l.to) ? 'active' : ''}`}>
                {t(l.key, language)}
              </Link>
            ))}
            <Link to="/appointment" className="btn-gradient ml-2 px-5 py-2 text-sm">
              {t('nav.appointment', language)}
            </Link>
            <button
              onClick={toggleLanguage}
              className="nav-link ml-1 border border-white/70 bg-white/40"
              aria-label={language === 'de' ? 'Switch to English' : 'Auf Deutsch wechseln'}
            >
              {t('nav.language', language)}
            </button>
          </div>

          {/* Mobile Navigation Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="nav-link border border-white/70 bg-white/40 !py-1"
              aria-label={language === 'de' ? 'Switch to English' : 'Auf Deutsch wechseln'}
            >
              {t('nav.language', language)}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-600 hover:bg-white/70 focus:outline-none"
              aria-expanded={isOpen}
            >
              <span className="sr-only">{language === 'de' ? 'Menü öffnen' : 'Open menu'}</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden"
            >
              <div className="pb-4 pt-1 space-y-1 border-t border-white/60">
                {links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className={`nav-link block text-base ${isActive(l.to) ? 'active' : ''}`}
                  >
                    {t(l.key, language)}
                  </Link>
                ))}
                <Link to="/appointment" className="btn-gradient w-full mt-2 px-4 py-2.5 text-base">
                  {t('nav.appointment', language)}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
