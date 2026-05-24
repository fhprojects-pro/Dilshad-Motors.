import { Eye, UserCheck, Handshake, ShieldCheck, ClipboardCheck, Compass } from 'lucide-react';
import { translations } from '../translations';

interface ServicesProps {
  isDarkMode: boolean;
  isUrdu: boolean;
}

export default function Services({ isDarkMode, isUrdu }: ServicesProps) {
  const t = translations[isUrdu ? 'ur' : 'en'];

  const serviceItems = [
    {
      title: t.listCar,
      desc: t.listCarDesc,
      icon: Eye,
      tag: t.listCarTag
    },
    {
      title: t.seriousBuyersTab,
      desc: t.seriousBuyersTabDesc,
      icon: UserCheck,
      tag: t.seriousBuyersTabTag
    },
    {
      title: t.negociationDoc,
      desc: t.negociationDocDesc,
      icon: Handshake,
      tag: t.negociationDocTag
    },
    {
      title: t.premiumSelection,
      desc: t.premiumSelectionDesc,
      icon: Compass,
      tag: t.premiumSelectionTag
    },
    {
      title: t.qualityAssuredTab,
      desc: t.qualityAssuredTabDesc,
      icon: ClipboardCheck,
      tag: t.qualityAssuredTabTag
    },
    {
      title: t.peaceOfMind,
      desc: t.peaceOfMindDesc,
      icon: ShieldCheck,
      tag: t.peaceOfMindTag
    }
  ];

  return (
    <section 
      id="services" 
      className={`py-24 transition-colors duration-500 relative overflow-hidden ${
        isDarkMode ? 'bg-brand-blackishred' : 'bg-brand-cream'
      }`}
    >
      {/* Decorative subtle ambient lights */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-brand-darkred/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 rounded-full bg-brand-brightred/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-darkred/30 text-[11px] font-mono tracking-widest uppercase text-brand-darkred mb-4">
            {t.frameworkBadge}
          </div>
          <h2 className={`font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight transition-colors duration-300 ${
            isDarkMode ? 'text-brand-cream' : 'text-brand-blackishred'
          }`}>
            {t.whyLahorePrefers} <span className="text-brand-darkred text-glow-red">Dilshad Motors</span>
          </h2>
          <div className="w-16 h-1.5 bg-brand-darkred mx-auto mt-4 mb-4 rounded-full" />
          <p className={`text-sm sm:text-base leading-relaxed ${
            isDarkMode ? 'text-brand-cream/70' : 'text-brand-blackishred/70'
          }`}>
            {t.frameworkDesc}
          </p>
        </div>

        {/* Services Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div 
                key={index}
                className={`group p-8 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                  isDarkMode 
                    ? 'bg-brand-blackishred/80 border-brand-darkred/20 hover:border-brand-darkred/80 hover:bg-brand-blackishred shadow-[0_4px_30px_rgba(0,0,0,0.5)] shadow-brand-darkred/5' 
                    : 'bg-brand-cream-soft border-brand-cream-darker hover:border-brand-darkred hover:bg-white shadow-[0_4px_30px_rgba(139,0,0,0.02)]'
                }`}
              >
                {/* Decorative background glow on hover */}
                <div className="absolute -right-12 -bottom-12 w-32 h-32 rounded-full bg-brand-darkred/5 group-hover:bg-brand-darkred/10 transition-colors duration-300" />

                {/* Tag */}
                <span className={`block text-[9px] font-mono tracking-widest uppercase mb-4 font-semibold ${
                  isDarkMode ? 'text-brand-cream/40' : 'text-brand-blackishred/50'
                }`}>
                  {item.tag}
                </span>

                {/* Glowing Premium Icon wrapper */}
                <div className={`p-4 rounded-xl w-fit mb-6 transition-all duration-300 ${
                  isDarkMode 
                    ? 'bg-brand-blackishred border border-brand-darkred/40 text-brand-cream group-hover:text-brand-brightred group-hover:border-brand-brightred shadow-[0_0_15px_rgba(139,0,0,0.2)]' 
                    : 'bg-brand-cream-darker/30 border border-brand-darkred/10 text-brand-darkred group-hover:bg-brand-darkred group-hover:text-brand-cream'
                }`}>
                  <IconComponent className="h-6 w-6" />
                </div>

                {/* Service Title */}
                <h3 className={`font-display text-lg sm:text-xl font-bold tracking-wide mb-3 uppercase transition-colors duration-300 ${
                  isDarkMode ? 'text-brand-cream group-hover:text-brand-brightred' : 'text-brand-blackishred group-hover:text-brand-darkred'
                }`}>
                  {item.title}
                </h3>

                {/* Service Description */}
                <p className={`text-sm leading-relaxed transition-colors duration-300 ${
                  isDarkMode ? 'text-brand-cream/60 group-hover:text-brand-cream/80' : 'text-brand-blackishred/70 group-hover:text-brand-blackishred/90'
                }`}>
                  {item.desc}
                </p>

                {/* Aesthetic bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-transparent group-hover:bg-brand-darkred/80 transition-all duration-300" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
