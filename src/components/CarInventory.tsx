import { useState } from 'react';
import { Car } from '../types';
import { INITIAL_CARS } from '../data/cars';
import { ShieldCheck, Calendar, Zap, Compass, RefreshCw, MessageCircle, X, CheckSquare, Sparkles } from 'lucide-react';
import { translations } from '../translations';

interface CarInventoryProps {
  isDarkMode: boolean;
  isUrdu: boolean;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedType: string;
  setSelectedType: (type: string) => void;
  selectedMaxPrice: number;
  setSelectedMaxPrice: (price: number) => void;
}

export default function CarInventory({
  isDarkMode,
  isUrdu,
  searchTerm,
  setSearchTerm,
  selectedType,
  setSelectedType,
  selectedMaxPrice,
  setSelectedMaxPrice
}: CarInventoryProps) {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const t = translations[isUrdu ? 'ur' : 'en'];

  // Filter cars based on searching inputs
  const filteredCars = INITIAL_CARS.filter(car => {
    const matchesSearch = 
      car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.color.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedType === 'All' || car.fuelType === selectedType;
    const matchesPrice = car.priceNum <= selectedMaxPrice;

    return matchesSearch && matchesType && matchesPrice;
  });

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedType('All');
    setSelectedMaxPrice(25000000);
  };

  const getWhatsAppLink = (car: Car) => {
    const message = `Hello Abrar Ali, I seen your listed *${car.year} ${car.make} ${car.model}* (${car.color}) on your website. Is it still available? I want to coordinate a viewing. Thank you!`;
    return `https://wa.me/923192223362?text=${encodeURIComponent(message)}`;
  };

  return (
    <section 
      id="inventory" 
      className={`py-24 transition-colors duration-500 min-h-screen relative ${
        isDarkMode ? 'bg-brand-blackishred border-t border-brand-darkred/15' : 'bg-brand-cream border-t border-brand-cream-darker'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className={`flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 ${isUrdu ? 'text-right md:flex-row-reverse' : 'text-left'}`}>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-darkred/30 text-[11px] font-mono tracking-widest uppercase text-brand-darkred mb-4">
              {t.stockBadge}
            </div>
            <h2 className={`font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight transition-colors duration-300 ${
              isDarkMode ? 'text-brand-cream' : 'text-brand-blackishred'
            }`}>
              {t.ourVerified} <span className="text-brand-darkred text-glow-red">Showroom</span>
            </h2>
            <p className={`text-xs sm:text-sm mt-3 max-w-xl ${
              isDarkMode ? 'text-brand-cream/60' : 'text-brand-blackishred/60'
            }`}>
              {t.showroomDesc}
            </p>
          </div>

          {/* Quick interactive category filters */}
          <div className="flex flex-wrap gap-2 items-center">
            {[
              { label: t.fuelAllShort, value: 'All' },
              { label: t.fuelPetrolShort, value: 'Petrol' },
              { label: t.fuelHybridShort, value: 'Hybrid' },
              { label: t.fuelDieselShort, value: 'Diesel' }
            ].map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedType(category.value)}
                className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-widest border transition-all duration-300 cursor-pointer ${
                  selectedType === category.value
                    ? 'bg-brand-darkred border-brand-brightred text-brand-cream shadow-[0_0_15px_rgba(139,0,0,0.3)] font-semibold'
                    : isDarkMode
                      ? 'bg-brand-blackishred/50 border-brand-darkred/20 text-brand-cream/70 hover:border-brand-darkred/60'
                      : 'bg-brand-cream-soft border-brand-cream-darker text-brand-blackishred/70 hover:border-brand-darkred/30'
                }`}
              >
                {category.label}
              </button>
            ))}
            
            {(searchTerm || selectedType !== 'All' || selectedMaxPrice < 25000000) && (
              <button
                onClick={handleResetFilters}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-sans text-brand-darkred border border-dashed border-brand-darkred hover:bg-brand-darkred hover:text-brand-cream transition-all cursor-pointer"
              >
                <RefreshCw className="h-3 w-3 animate-spin duration-[4s]" /> {t.clearFilters}
              </button>
            )}
          </div>
        </div>

        {/* Search status summary */}
        <div className={`mb-8 text-xs font-mono ${isUrdu ? 'text-right' : 'text-left'} ${
          isDarkMode ? 'text-brand-cream/50' : 'text-brand-blackishred/50'
        }`}>
          {isUrdu 
            ? `دلشاد اسٹاک میں ${filteredCars.length} گاڑیاں دکھائی جا رہی ہیں`
            : `Showing ${filteredCars.length} matches inside Dilshad stock`
          }
          {searchTerm && ` for "${searchTerm}"`}
          {selectedType !== 'All' && ` [${selectedType}]`}
          {selectedMaxPrice < 25000000 && ` [Under ${(selectedMaxPrice/1000000).toFixed(1)}M PKR]`}
        </div>

        {/* Inventory empty handler */}
        {filteredCars.length === 0 ? (
          <div className={`text-center py-20 rounded-2xl border ${
            isDarkMode ? 'bg-brand-blackishred/50 border-brand-darkred/20' : 'bg-brand-cream-soft border-brand-cream-darker'
          }`}>
            <Compass className="h-12 w-12 text-brand-darkred mx-auto mb-4 opacity-50 block" />
            <h3 className={`text-lg font-bold ${isDarkMode ? 'text-brand-cream' : 'text-brand-blackishred'}`}>{t.noExactCars}</h3>
            <p className={`text-xs max-w-md mx-auto mt-2 leading-relaxed ${isDarkMode ? 'text-brand-cream/60' : 'text-brand-blackishred/60'}`}>
              {t.noExactCarsDesc}
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-6 px-5 py-2.5 rounded-lg bg-brand-darkred text-brand-cream text-xs font-display font-bold uppercase hover:bg-brand-brightred transition-all cursor-pointer"
            >
              {t.resetQuery}
            </button>
            <a
              href="https://wa.me/923192223362?text=Hello%20Abrar%20Ali,%20I%20am%20looking%20for%20a%20car%20that%20isn't%20currently%20visible%20on%20your%20website..."
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 inline-flex items-center gap-2 py-2.5 px-5 rounded-lg border border-brand-darkred text-xs text-brand-darkred font-display font-medium hover:bg-brand-darkred hover:text-brand-cream transition-all"
            >
              <MessageCircle className="h-4 w-4" /> {t.messageCustomRequest}
            </a>
          </div>
        ) : (
          /* Cards Grid: Enforcing 4:3 Ratio for Images */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCars.map((car) => (
              <div 
                key={car.id}
                className={`rounded-xl border overflow-hidden transition-all duration-300 relative group ${
                  isDarkMode 
                    ? 'bg-brand-blackishred/80 border-brand-darkred/20 hover:border-brand-darkred/60 hover:bg-brand-blackishred shadow-[0_4px_30px_rgba(0,0,0,0.5)]' 
                    : 'bg-brand-cream-soft border-brand-cream-darker hover:border-brand-darkred hover:bg-white shadow-[0_4px_20px_rgba(139,0,0,0.02)]'
                }`}
              >
                
                {/* Image Wrap: STRICT 4:3 RATIO requested */}
                <div className="aspect-[4/3] relative w-full overflow-hidden bg-brand-blackishred/10">
                  {car.featured && (
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-brand-darkred text-brand-cream text-[10px] font-mono tracking-widest uppercase py-1 px-2.5 rounded shadow-lg">
                      <Sparkles className="h-3 w-3 shrink-0" /> {t.showcaseDeal}
                    </div>
                  )}

                  <img 
                    src={car.image} 
                    alt={`${car.year} ${car.make} ${car.model}`} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 referrerPolicy='no-referrer'"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle black overlay inside photo base */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blackishred/40 to-transparent pointer-events-none" />
                  
                  {car.inspectionPassed && (
                    <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 bg-black/80 backdrop-blur-md text-brand-cream text-[10px] sm:text-xs tracking-wider border border-emerald-500/30 font-medium py-1 px-2.5 rounded-full">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> {t.inspectedVerified}
                    </div>
                  )}
                </div>

                {/* Listing Core Specs */}
                <div className={`p-6 ${isUrdu ? 'text-right' : 'text-left'}`}>
                  <div className={`flex justify-between items-center text-xs mb-2 font-mono ${
                    isUrdu ? 'flex-row-reverse' : ''
                  } ${
                    isDarkMode ? 'text-brand-cream/50' : 'text-brand-blackishred/50'
                  }`}>
                    <span>{car.year} • {isUrdu ? car.engine.replace('cc', 'سی سی') : car.engine}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-brand-darkred/10 text-brand-darkred font-semibold uppercase">
                      {isUrdu 
                        ? (car.fuelType === 'Petrol' ? t.fuelPetrolShort : (car.fuelType === 'Hybrid' ? t.fuelHybridShort : t.fuelDieselShort))
                        : car.fuelType
                      }
                    </span>
                  </div>

                  <h3 className={`font-display text-lg sm:text-xl font-bold tracking-tight mb-4 truncate ${
                    isDarkMode ? 'text-brand-cream group-hover:text-brand-brightred' : 'text-brand-blackishred group-hover:text-brand-darkred'
                  }`}>
                    {car.make} <span className="font-light">{car.model}</span>
                  </h3>

                  {/* Pricing and Details Grid */}
                  <div className={`grid grid-cols-2 gap-3 mb-6 p-3 rounded-lg text-xs leading-relaxed ${
                    isUrdu ? 'text-right' : 'text-left'
                  } ${
                    isDarkMode ? 'bg-brand-blackishred/90 border border-brand-darkred/10' : 'bg-brand-cream-soft border border-brand-cream-darker'
                  }`}>
                    <div className={isUrdu ? 'order-2' : ''}>
                      <span className={`block text-[10px] font-mono uppercase tracking-wider ${isDarkMode ? 'text-brand-cream/40' : 'text-brand-blackishred/40'}`}>{t.priceLabel}</span>
                      <strong className="text-sm font-bold text-brand-darkred font-display">{car.price}</strong>
                    </div>
                    <div className={isUrdu ? 'order-1' : ''}>
                      <span className={`block text-[10px] font-mono uppercase tracking-wider ${isDarkMode ? 'text-brand-cream/40' : 'text-brand-blackishred/40'}`}>{t.mileageLabel}</span>
                      <strong className={`text-sm ${isDarkMode ? 'text-brand-cream' : 'text-brand-blackishred'}`}>{car.mileage}</strong>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setSelectedCar(car)}
                      className={`text-xs font-display font-semibold uppercase tracking-wider py-2.5 rounded-lg border text-center transition-all cursor-pointer ${
                        isDarkMode 
                          ? 'border-brand-darkred/40 text-brand-cream hover:bg-brand-darkred/20' 
                          : 'border-brand-cream-darker text-brand-blackishred hover:bg-brand-cream-darker'
                      }`}
                    >
                      {t.specifications}
                    </button>
                    
                    <a
                      href={getWhatsAppLink(car)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 px-4 py-2.5 bg-brand-darkred text-brand-cream text-xs font-display font-bold uppercase tracking-wider rounded-lg hover:bg-brand-brightred transition-all shadow-md shadow-brand-darkred/10"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" /> {t.whatsappInquiry}
                    </a>
                  </div>

                </div>

              </div>
            ))}
          </div>
        )}

        {/* Spec Sheet Dialog Modal Detail View */}
        {selectedCar && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop cover overlay */}
            <div 
              className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
              onClick={() => setSelectedCar(null)}
            />
            
            {/* Modal Body Container */}
            <div className={`relative max-w-2xl w-full rounded-2xl border p-6 sm:p-8 overflow-y-auto max-h-[90vh] transition-all duration-300 ${
              isDarkMode 
                ? 'bg-brand-blackishred border-brand-darkred/40 text-brand-cream shadow-[0_0_50px_rgba(139,0,0,0.3)]' 
                : 'bg-brand-cream border-brand-cream-darker text-brand-blackishred'
            }`}>
              
              {/* Close float button */}
              <button 
                onClick={() => setSelectedCar(null)}
                className={`absolute top-4 right-4 p-2 rounded-full border transition-all cursor-pointer hover:scale-110 ${
                  isDarkMode 
                    ? 'border-brand-darkred/30 hover:bg-brand-darkred text-brand-cream' 
                    : 'border-brand-cream-darker hover:bg-brand-cream-darker'
                }`}
              >
                <X className="h-4 w-4" />
              </button>

              {/* Title inside Modal */}
              <div className={`mb-6 ${isUrdu ? 'text-right' : 'text-left'}`}>
                <span className={`inline-block text-[10px] font-mono tracking-widest uppercase px-2.5 py-0.5 rounded bg-brand-darkred/20 text-brand-darkred font-semibold mb-2`}>
                  {selectedCar.year} {t.yearSeriesListing}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                  {selectedCar.make} <span className="text-brand-darkred">{selectedCar.model}</span>
                </h3>
                <p className={`text-xs mt-1 font-mono ${isDarkMode ? 'text-brand-cream/50' : 'text-brand-blackishred/50'}`}>
                  STOCK ID: DM-LC-{selectedCar.id.toUpperCase().slice(-5)}
                </p>
              </div>

              {/* Image Split */}
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-brand-darkred/20 mb-6 relative">
                <img 
                  src={selectedCar.image} 
                  alt={selectedCar.model} 
                  className="w-full h-full object-cover"
                />
                <div className={`absolute top-3 ${isUrdu ? 'right-3' : 'left-3'} bg-emerald-500 text-white text-[10px] font-mono tracking-widest uppercase py-1 px-3 rounded-full flex items-center gap-1.5 shadow-lg`}>
                  <ShieldCheck className="h-3.5 w-3.5" /> {t.certifiedReport}
                </div>
              </div>

              {/* Specs parameters list */}
              <div className={`grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 ${isUrdu ? 'text-right' : 'text-left'}`}>
                <div className={`p-3 rounded-lg border ${isDarkMode ? 'bg-brand-blackishred/50 border-brand-darkred/10' : 'bg-brand-cream-soft border-brand-cream-darker'}`}>
                  <span className={`block text-[9px] font-mono uppercase ${isDarkMode ? 'text-brand-cream/40' : 'text-brand-blackishred/40'}`}>{t.retailValue}</span>
                  <span className="text-sm font-bold text-brand-darkred font-mono">{selectedCar.price}</span>
                </div>
                <div className={`p-3 rounded-lg border ${isDarkMode ? 'bg-brand-blackishred/50 border-brand-darkred/10' : 'bg-brand-cream-soft border-brand-cream-darker'}`}>
                  <span className={`block text-[9px] font-mono uppercase ${isDarkMode ? 'text-brand-cream/40' : 'text-brand-blackishred/40'}`}>{t.mileageLabel}</span>
                  <span className="text-sm font-bold font-mono">{selectedCar.mileage}</span>
                </div>
                <div className={`p-3 rounded-lg border ${isDarkMode ? 'bg-brand-blackishred/50 border-brand-darkred/10' : 'bg-brand-cream-soft border-brand-cream-darker'}`}>
                  <span className={`block text-[9px] font-mono uppercase ${isDarkMode ? 'text-brand-cream/40' : 'text-brand-blackishred/40'}`}>{t.transmission}</span>
                  <span className="text-sm font-semibold">
                    {isUrdu 
                      ? (selectedCar.transmission.toLowerCase().includes('automatic') ? 'آٹومیٹک' : 'مینول') 
                      : selectedCar.transmission
                    }
                  </span>
                </div>
                <div className={`p-3 rounded-lg border ${isDarkMode ? 'bg-brand-blackishred/50 border-brand-darkred/10' : 'bg-brand-cream-soft border-brand-cream-darker'}`}>
                  <span className={`block text-[9px] font-mono uppercase ${isDarkMode ? 'text-brand-cream/40' : 'text-brand-blackishred/40'}`}>{t.engineLabel}</span>
                  <span className="text-sm font-semibold">{isUrdu ? selectedCar.engine.replace('cc', 'سی سی') : selectedCar.engine}</span>
                </div>
              </div>

              {/* Inspection and features checklist */}
              <div className={`space-y-4 mb-8 ${isUrdu ? 'text-right' : 'text-left'}`}>
                <h4 className={`font-display text-sm font-bold uppercase tracking-wider text-brand-darkred border-b border-brand-darkred/10 pb-1 ${isUrdu ? 'text-right' : 'text-left'}`}>
                  {t.inspectedFeatures}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedCar.specs.map((spec, i) => (
                    <div key={i} className={`flex items-center gap-2 text-xs ${isUrdu ? 'flex-row-reverse text-right' : 'flex-row'}`}>
                      <CheckSquare className="h-4 w-4 text-brand-darkred shrink-0" />
                      <span className={isDarkMode ? 'text-brand-cream/80' : 'text-brand-blackishred/80'}>
                        {isUrdu 
                          ? spec
                            .replace('AC/Heater 100% working', 'اے سی اور ہیٹر بالکل چالو ہے')
                            .replace('Power Steering & Windows', 'پاور اسٹیرنگ اور پاور ونڈوز')
                            .replace('Excellent fuel efficiency', 'شاندار فیول اوسط')
                            .replace('Alloy rims installed', 'الائے رمز نصب ہیں')
                            .replace('Leather Seat covers', 'چرم کی سیٹ کور')
                            .replace('Original audio player', 'اصل آڈیو پلیئر موجود ہے')
                            .replace('Suspension 100%', 'سسپنشن سو فیصد درست ہے')
                            .replace('Smooth shift manual', 'نرم گیئر کی تبدیلی')
                            .replace('LED projection headlights', 'ایل ای ڈی پروجیکٹر ہیڈلائٹس')
                            .replace('Zero engine noise', 'انجن کی کوئی آواز نہیں ہے')
                          : spec
                        }
                      </span>
                    </div>
                  ))}
                  <div className={`flex items-center gap-2 text-xs ${isUrdu ? 'flex-row-reverse text-right' : 'flex-row'}`}>
                    <CheckSquare className="h-4 w-4 text-brand-darkred shrink-0" />
                    <span className={isDarkMode ? 'text-brand-cream/80' : 'text-brand-blackishred/80'}>{t.originalBook}</span>
                  </div>
                  <div className={`flex items-center gap-2 text-xs ${isUrdu ? 'flex-row-reverse text-right' : 'flex-row'}`}>
                    <CheckSquare className="h-4 w-4 text-brand-darkred shrink-0" />
                    <span className={isDarkMode ? 'text-brand-cream/80' : 'text-brand-blackishred/80'}>{t.tokenTax}</span>
                  </div>
                  <div className={`flex items-center gap-2 text-xs ${isUrdu ? 'flex-row-reverse text-right' : 'flex-row'}`}>
                    <CheckSquare className="h-4 w-4 text-brand-darkred shrink-0" />
                    <span className={isDarkMode ? 'text-brand-cream/80' : 'text-brand-blackishred/80'}>{t.biometricAvailable}</span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Call to Action */}
              <div className={`flex flex-col sm:flex-row gap-3 pt-4 border-t border-brand-darkred/15 ${isUrdu ? 'sm:flex-row-reverse' : ''}`}>
                <a
                  href={getWhatsAppLink(selectedCar)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-brand-darkred text-brand-cream font-display font-bold uppercase tracking-wider text-xs sm:text-sm rounded-xl hover:bg-brand-brightred text-center transition-all duration-300 shadow-lg"
                >
                  {t.whatsappDirectInquiry}
                </a>
                <button
                  onClick={() => {
                    const contactForm = document.getElementById('contact');
                    if (contactForm) {
                      setSelectedCar(null);
                      contactForm.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className={`px-6 py-3 rounded-xl border font-display font-medium text-xs sm:text-sm transition-all text-center cursor-pointer ${
                    isDarkMode 
                      ? 'border-brand-darkred/30 text-brand-cream hover:bg-brand-darkred/10' 
                      : 'border-brand-cream-darker text-brand-blackishred hover:bg-brand-cream-darker'
                  }`}
                >
                  {t.makePrivateOffer}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
