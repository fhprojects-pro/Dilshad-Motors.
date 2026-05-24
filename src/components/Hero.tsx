import { Search, MapPin, CheckCircle, Flame, Star, Award } from 'lucide-react';
import { translations } from '../translations';

interface HeroProps {
  isDarkMode: boolean;
  isUrdu: boolean;
  onSearchChange: (term: string) => void;
  onTypeChange: (fuelType: string) => void;
  onMaxPriceChange: (price: number) => void;
  scrollToInventory: () => void;
  selectedSearch: string;
  selectedType: string;
  selectedMaxPrice: number;
}

export default function Hero({
  isDarkMode,
  isUrdu,
  onSearchChange,
  onTypeChange,
  onMaxPriceChange,
  scrollToInventory,
  selectedSearch,
  selectedType,
  selectedMaxPrice
}: HeroProps) {
  const t = translations[isUrdu ? 'ur' : 'en'];
  return (
    <section 
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-brand-blackishred"
    >
      {/* Immersive Automobile Marketplace Background Visual */}
      <div className="absolute inset-0 z-0 bg-black">
        <img 
          src="https://res.cloudinary.com/dccon3vwq/image/upload/f_auto,q_auto/1000250712_jjn3xm" 
          alt="Premium Automobile Marketplace Showroom Cover" 
          className={`w-full h-full object-cover object-center filter transition-all duration-700 ${
            isDarkMode 
              ? 'brightness-[0.95] contrast-[1.1] saturate-[1.15]' 
              : 'brightness-[0.06] grayscale contrast-[1.3]'
          }`}
          referrerPolicy="no-referrer"
        />
        {/* Color Gradient Overlay based on dark red + blackish red */}
        <div className={`absolute inset-0 mix-blend-multiply transition-colors duration-500 ${
          isDarkMode 
            ? 'bg-gradient-to-t from-brand-blackishred via-brand-blackishred/80 to-transparent' 
            : 'bg-gradient-to-t from-black via-black/85 to-transparent'
        }`} />
        
        {/* Dynamic ambient red back-glows requested by user */}
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-brand-darkred/20 blur-[120px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-brand-brightred/15 blur-[100px] pointer-events-none animate-bounce duration-[10s]" />
      </div>

      {/* Main Content Area: Conforming exactly to the Layout referenced */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block (Grid 7-cols): Rich typography, trust metrics, badges & description */}
          <div className={`lg:col-span-7 space-y-6 ${isUrdu ? 'text-right' : 'text-left'}`}>
            
            {/* Trust badge */}
            <div className={`inline-flex items-center px-4 py-1.5 rounded-full border text-xs font-mono tracking-wider uppercase transition-all duration-300 ${
              isDarkMode 
                ? 'bg-brand-darkred/35 border-brand-darkred text-brand-cream shadow-[0_0_15px_rgba(139,0,0,0.3)]' 
                : 'bg-black/60 border-brand-darkred/30 text-brand-cream font-semibold'
            }`}>
              {t.tagline}
            </div>

            {/* Glowing Main Title */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-brand-cream transition-colors duration-300">
              {t.heroHeadingBefore} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-brightred to-brand-darkred drop-shadow-[0_2px_10px_rgba(227,27,35,0.45)]">
                {t.heroHeadingAccent}
              </span> <br />
              {t.heroHeadingAfter}
            </h1>

            {/* Structured Pitch */}
            <p className="text-base sm:text-lg max-w-xl font-light leading-relaxed text-brand-cream/90 transition-colors duration-300">
              {t.heroPitchBefore} <strong className="font-semibold text-brand-brightred">Dilshad Motors</strong>{t.heroPitchAfter}
            </p>

            {/* Lahore Market Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg pt-2">
              <div className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-300 ${
                isUrdu ? 'flex-row-reverse text-right' : 'flex-row text-left'
              } ${
                isDarkMode 
                  ? 'bg-brand-blackishred/40 border-brand-darkred/20' 
                  : 'bg-black/60 border-brand-darkred/30'
              }`}>
                <CheckCircle className="h-5 w-5 text-brand-darkred shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-brand-cream">{t.qualityAssured}</h4>
                  <p className="text-xs text-brand-cream/70">{t.qualityAssuredDesc}</p>
                </div>
              </div>
              <div className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-300 ${
                isUrdu ? 'flex-row-reverse text-right' : 'flex-row text-left'
              } ${
                isDarkMode 
                  ? 'bg-brand-blackishred/40 border-brand-darkred/20' 
                  : 'bg-black/60 border-brand-darkred/30'
              }`}>
                <CheckCircle className="h-5 w-5 text-brand-darkred shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-brand-cream">{t.seriousBuyers}</h4>
                  <p className="text-xs text-brand-cream/70">{t.seriousBuyersDesc}</p>
                </div>
              </div>
            </div>

            {/* Recommendation Statistics Bar */}
            <div className={`flex flex-wrap items-center gap-6 p-4 rounded-xl border max-w-xl transition-all duration-300 relative overflow-hidden ${
              isUrdu ? 'flex-row-reverse text-right' : ''
            } ${
              isDarkMode 
                ? 'bg-brand-blackishred/70 border-brand-darkred/30 shadow-[0_4px_20px_rgba(139,0,0,0.15)]' 
                : 'bg-black/75 border-brand-darkred/25 shadow-[0_4px_20px_rgba(0,0,0,0.25)]'
            }`}>
              <div className="flex items-center gap-1.5 text-yellow-500">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-4 sm:h-5 w-4 sm:h-5 fill-current" />
                ))}
              </div>
              <div className={isUrdu ? 'mr-auto text-right' : ''}>
                <span className="block text-lg sm:text-xl font-bold font-display text-brand-cream">
                  {t.verifiedReviewsCount}
                </span>
                <span className="text-xs block text-brand-cream/70">
                  {t.recommendationRate}
                </span>
              </div>
            </div>

          </div>

          {/* Right Section (Grid 5-cols): Clean Glassmorphism Search Panel Layout */}
          <div className="lg:col-span-5 w-full">
            <div className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${
              isDarkMode 
                ? 'bg-brand-blackishred/85 border-brand-darkred/40 glow-premium shadow-[0_10px_50px_rgba(18,2,2,0.9)]' 
                : 'bg-brand-cream border-brand-cream-darker shadow-[0_10px_40px_rgba(139,0,0,0.06)]'
            }`}>
              <h3 className={`font-display text-lg sm:text-xl font-bold tracking-wide mb-1 uppercase ${
                isDarkMode ? 'text-brand-cream' : 'text-brand-blackishred'
              }`}>
                {t.verifiedDeals}
              </h3>
              <p className={`text-xs mb-6 ${
                isDarkMode ? 'text-brand-cream/60' : 'text-brand-blackishred/60'
              }`}>
                {t.realtimeRefine}
              </p>

              <div className="space-y-4">
                {/* Search Text Input */}
                <div>
                  <label className={`block text-xs font-mono uppercase tracking-widest mb-1.5 font-semibold ${
                    isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'
                  }`}>
                    {t.searchLabel}
                  </label>
                  <div className="relative">
                    <Search className={`absolute ${isUrdu ? 'right-3' : 'left-3'} top-3.5 h-4.5 w-4.5 ${
                      isDarkMode ? 'text-brand-cream/40' : 'text-brand-blackishred/40'
                    }`} />
                    <input 
                      type="text" 
                      placeholder={t.searchPlaceholder}
                      value={selectedSearch}
                      onChange={(e) => onSearchChange(e.target.value)}
                      className={`w-full ${isUrdu ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-3 rounded-lg font-sans text-sm outline-none transition-all border ${
                        isDarkMode 
                          ? 'bg-brand-blackishred/80 border-brand-darkred/30 text-brand-cream focus:border-brand-brightred focus:ring-1 focus:ring-brand-brightred' 
                          : 'bg-brand-cream-soft border-brand-cream-darker text-brand-blackishred focus:border-brand-darkred focus:ring-1 focus:ring-brand-darkred'
                      }`}
                    />
                  </div>
                </div>

                {/* Fuel Type/Hybrid Selector */}
                <div>
                  <label className={`block text-xs font-mono uppercase tracking-widest mb-1.5 font-semibold ${
                    isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'
                  }`}>
                    {t.fuelSelectorLabel}
                  </label>
                  <select
                    value={selectedType}
                    onChange={(e) => onTypeChange(e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg font-sans text-sm focus:outline-none transition-all border ${
                      isDarkMode 
                        ? 'bg-brand-blackishred/80 border-brand-darkred/30 text-brand-cream focus:border-brand-brightred' 
                        : 'bg-brand-cream-soft border-brand-cream-darker text-brand-blackishred focus:border-brand-darkred'
                    }`}
                  >
                    <option value="All">{t.fuelAll}</option>
                    <option value="Petrol">{t.fuelPetrol}</option>
                    <option value="Hybrid">{t.fuelHybrid}</option>
                    <option value="Diesel">{t.fuelDiesel}</option>
                  </select>
                </div>

                {/* Maximum Price Range Slider */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className={`text-xs font-mono uppercase tracking-widest font-semibold ${
                      isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'
                    }`}>
                      {t.budgetLabel}
                    </label>
                    <span className="text-sm font-bold text-brand-darkred font-mono">
                      {selectedMaxPrice === 25000000 ? t.budgetAny : `${(selectedMaxPrice / 1000000).toFixed(1)}${t.budgetLimit}`}
                    </span>
                  </div>
                  <input 
                    type="range"
                    min={400000}
                    max={25000000}
                    step={250000}
                    value={selectedMaxPrice}
                    onChange={(e) => onMaxPriceChange(Number(e.target.value))}
                    className="w-full accent-brand-darkred bg-brand-darkred/20 h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className={`flex justify-between text-[10px] font-mono mt-1 ${
                    isDarkMode ? 'text-brand-cream/40' : 'text-brand-blackishred/40'
                  }`}>
                    <span>0.4M</span>
                    <span>12.5M</span>
                    <span>25.0M+</span>
                  </div>
                </div>

                {/* Submit Action Button */}
                <button
                  onClick={() => {
                    scrollToInventory();
                  }}
                  className="w-full mt-4 py-3.5 rounded-lg bg-brand-darkred text-brand-cream font-display font-bold uppercase tracking-wider text-sm hover:bg-brand-brightred transition-all duration-300 shadow-[0_4px_20px_rgba(139,0,0,0.3)] glow-premium-hover cursor-pointer"
                >
                  {t.applyShowroom} ({selectedSearch || selectedType !== 'All' || selectedMaxPrice < 25000000 ? (isUrdu ? 'فلٹر فعال' : 'Filter On') : (isUrdu ? 'تمام گاڑیاں' : 'All Cars')})
                </button>
              </div>

              {/* Direct Info Badge */}
              <div className="mt-4 flex items-center justify-between">
                <span className={`text-[10px] sm:text-xs tracking-wide flex items-center gap-1.5 ${
                  isDarkMode ? 'text-brand-cream/50' : 'text-brand-blackishred/50'
                }`}>
                  <MapPin className="h-3.5 w-3.5 text-brand-darkred inline shrink-0" /> {t.lahorePk}
                </span>
                <span className={`text-[10px] font-mono tracking-wider ${
                  isDarkMode ? 'text-brand-cream/50' : 'text-brand-blackishred/50'
                }`}>
                  {t.verifiedListings}
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Aesthetic layout divider curve */}
      <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none overflow-hidden">
        <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full">
          <path 
            d="M0,80 C240,100 480,100 720,80 C960,60 1200,60 1440,80 L1440,100 L0,100 Z" 
            fill={isDarkMode ? "var(--color-brand-blackishred, #120202)" : "var(--color-brand-cream, #FFFFFF)"} 
            className="transition-colors duration-500"
          />
        </svg>
      </div>
    </section>
  );
}
