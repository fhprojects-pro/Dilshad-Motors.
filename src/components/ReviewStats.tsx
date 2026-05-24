import { useState, FormEvent } from 'react';
import { Star, ShieldCheck, UserCheck, Quote, Sparkles } from 'lucide-react';
import { INITIAL_REVIEWS } from '../data/cars';
import { Review } from '../types';
import { translations } from '../translations';

interface ReviewStatsProps {
  isDarkMode: boolean;
  isUrdu: boolean;
}

export default function ReviewStats({ isDarkMode, isUrdu }: ReviewStatsProps) {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [success, setSuccess] = useState(false);
  const t = translations[isUrdu ? 'ur' : 'en'];

  const handleSubmitReview = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !comment) return;

    const newReview: Review = {
      id: `review-custom-${Date.now()}`,
      name,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0],
      verified: true
    };

    setReviews([newReview, ...reviews]);
    setName('');
    setComment('');
    setRating(5);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 4000);
  };

  return (
    <section 
      id="reviews" 
      className={`py-24 transition-colors duration-500 relative ${
        isDarkMode ? 'bg-brand-blackishred border-t border-brand-darkred/15' : 'bg-brand-cream border-t border-brand-cream-darker'
      }`}
    >
      <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-brand-darkred/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-darkred/30 text-[11px] font-mono tracking-widest uppercase text-brand-darkred mb-4">
            {t.reviewsBadge}
          </div>
          <h2 className={`font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight transition-colors duration-300 ${
            isDarkMode ? 'text-brand-cream' : 'text-brand-blackishred'
          }`}>
            98% {t.reviewsHeading}
          </h2>
          <div className="w-16 h-1.5 bg-brand-darkred mx-auto mt-4 mb-4 rounded-full" />
          <p className={`text-sm sm:text-base leading-relaxed ${
            isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'
          }`}>
            {t.reviewsDesc}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 text-center">
          <div className={`p-8 rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${
            isDarkMode ? 'bg-brand-blackishred/90 border-brand-darkred/20' : 'bg-brand-cream-soft border-brand-cream-darker'
          }`}>
            <strong className="block text-4xl sm:text-5xl font-extrabold font-display text-brand-darkred mb-2 text-glow-red">{isUrdu ? "71" : "71"}</strong>
            <span className={`block text-xs font-mono uppercase tracking-widest font-semibold ${isDarkMode ? 'text-brand-cream/50' : 'text-brand-blackishred/50'}`}>{t.googleReviews}</span>
            <p className={`text-xs mt-3 ${isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'}`}>{t.googleReviewsDesc}</p>
          </div>

          <div className={`p-8 rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${
            isDarkMode ? 'bg-brand-blackishred/90 border-brand-darkred/20' : 'bg-brand-cream-soft border-brand-cream-darker'
          }`}>
            <strong className="block text-4xl sm:text-5xl font-extrabold font-display text-brand-darkred mb-2 text-glow-red">98%</strong>
            <span className={`block text-xs font-mono uppercase tracking-widest font-semibold ${isDarkMode ? 'text-brand-cream/50' : 'text-brand-blackishred/50'}`}>{t.recommendLabel}</span>
            <p className={`text-xs mt-3 ${isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'}`}>{t.recommendDesc}</p>
          </div>

          <div className={`p-8 rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${
            isDarkMode ? 'bg-brand-blackishred/90 border-brand-darkred/20' : 'bg-brand-cream-soft border-brand-cream-darker'
          }`}>
            <strong className="block text-4xl sm:text-5xl font-extrabold font-display text-brand-darkred mb-2 text-glow-red">{isUrdu ? "24 گھنٹے" : "24 hrs"}</strong>
            <span className={`block text-xs font-mono uppercase tracking-widest font-semibold ${isDarkMode ? 'text-brand-cream/50' : 'text-brand-blackishred/50'}`}>{t.responseSpeed}</span>
            <p className={`text-xs mt-3 ${isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'}`}>{t.responseDesc}</p>
          </div>
        </div>

        {/* Double-Split feedback layout: Reviews list on left, Submitter on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Testimonials Column */}
          <div className={`lg:col-span-7 space-y-6 ${isUrdu ? 'text-right' : 'text-left'}`}>
            <h3 className={`font-display text-xl font-bold uppercase tracking-wider mb-6 flex items-center gap-2 ${
              isUrdu ? 'flex-row-reverse text-right' : 'flex-row'
            } ${
              isDarkMode ? 'text-brand-cream' : 'text-brand-blackishred'
            }`}>
              <Quote className="h-5 w-5 text-brand-darkred" /> {t.verifiedVoice}
            </h3>

            <div className={`space-y-6 max-h-[600px] overflow-y-auto pr-2`}>
              {reviews.map((r) => (
                <div 
                  key={r.id}
                  className={`p-6 rounded-xl border transition-all duration-300 relative group ${
                    isDarkMode ? 'bg-brand-blackishred/40 border-brand-darkred/15 hover:border-brand-darkred/40' : 'bg-white border-brand-cream-darker hover:border-brand-darkred/30'
                  }`}
                >
                  <div className={`flex justify-between items-start mb-4 ${isUrdu ? 'flex-row-reverse text-right' : 'flex-row text-left'}`}>
                    <div>
                      <h4 className={`text-sm sm:text-base font-bold ${isDarkMode ? 'text-brand-cream' : 'text-brand-blackishred'}`}>
                        {isUrdu 
                          ? r.name
                            .replace("Abrar Ul Haq", "ابرار الحق")
                            .replace("Sajid Minhas", "ساجد منہاس")
                            .replace("M. Bilal Sadiq", "محمد بلال صادق")
                          : r.name
                        }
                      </h4>
                      <span className={`block text-[10px] sm:text-xs font-mono ${isDarkMode ? 'text-brand-cream/40' : 'text-brand-blackishred/40'}`}>
                        {isUrdu ? r.date.replace(/(\d+)-(\d+)-(\d+)/, '$3-$2-$1') : r.date}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-yellow-500">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </div>

                  <p className={`text-xs sm:text-sm italic leading-relaxed ${isDarkMode ? 'text-brand-cream/75' : 'text-brand-blackishred/80'}`}>
                    "{isUrdu
                      ? r.comment
                          .replace("Selling my Civic was surprisingly painless with Dilshad. Raza handles everything from listing to serious inquiries.", "دلشاد موٹرز کے ساتھ ہونڈا سیوک بیچنا حیرت انگیز طور پر آسان تھا۔ رضا صاحب نے لسٹنگ سے لے کر تمام سنجیدہ خریداروں کے معاملات خود سنبھالے۔")
                          .replace("They found a clean Hybrid wagon for my family. Transparent paper checklist and biometric support at CCA Khayaban-e-Amin.", "انہوں نے میری فیملی کے لیے ایک صاف ستھری ہائبرڈ گاڑی تلاش کی۔ خیابانِ امین کے دفتر میں مکمل شفاف دستاویزات اور بائیو میٹرک کی سہولت فراہم کی گئی۔")
                          .replace("Bought a clean Mehran. Abrar was straightforward on specs, file taxes, and price. Extremely satisfied.", "شاندار تجربہ رہا، مہران گاڑی خریدی۔ ابرار صاحب نے گاڑی کی حالت، ٹیکس فائل اور قیمت کے بارے میں بالکل سچ بات بتائی۔ انتہائی مطمئن ہوں۔")
                      : r.comment
                    }"
                  </p>

                  {r.verified && (
                    <div className={`mt-4 flex items-center gap-1.5 text-[10px] font-mono tracking-wider text-emerald-500 ${isUrdu ? 'flex-row-reverse text-right' : ''}`}>
                      <ShieldCheck className="h-4 w-4 shrink-0" /> {t.verifiedClientBadge}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Submit Review Sheet */}
          <div className="lg:col-span-5">
            <div className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${isUrdu ? 'text-right' : 'text-left'} ${
              isDarkMode 
                ? 'bg-brand-blackishred/80 border-brand-darkred/30 focus-within:border-brand-brightred shadow-[0_10px_40px_rgba(0,0,0,0.6)]' 
                : 'bg-brand-cream-soft border-brand-cream-darker focus-within:border-brand-darkred shadow-md'
            }`}>
              <h3 className={`font-display text-lg sm:text-xl font-bold uppercase tracking-wide mb-1 flex items-center gap-2 ${
                isUrdu ? 'flex-row-reverse text-right' : 'flex-row'
              } ${
                isDarkMode ? 'text-brand-cream' : 'text-brand-blackishred'
              }`}>
                <UserCheck className="h-5 w-5 text-brand-darkred inline" /> {t.submitReviewTitle}
              </h3>
              <p className={`text-xs mb-6 ${isDarkMode ? 'text-brand-cream/50' : 'text-brand-blackishred/50'}`}>
                {t.submitReviewDesc}
              </p>

              {success && (
                <div className={`mb-6 p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2 ${isUrdu ? 'flex-row-reverse' : ''}`}>
                  <Sparkles className="h-4 w-4 shrink-0" /> {t.submitReviewSuccess}
                </div>
              )}

              <form onSubmit={handleSubmitReview} className="space-y-4">
                {/* Name */}
                <div>
                  <label className={`block text-xs font-mono uppercase tracking-widest mb-1.5 font-semibold ${
                    isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'
                  }`}>
                    {t.fullNameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={t.fullNamePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-lg text-sm transition-all focus:outline-none border ${
                      isUrdu ? 'text-right' : 'text-left'
                    } ${
                      isDarkMode 
                        ? 'bg-brand-blackishred/60 border-brand-darkred/20 text-brand-cream focus:border-brand-brightred' 
                        : 'bg-white border-brand-cream-darker text-brand-blackishred focus:border-brand-darkred'
                    }`}
                  />
                </div>

                {/* Rating selection */}
                <div>
                  <label className={`block text-xs font-mono uppercase tracking-widest mb-1.5 font-semibold ${
                    isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'
                  }`}>
                    {t.starRatingLabel}
                  </label>
                  <div className={`flex items-center gap-2 ${isUrdu ? 'flex-row-reverse' : ''}`}>
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setRating(num)}
                        className="transition-transform hover:scale-125 cursor-pointer"
                      >
                        <Star 
                          className={`h-7 w-7 ${
                            rating >= num 
                              ? 'text-yellow-500 fill-yellow-500' 
                              : isDarkMode 
                                ? 'text-brand-cream/20' 
                                : 'text-brand-blackishred/20'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Comment */}
                <div>
                  <label className={`block text-xs font-mono uppercase tracking-widest mb-1.5 font-semibold ${
                    isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'
                  }`}>
                    {t.reviewDetailsLabel}
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder={t.reviewDetailsPlaceholder}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-lg text-sm transition-all focus:outline-none border ${
                      isUrdu ? 'text-right' : 'text-left'
                    } ${
                      isDarkMode 
                        ? 'bg-brand-blackishred/60 border-brand-darkred/20 text-brand-cream focus:border-brand-brightred' 
                        : 'bg-white border-brand-cream-darker text-brand-blackishred focus:border-brand-darkred'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-brand-darkred text-brand-cream font-display font-bold uppercase tracking-wider text-xs hover:bg-brand-brightred transition-all cursor-pointer shadow-[0_4px_15px_rgba(139,0,0,0.2)]"
                >
                  {t.publishReviewButton}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
