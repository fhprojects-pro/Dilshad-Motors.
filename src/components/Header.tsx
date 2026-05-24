import { useState, useEffect } from 'react';
import { Sun, Moon, Phone, MessageSquare, Languages } from 'lucide-react';
import { translations } from '../translations';

interface HeaderProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  isUrdu: boolean;
  toggleLanguage: () => void;
}

export default function Header({ isDarkMode, toggleDarkMode, isUrdu, toggleLanguage }: HeaderProps) {
  const [activeSection, setActiveSection] = useState<string>('');
  const t = translations[isUrdu ? 'ur' : 'en'];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['inventory', 'services', 'owner-and-location', 'reviews', 'contact'];
      let currentSection = '';
      
      const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
      
      // Determine which section is currently active
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop - 140; // offset slightly above the header boundary
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = sectionId;
          }
        }
      }
      
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once at loading-time
    setTimeout(handleScroll, 150);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { label: t.navInventory, id: 'inventory' },
    { label: t.navServices, id: 'services' },
    { label: t.navOwnerAndLocation, id: 'owner-and-location' },
    { label: t.navReviews, id: 'reviews' },
    { label: t.navContact, id: 'contact' },
  ];

  return (
    <header 
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isDarkMode 
          ? 'bg-brand-blackishred/90 border-b border-brand-darkred/20 shadow-[0_4px_30px_rgba(18,2,2,0.8)]' 
          : 'bg-brand-cream/95 border-b border-brand-darkred/10 shadow-[0_4px_30px_rgba(139,0,0,0.05)]'
      } backdrop-blur-md`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <div 
            className="flex items-center gap-0 cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="relative h-11 w-11 sm:h-14 sm:w-14 overflow-hidden transition-all duration-300 flex items-center justify-center shrink-0">
              <img 
                src="https://res.cloudinary.com/dccon3vwq/image/upload/f_auto,q_auto/1000250792_vfgfbf" 
                alt="D" 
                className="h-full w-full object-contain filter group-hover:scale-110 transition-transform duration-300 scale-110 translate-x-[1px]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="-ml-[6px] sm:-ml-[8px] relative -top-[1px]">
              <span className={`block font-display text-lg sm:text-2xl font-bold tracking-wider uppercase transition-colors duration-300 ${
                isDarkMode ? 'text-brand-cream' : 'text-brand-blackishred'
              }`}>
                ILSHAD <span className="text-brand-darkred text-glow-red">MOTORS</span>
              </span>
              <span className={`block text-[8px] sm:text-[9px] tracking-widest font-mono uppercase font-semibold ml-[3px] ${
                isDarkMode ? 'text-brand-cream/60' : 'text-brand-blackishred/60'
              }`}>
                {t.tagline}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 sm:space-x-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`font-display text-sm font-medium tracking-wide transition-all duration-300 relative py-1 cursor-pointer hover:text-brand-darkred ${
                    isActive
                      ? 'text-brand-darkred font-semibold drop-shadow-[0_0_8px_rgba(220,38,38,0.95)] scale-105'
                      : isDarkMode ? 'text-brand-cream/80' : 'text-brand-blackishred/80'
                  }`}
                >
                  {item.label}
                  <span className={`absolute bottom-0 left-0 h-[2px] bg-brand-darkred transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 hover:w-full'
                  }`} />
                </button>
              );
            })}
          </nav>

          {/* Controls & Quick Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Language Switch Button */}
            <button
              id="language-toggle-btn"
              onClick={toggleLanguage}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
                isUrdu
                  ? 'bg-brand-darkred text-brand-cream border-brand-brightred/45 hover:bg-brand-brightred shadow-[0_0_15px_rgba(139,0,0,0.3)]'
                  : isDarkMode
                    ? 'bg-brand-blackishred/80 text-brand-cream hover:bg-brand-darkred/25 border-brand-darkred/20'
                    : 'bg-brand-cream-soft text-brand-blackishred hover:bg-brand-cream-darker border-brand-darkred/20'
              } cursor-pointer`}
              title={isUrdu ? "Switch to English" : "اردو میں تبدیل کریں"}
              aria-label="Toggle Language Mode"
            >
              <Languages className="h-4 w-4 shrink-0 text-brand-darkred" />
              <span className="text-[11px]">{isUrdu ? "English" : "اردو"}</span>
            </button>

            {/* Mode Switch Button */}
            <button
              id="mode-toggle-btn"
              onClick={toggleDarkMode}
              className={`p-2.5 rounded-full transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-brand-darkred/25 text-brand-cream hover:bg-brand-darkred/40 border border-brand-darkred/50 shadow-[0_0_15px_rgba(139,0,0,0.3)]' 
                  : 'bg-brand-cream-darker/40 text-brand-blackishred hover:bg-brand-cream-darker/60 border border-brand-darkred/20'
              } cursor-pointer`}
              title={isDarkMode ? "Switch to Day Mode" : "Switch to Night Mode"}
              aria-label="Toggle Theme Mode"
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5 text-brand-cream animate-pulse" />
              ) : (
                <Moon className="h-5 w-5 text-brand-darkred" />
              )}
            </button>

            {/* Quick Contact WhatsApp Direct */}
            <a
              id="whatsapp-header-btn"
              href="https://wa.me/923192223362?text=Hello%20I%20want%20to%20contact%20Dilshad%20Motors"
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg font-display text-xs font-semibold tracking-wider uppercase transition-all duration-300 border ${
                isDarkMode 
                  ? 'bg-brand-darkred text-brand-cream border-brand-brightred/40 hover:bg-brand-brightred glow-premium-hover' 
                  : 'bg-brand-blackishred text-brand-cream border-brand-darkred hover:bg-brand-darkred'
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              <span>{t.whatsappTab}</span>
            </a>

            {/* Compact Direct Phone */}
            <a
              id="phone-header-btn"
              href="tel:03192223362"
              className={`flex items-center justify-center p-2.5 rounded-lg transition-all duration-300 border ${
                isDarkMode 
                  ? 'bg-brand-blackishred text-brand-cream hover:bg-brand-darkred border-brand-darkred/30' 
                  : 'bg-brand-cream-darker text-brand-blackishred hover:bg-brand-cream-darker border-brand-darkred/20'
              }`}
              title="Call Phone"
            >
              <Phone className="h-5 w-5" />
            </a>

          </div>
        </div>
      </div>
    </header>
  );
}
