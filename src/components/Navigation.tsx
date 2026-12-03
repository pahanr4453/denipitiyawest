
import { Menu, X, Sparkles, Languages, Moon, Sun } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavigationProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  lang: 'si' | 'en' | 'ta';
  setLang: (lang: 'si' | 'en' | 'ta') => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

const menuContent = {
  en: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'rates', label: 'Rates' },
    { id: 'loans', label: 'Loans' },
    { id: 'savings', label: 'Savings' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact Us' },
  ],
  si: [
    { id: 'home', label: 'මුල් පිටුව' },
    { id: 'about', label: 'අප ගැන' },
    { id: 'rates', label: 'පොලී අනුපාත' },
    { id: 'loans', label: 'ණය පහසුකම්' },
    { id: 'savings', label: 'තැන්පතු' },
    { id: 'gallery', label: 'ඡායාරූප' },
    { id: 'contact', label: 'අප අමතන්න' },
  ],
  ta: [
    { id: 'home', label: 'முகப்பு' },
    { id: 'about', label: 'எங்களை பற்றி' },
    { id: 'rates', label: 'விகிதங்கள்' },
    { id: 'loans', label: 'கடன்கள்' },
    { id: 'savings', label: 'சேமிப்பு' },
    { id: 'gallery', label: 'கேலரி' },
    { id: 'contact', label: 'தொடர்பு' },
  ],
};

const languages = ['en', 'si', 'ta'] as const;

export default function Navigation({
  currentPage,
  setCurrentPage,
  lang,
  setLang,
  darkMode,
  setDarkMode,
}: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const clickCount = useRef(0);
  const secretTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (secretTimer.current) clearTimeout(secretTimer.current);
    };
  }, []);

  const menuItems = menuContent[lang] ?? menuContent.en;

  const handleNavigation = (page: string) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSecretClick = () => {
    clickCount.current += 1;

    if (secretTimer.current) clearTimeout(secretTimer.current);

    if (clickCount.current >= 5) {
      setCurrentPage('admin');
      clickCount.current = 0;
      return;
    }

    secretTimer.current = setTimeout(() => {
      clickCount.current = 0;
    }, 2000);
  };

  const cycleLanguage = () => {
    const currentIndex = languages.indexOf(lang);
    setLang(languages[(currentIndex + 1) % languages.length]);
  };

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[1000] px-3 sm:px-5">
      <div
        className={`mx-auto max-w-7xl transition-all duration-500 ${
          scrolled ? 'pt-3' : 'pt-5 sm:pt-7'
        }`}
      >
        <div
          className={`premium-nav relative flex h-[72px] items-center justify-between rounded-2xl px-4 sm:h-20 sm:rounded-[1.8rem] sm:px-7 ${
            scrolled
              ? 'premium-nav-scrolled'
              : 'border border-transparent bg-white/30 dark:bg-slate-950/20'
          }`}
        >
          {/* Brand and logo */}
          <button
            type="button"
            onClick={handleSecretClick}
            aria-label="Denipitiya West Sanasa home"
            className="group relative flex min-w-0 items-center gap-2.5 text-left outline-none"
          >
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center sm:h-12 sm:w-12">
              <img
                src="/sf.png"
                alt="Denipitiya West Sanasa logo"
                className="h-full w-full object-contain"
              />
              <span className="christmas-logo-hat" aria-hidden="true">
                🎅
              </span>
            </span>

            <span className="relative min-w-0">
              <span
                className={`relative block whitespace-nowrap text-[13px] font-black uppercase leading-tight tracking-[-0.04em] sm:text-base ${
                  scrolled
                    ? 'text-slate-900 dark:text-white'
                    : 'text-slate-900 dark:text-white'
                }`}
              >
                <span className="christmas-brand-hat" aria-hidden="true">
                  🎅
                </span>
                DENIPITIYA{' '}
                <span className="bg-gradient-to-r from-emerald-500 to-green-700 bg-clip-text text-transparent">
                  WEST
                </span>
              </span>

              <span className="mt-1 block text-[8px] font-bold uppercase tracking-[0.24em] text-slate-500 sm:text-[9px] sm:tracking-[0.35em] dark:text-slate-400">
                {lang === 'si'
                  ? 'සණස සමිතිය'
                  : lang === 'ta'
                    ? 'சனச சங்கம்'
                    : 'SANASA SOCIETY'}
              </span>
            </span>
          </button>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 xl:flex">
            {menuItems.map((item) => {
              const active = currentPage === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigation(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`premium-nav-link relative rounded-xl px-3 py-3 text-[10px] font-extrabold uppercase tracking-[0.12em] transition-all duration-300 2xl:px-4 ${
                    active
                      ? 'premium-nav-active'
                      : 'text-slate-600 hover:bg-emerald-500/10 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute inset-0 -z-0 rounded-xl"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop controls */}
          <div className="hidden items-center gap-2 border-l border-slate-300/60 pl-4 dark:border-white/10 xl:flex">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="premium-icon-button"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={darkMode ? 'sun' : 'moon'}
                  initial={{ opacity: 0, rotate: -35, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 35, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                >
                  {darkMode ? (
                    <Sun size={18} className="text-amber-400" />
                  ) : (
                    <Moon size={18} />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={cycleLanguage}
              aria-label="Change language"
              className="premium-language-button"
            >
              <Languages size={15} />
              <span>{lang.toUpperCase()}</span>
            </button>
          </div>

          {/* Mobile and tablet controls */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="premium-icon-button"
            >
              {darkMode ? (
                <Sun size={18} className="text-amber-400" />
              ) : (
                <Moon size={18} />
              )}
            </button>

            <button
              type="button"
              onClick={cycleLanguage}
              aria-label="Change language"
              className="premium-mobile-language"
            >
              {lang.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              className="premium-menu-button"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isMenuOpen ? 'close' : 'menu'}
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                >
                  {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 -z-10 bg-slate-950/20 backdrop-blur-[2px] xl:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="mx-3 mt-3 overflow-hidden rounded-[1.7rem] border border-white/50 bg-white/95 p-3 shadow-2xl shadow-slate-950/15 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/95 sm:mx-5 xl:hidden"
            >
              <div className="mb-3 flex items-center justify-between px-3 py-2">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600">
                    Navigation
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Denipitiya West Sanasa
                  </p>
                </div>
                <Sparkles size={17} className="text-emerald-500" />
              </div>

              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {menuItems.map((item) => {
                  const active = currentPage === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavigation(item.id)}
                      className={`flex min-h-12 items-center justify-between rounded-xl px-4 py-3 text-left text-xs font-extrabold transition-all duration-200 ${
                        active
                          ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-lg shadow-emerald-900/15'
                          : 'bg-slate-100/80 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-400'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && <Sparkles size={15} />}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-slate-200/70 px-2 pt-3 dark:border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Language
                </span>
                <div className="flex gap-2">
                  {languages.map((language) => (
                    <button
                      key={language}
                      type="button"
                      onClick={() => setLang(language)}
                      aria-pressed={lang === language}
                      className={`rounded-lg px-3 py-2 text-[10px] font-black transition-all ${
                        lang === language
                          ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/20'
                          : 'bg-slate-100 text-slate-500 hover:text-emerald-600 dark:bg-white/[0.06] dark:text-slate-400'
                      }`}
                    >
                      {language.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
