import { MapPin, User, Calendar, Phone, Award, Clock } from 'lucide-react';
import { translations } from '../translations';

interface AboutOwnerProps {
  isDarkMode: boolean;
  isUrdu: boolean;
}

export default function AboutOwner({ isDarkMode, isUrdu }: AboutOwnerProps) {
  const t = translations[isUrdu ? 'ur' : 'en'];

  return (
    <section 
      id="owner-and-location" 
      className={`py-24 transition-colors duration-500 relative ${
        isDarkMode ? 'bg-brand-blackishred border-t border-brand-darkred/15' : 'bg-brand-cream border-t border-brand-cream-darker'
      }`}
    >
      <div className="absolute bottom-0 right-10 w-80 h-80 rounded-full bg-brand-darkred/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block (Grid 6-cols): Location Details & Map Frame representation */}
          <div className={`lg:col-span-6 space-y-6 ${isUrdu ? 'text-right' : 'text-left'}`}>
            
            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-darkred/30 text-[11px] font-mono tracking-widest uppercase text-brand-darkred`}>
              {t.showroomBadge}
            </div>

            <h2 className={`font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight transition-colors duration-300 ${
              isDarkMode ? 'text-brand-cream' : 'text-brand-blackishred'
            }`}>
              {t.visitUsTitle} <span className="text-brand-darkred text-glow-red">Lahore</span>
            </h2>

            <p className={`text-sm sm:text-base leading-relaxed ${
              isDarkMode ? 'text-brand-cream/80' : 'text-brand-blackishred/80'
            }`}>
              {t.visitUsDesc}
            </p>

            {/* Address parameters */}
            <div className={`p-6 rounded-xl border space-y-4 ${
              isDarkMode ? 'bg-brand-blackishred/60 border-brand-darkred/20' : 'bg-brand-cream-soft border-brand-cream-darker'
            }`}>
              <div className={`flex items-start gap-3.5 ${isUrdu ? 'flex-row-reverse text-right' : 'flex-row text-left'}`}>
                <MapPin className="h-5.5 w-5.5 text-brand-darkred shrink-0 mt-0.5" />
                <div>
                  <h4 className={`text-xs font-mono uppercase font-bold tracking-wider ${isDarkMode ? 'text-brand-cream/50' : 'text-brand-blackishred/50'}`}>{t.addressLabel}</h4>
                  <p className={`text-sm font-semibold mt-1 leading-relaxed ${isDarkMode ? 'text-brand-cream' : 'text-brand-blackishred'}`}>
                    {t.actualAddress}
                  </p>
                </div>
              </div>

              <div className={`grid grid-cols-2 gap-4 pt-2 border-t border-brand-darkred/10 ${isUrdu ? 'text-right' : 'text-left'}`}>
                <div className={`flex items-center gap-2.5 text-xs ${isUrdu ? 'flex-row-reverse text-right' : 'flex-row text-left'}`}>
                  <Clock className="h-4.5 w-4.5 text-brand-darkred shrink-0" />
                  <div>
                    <span className={`block text-[10px] font-mono uppercase ${isDarkMode ? 'text-brand-cream/40' : 'text-brand-blackishred/40'}`}>{t.businessHours}</span>
                    <span className="font-semibold block text-[11px]">{isUrdu ? "صبح 11:00 بجے تا رات 10:00 بجے" : "11:00 AM - 10:00 PM"}</span>
                  </div>
                </div>

                <div className={`flex items-center gap-2.5 text-xs ${isUrdu ? 'flex-row-reverse text-right' : 'flex-row text-left'}`}>
                  <Phone className="h-4.5 w-4.5 text-brand-darkred shrink-0" />
                  <div>
                    <span className={`block text-[10px] font-mono uppercase ${isDarkMode ? 'text-brand-cream/40' : 'text-brand-blackishred/40'}`}>{t.directInquiry}</span>
                    <a href="tel:03192223362" className="font-semibold block hover:text-brand-darkred text-[11px] duration-150">0319-2223362</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Quick Link Action Button */}
            <a 
              href="https://maps.google.com/?q=30+CCA+Block+C+Khayaban+e+Amin+Defence+Road+Lahore"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-darkred text-brand-cream font-display font-medium uppercase tracking-wider text-xs hover:bg-brand-brightred transition-all duration-300 shadow-md shadow-brand-darkred/15 cursor-pointer"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              <span>{t.getDirections}</span>
            </a>

          </div>

          {/* Right Block (Grid 6-cols): Owner Card Layout */}
          <div className="lg:col-span-6">
            <div className={`p-8 sm:p-10 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
              isDarkMode 
                ? 'bg-brand-blackishred/80 border-brand-darkred/30 focus-within:border-brand-brightred shadow-[0_10px_40px_rgba(0,0,0,0.6)]' 
                : 'bg-brand-cream border-brand-cream-darker shadow-md'
            }`}>
              
              {/* Gold glow circle overlay in corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-500/10 to-transparent rounded-full pointer-events-none" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-start mb-6 border-b border-brand-darkred/10 pb-6">
                
                {/* Visual Profile Photo representing Abrar Ali */}
                <div className={`flex flex-col items-center sm:items-start text-center sm:text-left gap-3 ${isUrdu ? 'sm:items-end sm:text-right' : ''}`}>
                  <div className={`relative rounded-2xl overflow-hidden border-2 shrink-0 h-28 w-28 sm:h-32 sm:w-32 shadow-lg transition-transform duration-300 hover:scale-[1.03] ${
                    isDarkMode 
                      ? 'border-brand-darkred/45 bg-brand-blackishred shadow-[0_10px_25px_-5px_rgba(139,0,0,0.3)]' 
                      : 'border-brand-darkred/25 bg-brand-cream-darker/50 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)]'
                  }`}>
                    <img 
                      src="https://res.cloudinary.com/dccon3vwq/image/upload/f_auto,q_auto/1000250880_igwlmq" 
                      alt="Abrar Ali - Proprietor" 
                      className="h-full w-full object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                    <div className={`absolute bottom-1 right-1 p-1 rounded-full shadow-md border ${
                      isDarkMode ? 'bg-brand-darkred border-brand-blackishred text-brand-cream' : 'bg-brand-darkred border-brand-cream text-brand-cream'
                    }`}>
                      <Award className="h-4 w-4" />
                    </div>
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-brand-darkred font-bold">{t.proprietorLabel}</span>
                    <h3 className={`font-display text-lg sm:text-xl font-extrabold tracking-tight ${
                      isDarkMode ? 'text-brand-cream' : 'text-brand-blackishred'
                    }`}>
                      ABRAR ALI
                    </h3>
                  </div>
                </div>

                {/* Visual Profile Photo representing Raza Ali */}
                <div className={`flex flex-col items-center sm:items-start text-center sm:text-left gap-3 ${isUrdu ? 'sm:items-end sm:text-right' : ''}`}>
                  <div className={`relative rounded-2xl overflow-hidden border-2 shrink-0 h-28 w-28 sm:h-32 sm:w-32 shadow-lg transition-transform duration-300 hover:scale-[1.03] ${
                    isDarkMode 
                      ? 'border-brand-darkred/45 bg-brand-blackishred shadow-[0_10px_25px_-5px_rgba(139,0,0,0.3)]' 
                      : 'border-brand-darkred/25 bg-brand-cream-darker/50 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)]'
                  }`}>
                    <img 
                      src="https://res.cloudinary.com/dccon3vwq/image/upload/f_auto,q_auto/1000250886_nsllno" 
                      alt="Raza Ali - Operational Manager" 
                      className="h-full w-full object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                    <div className={`absolute bottom-1 right-1 p-1 rounded-full shadow-md border ${
                      isDarkMode ? 'bg-brand-darkred border-brand-blackishred text-brand-cream' : 'bg-brand-darkred border-brand-cream text-brand-cream'
                    }`}>
                      <User className="h-4 w-4" />
                    </div>
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-brand-darkred font-bold">{t.managedBy}</span>
                    <h3 className={`font-display text-lg sm:text-xl font-extrabold tracking-tight ${
                      isDarkMode ? 'text-brand-cream' : 'text-brand-blackishred'
                    }`}>
                      RAZA ALI
                    </h3>
                    <span className={`block text-[10px] font-mono uppercase tracking-widest text-brand-darkred/60 mt-0.5`}>
                      {t.operationalManager}
                    </span>
                  </div>
                </div>

              </div>

              {/* Owner text block */}
              <p className={`text-xs sm:text-sm leading-relaxed mb-6 italic ${isUrdu ? 'text-right' : 'text-left'} ${
                isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/80'
              }`}>
                {t.ownerQuote}
              </p>

              {/* Specific features validation boxes */}
              <div className="grid grid-cols-2 gap-4">
                <div className={`p-4 rounded-lg text-center ${isDarkMode ? 'bg-brand-blackishred/60 border border-brand-darkred/10' : 'bg-brand-cream-soft border border-brand-cream-darker'}`}>
                  <span className="block text-xl font-bold text-brand-darkred">100%</span>
                  <p className={`text-[10px] mt-1 ${isDarkMode ? 'text-brand-cream/50' : 'text-brand-blackishred/50'}`}>{t.genuineDocs}</p>
                </div>
                <div className={`p-4 rounded-lg text-center ${isDarkMode ? 'bg-brand-blackishred/60 border border-brand-darkred/10' : 'bg-brand-cream-soft border border-brand-cream-darker'}`}>
                  <span className="block text-xl font-bold text-brand-darkred">{isUrdu ? "زیرو" : "Zero"}</span>
                  <p className={`text-[10px] mt-1 ${isDarkMode ? 'text-brand-cream/50' : 'text-brand-blackishred/50'}`}>{t.middlemanLabel}</p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
