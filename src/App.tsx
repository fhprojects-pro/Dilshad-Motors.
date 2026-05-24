import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import CarInventory from './components/CarInventory';
import ReviewStats from './components/ReviewStats';
import AboutOwner from './components/AboutOwner';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { Sparkles, ShoppingBag, ShieldAlert } from 'lucide-react';
import { translations } from './translations';

export default function App() {
  // Setup luxurious Night mode by default to highlight eye-catchy dark-red glows
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('dilshad_theme');
    return saved !== null ? saved === 'dark' : true;
  });

  // State to switch whole page accurately to Urdu
  const [isUrdu, setIsUrdu] = useState<boolean>(() => {
    const saved = localStorage.getItem('dilshad_lang');
    return saved === 'urdu';
  });

  // State handles for live inventory searches triggered instantly from Hero card index
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedMaxPrice, setSelectedMaxPrice] = useState<number>(25000000);

  // Synchronize localStorage
  useEffect(() => {
    localStorage.setItem('dilshad_theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // Synchronize Language and RTL styles
  useEffect(() => {
    localStorage.setItem('dilshad_lang', isUrdu ? 'urdu' : 'english');
    if (isUrdu) {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ur';
      document.body.style.fontFamily = '"Noto Naskh Arabic", "Inter", ui-sans-serif, system-ui, sans-serif';
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = 'en';
      document.body.style.fontFamily = '';
    }
  }, [isUrdu]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const toggleLanguage = () => {
    setIsUrdu((prev) => !prev);
  };

  const scrollToInventory = () => {
    const invSection = document.getElementById('inventory');
    if (invSection) {
      invSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const t = translations[isUrdu ? 'ur' : 'en'];

  return (
    <div 
      className={`min-h-screen font-sans selection:bg-brand-darkred selection:text-brand-cream overflow-x-hidden ${
        isDarkMode 
          ? 'bg-brand-blackishred text-brand-cream' 
          : 'bg-brand-cream text-brand-blackishred'
      }`}
    >
      
      {/* Floating Call-to-action bar on wide desktop views */}
      <div className={`hidden xl:flex fixed bottom-6 z-40 items-center gap-3 p-3 rounded-xl border backdrop-blur-md shadow-2xl transition-all duration-500 hover:scale-105 ${
        isUrdu ? 'right-6' : 'left-6'
      } ${
        isDarkMode 
          ? 'bg-brand-blackishred/90 border-brand-darkred/30 text-brand-cream shadow-[0_0_20px_rgba(139,0,0,0.15)]' 
          : 'bg-white/95 border-brand-cream-darker text-brand-blackishred'
      }`}>
        <div className="p-2 bg-brand-darkred text-brand-cream rounded-lg">
          <Sparkles className="h-4.5 w-4.5 animate-pulse" />
        </div>
        <div>
          <span className="block text-[10px] h-3 font-mono text-brand-darkred tracking-wider uppercase font-bold">{t.liveAssistance}</span>
          <span className="font-semibold text-xs text-brand-darker">{t.directSupport}</span>
        </div>
        <a 
          href="tel:03192223362" 
          className="ml-2 px-3.5 py-1.5 rounded bg-brand-darkred hover:bg-brand-brightred text-brand-cream text-[11px] font-bold font-display uppercase tracking-widest duration-150"
        >
          {t.callNow}
        </a>
      </div>

      {/* Header Module */}
      <Header 
        isDarkMode={isDarkMode} 
        toggleDarkMode={toggleDarkMode} 
        isUrdu={isUrdu}
        toggleLanguage={toggleLanguage}
      />

      {/* Hero Marketplace Split Frame */}
      <Hero 
        isDarkMode={isDarkMode}
        isUrdu={isUrdu}
        onSearchChange={setSearchTerm}
        onTypeChange={setSelectedType}
        onMaxPriceChange={setSelectedMaxPrice}
        scrollToInventory={scrollToInventory}
        selectedSearch={searchTerm}
        selectedType={selectedType}
        selectedMaxPrice={selectedMaxPrice}
      />

      {/* Services Grid Module */}
      <Services 
        isDarkMode={isDarkMode} 
        isUrdu={isUrdu}
      />

      {/* Verified Showroom Inventory Explorer (Image ratios strictly 4:3) */}
      <CarInventory 
        isDarkMode={isDarkMode}
        isUrdu={isUrdu}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        selectedMaxPrice={selectedMaxPrice}
        setSelectedMaxPrice={setSelectedMaxPrice}
      />

      {/* Owner Profile & Interactive Geolocation Sector */}
      <AboutOwner 
        isDarkMode={isDarkMode} 
        isUrdu={isUrdu}
      />

      {/* Verified Client Review Portal */}
      <ReviewStats 
        isDarkMode={isDarkMode} 
        isUrdu={isUrdu}
      />

      {/* Standard Formspree Integration Sheet block */}
      <ContactForm 
        isDarkMode={isDarkMode} 
        isUrdu={isUrdu}
      />

      {/* Footer Module featuring smooth scroll-to-top button */}
      <Footer 
        isDarkMode={isDarkMode} 
        isUrdu={isUrdu}
      />

    </div>
  );
}
