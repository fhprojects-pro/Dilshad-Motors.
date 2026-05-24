import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Smartphone } from 'lucide-react';
import { translations } from '../translations';

interface ContactFormProps {
  isDarkMode: boolean;
  isUrdu: boolean;
}

export default function ContactForm({ isDarkMode, isUrdu }: ContactFormProps) {
  const t = translations[isUrdu ? 'ur' : 'en'];
  /*
   * 🛑 DEVELOPER INSTRUCTION:
   * To connect your contact form to a live backend endpoint like Formspree, Formkeep, or Netlify:
   * 1. Register a free account at https://formspree.io
   * 2. Create a form and copy your Formspree Form ID (e.g., "xaygqwer").
   * 3. Replace the placeholder string in FORMSPREE_ID below with your actual form ID key.
   */
  const FORMSPREE_ID = "YOUR_FORMSPREE_ID"; // <-- Enter your Formspree ID here to go live!
  const FORMSPREE_ENDPOINT = `https://formspree.io/f/${FORMSPREE_ID}`;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('Purchase Inquiry');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    if (FORMSPREE_ID !== "YOUR_FORMSPREE_ID") {
      try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ name, phone, email, interest, message })
        });
        if (response.ok) {
          setSuccess(true);
          setName('');
          setPhone('');
          setEmail('');
          setMessage('');
        } else {
          alert("Error submitting form. Please check your Formspree ID configuration in ContactForm.tsx.");
        }
      } catch (err) {
        console.error(err);
        alert("Network error. Standard local simulation loaded instead!");
        simulateLocalSuccess();
      } finally {
        setSubmitting(false);
      }
    } else {
      // Offline local simulation when FORMSPREE_ID is still standard placeholder
      simulateLocalSuccess();
    }
  };

  const simulateLocalSuccess = () => {
    setTimeout(() => {
      setSuccess(true);
      setSubmitting(false);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setTimeout(() => setSuccess(false), 5000);
    }, 1200);
  };

  return (
    <section 
      id="contact" 
      className={`py-24 transition-colors duration-500 relative ${
        isDarkMode ? 'bg-brand-blackishred border-t border-brand-darkred/15' : 'bg-brand-cream border-t border-brand-cream-darker'
      }`}
    >
      <div className="absolute top-1/3 left-10 w-80 h-80 rounded-full bg-brand-darkred/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isUrdu ? 'text-right sm:text-center' : ''}`}>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-darkred/30 text-[11px] font-mono tracking-widest uppercase text-brand-darkred mb-4">
            {t.contactBadge}
          </div>
          <h2 className={`font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight transition-colors duration-300 ${
            isDarkMode ? 'text-brand-cream' : 'text-brand-blackishred'
          }`}>
            {t.contactHeading}
          </h2>
          <div className="w-16 h-1.5 bg-brand-darkred mx-auto mt-4 mb-4 rounded-full" />
          <p className={`text-sm sm:text-base leading-relaxed ${
            isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'
          }`}>
            {t.contactDesc}
          </p>
        </div>

        {/* Form Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start matches">
          
          {/* Left Block (Grid 5-cols): Direct Office Cards */}
          <div className={`lg:col-span-5 space-y-6 ${isUrdu ? 'text-right' : 'text-left'}`}>
            <h3 className={`font-display text-xl font-bold uppercase tracking-wider ${
              isDarkMode ? 'text-brand-cream' : 'text-brand-blackishred'
            }`}>
              {t.directContact}
            </h3>

            <div className="space-y-4">
              
              {/* Phone Card */}
              <a 
                href="tel:03192223362" 
                className={`flex gap-4 p-5 rounded-xl border transition-all duration-300 hover:scale-[1.02] ${
                  isUrdu ? 'flex-row-reverse text-right' : 'flex-row text-left'
                } ${
                  isDarkMode 
                    ? 'bg-brand-blackishred/55 border-brand-darkred/20 text-brand-cream hover:border-brand-darkred/60 shadow-[0_4px_25px_rgba(0,0,0,0.4)]' 
                    : 'bg-white border-brand-cream-darker text-brand-blackishred hover:border-brand-darkred/30 shadow-[0_4px_15px_rgba(139,0,0,0.01)]'
                }`}
              >
                <div className="p-3 bg-brand-darkred/15 rounded-lg text-brand-darkred">
                  <Smartphone className="h-5.5 w-5.5" />
                </div>
                <div>
                  <span className={`block text-[10px] font-mono uppercase font-semibold ${isDarkMode ? 'text-brand-cream/40' : 'text-brand-blackishred/40'}`}>{t.ownerLineLabel}</span>
                  <strong className="text-base font-bold tracking-wide">0319-2223362</strong>
                  <span className={`block text-xs mt-0.5 ${isDarkMode ? 'text-brand-cream/60' : 'text-brand-blackishred/60'}`}>{t.ownerLineDesc}</span>
                </div>
              </a>

              {/* Email Card */}
              <a 
                href="mailto:razaalias786@gmail.com"
                className={`flex gap-4 p-5 rounded-xl border transition-all duration-300 hover:scale-[1.02] ${
                  isUrdu ? 'flex-row-reverse text-right' : 'flex-row text-left'
                } ${
                  isDarkMode 
                    ? 'bg-brand-blackishred/55 border-brand-darkred/20 text-brand-cream hover:border-brand-darkred/60 shadow-[0_4px_25px_rgba(0,0,0,0.4)]' 
                    : 'bg-white border-brand-cream-darker text-brand-blackishred hover:border-brand-darkred/30 shadow-[0_4px_15px_rgba(139,0,0,0.01)]'
                }`}
              >
                <div className="p-3 bg-brand-darkred/15 rounded-lg text-brand-darkred">
                  <Mail className="h-5.5 w-5.5" />
                </div>
                <div>
                  <span className={`block text-[10px] font-mono uppercase font-semibold ${isDarkMode ? 'text-brand-cream/40' : 'text-brand-blackishred/40'}`}>{t.digitalMailboxLabel}</span>
                  <strong className="text-sm sm:text-base font-bold truncate block max-w-[280px]">razaalias786@gmail.com</strong>
                  <span className={`block text-xs mt-0.5 ${isDarkMode ? 'text-brand-cream/60' : 'text-brand-blackishred/60'}`}>{t.digitalMailboxDesc}</span>
                </div>
              </a>

              {/* Location Card */}
              <div 
                className={`flex gap-4 p-5 rounded-xl border transition-all duration-300 ${
                  isUrdu ? 'flex-row-reverse text-right' : 'flex-row text-left'
                } ${
                  isDarkMode 
                    ? 'bg-brand-blackishred/55 border-brand-darkred/20 text-brand-cream shadow-[0_4px_25px_rgba(0,0,0,0.4)]' 
                    : 'bg-white border-brand-cream-darker text-brand-blackishred shadow-[0_4px_15px_rgba(139,0,0,0.01)]'
                }`}
              >
                <div className="p-3 bg-brand-darkred/15 rounded-lg text-brand-darkred shrink-0">
                  <MapPin className="h-5.5 w-5.5" />
                </div>
                <div>
                  <span className={`block text-[10px] font-mono uppercase font-semibold ${isDarkMode ? 'text-brand-cream/40' : 'text-brand-blackishred/40'}`}>{t.showroomFloorLabel}</span>
                  <strong className="text-sm font-bold block mt-0.5 leading-snug">{t.actualAddress}</strong>
                  <span className={`block text-xs mt-1 ${isDarkMode ? 'text-brand-cream/60' : 'text-brand-blackishred/60'}`}>{t.showroomFloorDesc}</span>
                </div>
              </div>

            </div>

            {/* Note about API integration */}
            <div className={`p-4 rounded-xl border border-dashed text-xs leading-relaxed transition-colors ${
              isDarkMode ? 'bg-brand-darkred/5 border-brand-darkred/20 text-brand-cream/60' : 'bg-brand-cream-soft border-brand-cream-darker text-brand-blackishred/60'
            }`}>
              <strong className="font-semibold text-brand-darkred block mb-1">📋 SEO & Formspree Ready</strong>
              {isUrdu 
                ? "آپ کے ڈویلپرز فارم کو براہ راست منسلک کرنے کے لیے بالکل اسی فائل میں فارم اسپری کی داخلہ چابی استعمال کر سکتے ہیں۔" 
                : "Your developer can simply input their Formspree key into the code in /src/components/ContactForm.tsx for instant database integration + email alerts."
              }
            </div>

          </div>

          {/* Right Block (Grid 7-cols): The Interactive Form Sheet layout */}
          <div className="lg:col-span-7 w-full">
            <div className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${isUrdu ? 'text-right' : 'text-left'} ${
              isDarkMode 
                ? 'bg-brand-blackishred/85 border-brand-darkred/30 shadow-[0_8px_35px_rgba(0,0,0,0.5)] glow-premium' 
                : 'bg-white border-brand-cream-darker shadow-md'
            }`}>
              
              {success && (
                <div className={`mb-6 p-4 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm flex items-start gap-2.5 ${isUrdu ? 'flex-row-reverse text-right' : ''}`}>
                  <CheckCircle className="h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <h4 className="font-bold">{t.contactSuccessTitle}</h4>
                    <p className="text-[11px] mt-1 opacity-90">
                      {t.contactSuccessDesc}
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className={`block text-xs font-mono uppercase tracking-widest mb-1.5 font-semibold ${
                      isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'
                    }`}>
                      {t.fullNameLabel2}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={isUrdu ? "مثال: میاں احمد رضا" : "e.g. M. Ahmad Raza"}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-all focus:outline-none border ${
                        isUrdu ? 'text-right' : 'text-left'
                      } ${
                        isDarkMode 
                          ? 'bg-brand-blackishred/60 border-brand-darkred/20 text-brand-cream focus:border-brand-brightred' 
                          : 'bg-brand-cream-soft border-brand-cream-darker text-brand-blackishred focus:border-brand-darkred'
                      }`}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className={`block text-xs font-mono uppercase tracking-widest mb-1.5 font-semibold ${
                      isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'
                    }`}>
                      {t.phoneNumberLabel}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.phoneNumberPlaceholder}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-all focus:outline-none border ${
                        isUrdu ? 'text-right' : 'text-left'
                      } ${
                        isDarkMode 
                          ? 'bg-brand-blackishred/60 border-brand-darkred/20 text-brand-cream focus:border-brand-brightred' 
                          : 'bg-brand-cream-soft border-brand-cream-darker text-brand-blackishred focus:border-brand-darkred'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div>
                    <label className={`block text-xs font-mono uppercase tracking-widest mb-1.5 font-semibold ${
                      isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'
                    }`}>
                      {t.emailAddressLabel}
                    </label>
                    <input
                      type="email"
                      required
                      placeholder={t.emailAddressPlaceholder}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-all focus:outline-none border ${
                        isUrdu ? 'text-right' : 'text-left'
                      } ${
                        isDarkMode 
                          ? 'bg-brand-blackishred/60 border-brand-darkred/20 text-brand-cream focus:border-brand-brightred' 
                          : 'bg-brand-cream-soft border-brand-cream-darker text-brand-blackishred focus:border-brand-darkred'
                      }`}
                    />
                  </div>

                  {/* Purpose */}
                  <div>
                    <label className={`block text-xs font-mono uppercase tracking-widest mb-1.5 font-semibold ${
                      isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'
                    }`}>
                      {t.inquiryIntentLabel}
                    </label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-all focus:outline-none border ${
                        isUrdu ? 'text-right' : 'text-left'
                      } ${
                        isDarkMode 
                          ? 'bg-brand-blackishred/60 border-brand-darkred/20 text-brand-cream focus:border-brand-brightred' 
                          : 'bg-brand-cream-soft border-brand-cream-darker text-brand-blackishred focus:border-brand-darkred'
                      }`}
                    >
                      <option value="I want to Sell / List Car">{t.intentSell}</option>
                      <option value="I want to Purchase / Inspect a Car">{t.intentBuy}</option>
                      <option value="Need Price Valuation Assessment">{t.intentValuate}</option>
                      <option value="Coordinate Visit Location">{t.intentSchedule}</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className={`block text-xs font-mono uppercase tracking-widest mb-1.5 font-semibold ${
                    isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'
                  }`}>
                    {t.describeVehicleLabel}
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder={t.describeVehiclePlaceholder}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-all focus:outline-none border ${
                      isUrdu ? 'text-right' : 'text-left'
                    } ${
                      isDarkMode 
                        ? 'bg-brand-blackishred/60 border-brand-darkred/20 text-brand-cream focus:border-brand-brightred' 
                        : 'bg-brand-cream-soft border-brand-cream-darker text-brand-blackishred focus:border-brand-darkred'
                    }`}
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full py-4 rounded-xl bg-brand-darkred text-brand-cream font-display font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-brand-brightred disabled:opacity-50 transition-all duration-300 shadow-[0_4px_20px_rgba(139,0,0,0.3)] glow-premium-hover flex items-center justify-center gap-2 cursor-pointer ${
                    isUrdu ? 'flex-row-reverse' : ''
                  }`}
                >
                  <Send className="h-4.5 w-4.5" />
                  <span>{submitting ? t.transmittingText : t.transmitRequestButton}</span>
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
