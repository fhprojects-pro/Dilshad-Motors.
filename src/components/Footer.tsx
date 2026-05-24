import { ChevronUp, Facebook, Instagram, MessageCircle, Phone, Mail, MapPin, Music } from 'lucide-react';
import { translations } from '../translations';

interface FooterProps {
  isDarkMode: boolean;
  isUrdu: boolean;
}

export default function Footer({ isDarkMode, isUrdu }: FooterProps) {
  const t = translations[isUrdu ? 'ur' : 'en'];
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      className="relative pt-20 pb-12 transition-colors duration-500 border-t bg-brand-blackishred border-brand-darkred/20 text-brand-cream/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core brand and links block */}
        <div className={`grid grid-cols-1 md:grid-cols-12 gap-12 mb-12 ${isUrdu ? 'text-right' : 'text-left'}`}>
          
          {/* Col 1 (Grid 5-cols): Logo + Description */}
          <div className="md:col-span-5 space-y-4">
            <div className={`flex items-center gap-0 ${isUrdu ? 'flex-row-reverse justify-end' : 'flex-row'}`}>
              <div className="relative h-11 w-11 overflow-hidden flex items-center justify-center shrink-0">
                <img 
                  src="https://res.cloudinary.com/dccon3vwq/image/upload/f_auto,q_auto/1000250792_vfgfbf" 
                  alt="D" 
                  className="h-full w-full object-contain filter scale-110 translate-x-[1px]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="-ml-[6px] sm:-ml-[8px]">
                <span className="font-display text-xl font-bold tracking-widest uppercase text-brand-cream">
                  ILSHAD <span className="text-brand-darkred text-glow-red">MOTORS</span>
                </span>
              </div>
            </div>
            
            <p className="text-xs leading-relaxed max-w-sm text-brand-cream/60">
              {isUrdu 
                ? <><strong>Dilshad Motors</strong> گاڑیوں کے سودوں میں آپ کا بااعتماد پارٹنر اور لاہور کا سب سے بڑا ڈائریکٹ باہمی معاہدے کا پلیٹ فارم ہے۔ ہم دستاویزات کی مکمل تصدیق اور شفاف قیمتوں کے تعین کو یقینی بناتے ہیں۔</>
                : <><strong>Dilshad Motors</strong> is your trusted partner in car deals and Lahore's preeminent direct-contract vehicle matching partner. We ensure strict document authentication, pre-screened direct buyers, and transparent valuation assessments.</>
              }
            </p>

            {/* Social Media Row matching user requests */}
            <div className={`flex items-center gap-3.5 pt-2 ${isUrdu ? 'justify-end' : 'justify-start'}`}>
              {/* WhatsApp */}
              <a 
                href="https://wa.me/923192223362?text=Hello%20I%20want%20to%20contact%20you"
                target="_blank"
                rel="noopener noreferrer"
                title="Contact WhatsApp"
                className="p-2.5 rounded-full transition-all duration-300 border hover:bg-brand-darkred hover:text-brand-cream border-brand-darkred/30 bg-black/40 text-brand-cream/80"
              >
                <MessageCircle className="h-5 w-5" />
              </a>

              {/* Facebook */}
              <a 
                href="https://www.facebook.com/share/1BVBMxxE6E/"
                target="_blank"
                rel="noopener noreferrer"
                title="Visit Facebook"
                className="p-2.5 rounded-full transition-all duration-300 border hover:bg-brand-darkred hover:text-brand-cream border-brand-darkred/30 bg-black/40 text-brand-cream/80"
              >
                <Facebook className="h-5 w-5" />
              </a>

              {/* Instagram */}
              <a 
                href="https://www.instagram.com/dilshadmotors?igsh=NW5qYzRod3Y4eDJ5"
                target="_blank"
                rel="noopener noreferrer"
                title="Visit Instagram"
                className="p-2.5 rounded-full transition-all duration-300 border hover:bg-brand-darkred hover:text-brand-cream border-brand-darkred/30 bg-black/40 text-brand-cream/80"
              >
                <Instagram className="h-5 w-5" />
              </a>

              {/* TikTok */}
              <a 
                href="https://www.tiktok.com/@dilshadmotors?_r=1&_t=ZS-96cKwhtqaIb"
                target="_blank"
                rel="noopener noreferrer"
                title="Visit Tik Tok"
                className="p-2.5 rounded-full transition-all duration-300 border hover:bg-brand-darkred hover:text-brand-cream flex items-center justify-center border-brand-darkred/30 bg-black/40 text-brand-cream/80"
              >
                <Music className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Col 2 (Grid 3-cols): Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase font-bold tracking-widest text-brand-darkred">{t.quicklinksTitle}</h4>
            <ul className="space-y-2 text-xs font-medium text-brand-cream/70">
              {[
                { label: t.navInventory, id: 'inventory' },
                { label: t.navServices, id: 'services' },
                { label: t.navReviews, id: 'reviews' },
                { label: t.navOwnerAndLocation, id: 'owner-and-location' },
                { label: t.navContact, id: 'contact' },
              ].map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={() => {
                      const el = document.getElementById(link.id);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`hover:text-brand-darkred transition-colors cursor-pointer block w-full py-0.5 ${isUrdu ? 'text-right' : 'text-left'}`}
                  >
                    • {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 (Grid 4-cols): Official coordinates */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono uppercase font-bold tracking-widest text-brand-darkred">{t.headquartersTitle}</h4>
            <div className="space-y-3.5 text-xs font-medium text-brand-cream/70">
              <div className={`flex gap-2.5 items-start ${isUrdu ? 'flex-row-reverse' : ''}`}>
                <MapPin className="h-4.5 w-4.5 text-brand-darkred shrink-0" />
                <span>
                  {t.actualAddress}
                </span>
              </div>
              <div className={`flex gap-2.5 items-center ${isUrdu ? 'flex-row-reverse' : ''}`}>
                <Phone className="h-4.5 w-4.5 text-brand-darkred shrink-0" />
                <a href="tel:03192223362" className="hover:text-brand-darkred duration-150">
                  0319-2223362
                </a>
              </div>
              <div className={`flex gap-2.5 items-center ${isUrdu ? 'flex-row-reverse' : ''}`}>
                <Mail className="h-4.5 w-4.5 text-brand-darkred shrink-0" />
                <a href="mailto:razaalias786@gmail.com" className="hover:text-brand-darkred duration-150 truncate">
                  razaalias786@gmail.com
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Lower row: COPYRIGHT & BACK-TO-TOP BUTTON */}
        <div className={`pt-8 mt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-6 relative border-brand-darkred/10 ${
          isUrdu ? 'sm:flex-row-reverse' : ''
        }`}>
          <div className={`flex flex-col gap-2 text-[10px] sm:text-xs font-mono ${isUrdu ? 'text-right' : 'text-left'}`}>
            <div className="text-brand-cream/50">
              © {new Date().getFullYear()} DILSHAD MOTORS. {isUrdu ? 'جملہ حقوق محفوظ ہیں۔ پروپرائیٹر: ابرار علی • انتظام بذریعہ: رضا علی • لاہور۔' : 'ALL RIGHTS RESERVED • PROPRIETOR: ABRAR ALI • MANAGED BY RAZA ALI • LAHORE.'}
            </div>
            <div className={`flex flex-wrap items-center gap-x-1.5 gap-y-1 text-brand-cream/40 ${isUrdu ? 'justify-end' : 'justify-start'}`}>
              <span>Website developed by</span>
              <span className="text-brand-darkred font-semibold">Farhan Haider</span>
              <span className="opacity-60">•</span>
              <a 
                href="mailto:4rhanhaider@gmail.com" 
                className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs text-brand-darkred bg-brand-darkred/10 hover:bg-brand-darkred hover:text-white px-2.5 py-1 rounded-full border border-brand-darkred/20 transition-all font-semibold font-mono shadow-[0_0_8px_rgba(139,0,0,0.05)] cursor-pointer"
                title="Send Email to Farhan Haider"
              >
                <Mail className="h-3 w-3 animate-pulse" />
                <span>4rhanhaider@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Core Scroll To Top requested */}
          <button
            id="scroll-to-top-btn"
            onClick={scrollToTop}
            className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-xs font-mono tracking-wider uppercase bg-brand-darkred text-brand-cream hover:bg-brand-brightred transition-all duration-300 shadow-md glow-premium-hover cursor-pointer ${
              isUrdu ? 'flex-row-reverse' : ''
            }`}
            title="Scroll back to top of page"
            aria-label="Scroll back to top of page"
          >
            <span>{t.toTop}</span>
            <ChevronUp className="h-4 w-4 animate-bounce" />
          </button>
        </div>

      </div>
    </footer>
  );
}
