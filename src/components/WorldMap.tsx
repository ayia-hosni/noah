import { useState } from 'react';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

// Import realm images
import realmHuman from '@/assets/realm-human.webp';
import realmElven from '@/assets/realm-elven.png';
import realmDemon from '@/assets/realm-demon.png';
import realmBear from '@/assets/realm-bear.jpg';

interface WorldMapProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRealm: (realm: 'human' | 'elven' | 'demon' | 'bear') => void;
  currentRealm?: string;
}

const WorldMap = ({ isOpen, onClose, onSelectRealm, currentRealm }: WorldMapProps) => {
  const [hoveredRealm, setHoveredRealm] = useState<string | null>(null);

  const realms = [
    {
      id: 'human',
      name: 'أرض كوش',
      image: realmHuman,
      position: { x: 20, y: 50 },
      color: 'kush-gold',
      description: 'أغنى الأمم الأربعة',
      styles: {
        border: 'border-[#FFD700]', // Gold
        text: 'text-[#FFD700]',
        shadow: 'shadow-[0_0_15px_rgba(255,215,0,0.6)]',
        hoverBorder: 'hover:border-[#FFD700]',
        glow: 'bg-[#FFD700]'
      }
    },
    {
      id: 'elven',
      name: 'أرض أرك',
      image: realmElven,
      position: { x: 40, y: 50 },
      color: 'ark-white',
      description: 'قلب العالم الجديد النابض',
      styles: {
        border: 'border-white', // White
        text: 'text-white',
        shadow: 'shadow-[0_0_15px_rgba(255,255,255,0.6)]',
        hoverBorder: 'hover:border-white',
        glow: 'bg-white'
      }
    },
    {
      id: 'demon',
      name: 'أرض كال',
      image: realmDemon,
      position: { x: 60, y: 50 },
      color: 'kal-sand',
      description: 'أرض الجفاف والموارد الشحيحة',
      styles: {
        border: 'border-[#E6D08A]', // Ramli (Sandy) - Adjusted to be visible
        text: 'text-[#E6D08A]',
        shadow: 'shadow-[0_0_15px_rgba(230,208,138,0.6)]',
        hoverBorder: 'hover:border-[#E6D08A]',
        glow: 'bg-[#E6D08A]'
      }
    },
    {
      id: 'bear',
      name: 'أرض توبال',
      image: realmBear,
      position: { x: 80, y: 50 },
      color: 'tubal-blue',
      description: 'أرض الجنود والسلاح',
      styles: {
        border: 'border-[#376aa3]', // Dark Blue
        text: 'text-[#376aa3]',
        shadow: 'shadow-[0_0_15px_rgba(0,0,139,0.6)]',
        hoverBorder: 'hover:border-[#376aa3]',
        glow: 'bg-[#376aa3]'
      }
    },
  ];

  if (!isOpen) return null;

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center',
        'bg-black/90 backdrop-blur-md',
        'animate-fade-in'
      )}
      onClick={onClose}
    >
      {/* Close Button */}
      <button
        className="absolute top-4 right-4 p-2 text-foreground/70 hover:text-foreground transition-colors z-50"
        onClick={onClose}
      >
        <X size={32} />
      </button>

      {/* Map Title */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 text-center">
        <h2 className="title-fantasy text-3xl md:text-4xl text-foreground mb-2">
          ممالك العالم ما بعد الكارثة
        </h2>
        <p className="text-muted-foreground text-sm">اختر وجهتك</p>
      </div>

      {/* Map Container */}
      <div
        className="relative w-full max-w-6xl h-[60vh] mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Map Background - Parchment Style */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-950/30 via-stone-900/50 to-amber-950/30 rounded-2xl border border-ancient-gold/30" />

        {/* Decorative Border */}
        <div className="absolute inset-2 border border-ancient-gold/20 rounded-xl" />

        {/* Connection Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(45 80% 55% / 0.3)" />
              <stop offset="50%" stopColor="hsl(45 80% 55% / 0.6)" />
              <stop offset="100%" stopColor="hsl(45 80% 55% / 0.3)" />
            </linearGradient>
          </defs>
          {/* Single Straight Line Connecting All */}
          <line
            x1="20%" y1="50%" x2="80%" y2="50%"
            stroke="url(#lineGradient)"
            strokeWidth="2"
            strokeDasharray="8 4"
          />
        </svg>

        {/* Realm Markers */}
        {realms.map((realm) => (
          <button
            key={realm.id}
            className={cn(
              'absolute transform -translate-x-1/2 -translate-y-1/2',
              'transition-all duration-300 cursor-pointer group',
              currentRealm === realm.id && 'scale-125'
            )}
            style={{ left: `${realm.position.x}%`, top: `${realm.position.y}%` }}
            onClick={() => onSelectRealm(realm.id as 'human' | 'elven' | 'demon' | 'bear')}
            onMouseEnter={() => setHoveredRealm(realm.id)}
            onMouseLeave={() => setHoveredRealm(null)}
          >
            {/* Marker Image */}
            <div className={cn(
              'w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden',
              'border-4 transition-all duration-300',
              realm.styles.border,
              realm.styles.hoverBorder,
              realm.styles.shadow,
              'group-hover:scale-110',
              currentRealm === realm.id && 'ring-4 ring-ancient-gold'
            )}>
              <img
                src={realm.image}
                alt={realm.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Realm Name */}
            <div className={cn(
              'absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap',
              'text-center transition-all duration-300'
            )}>
              <span className={cn(
                'text-sm md:text-base font-bold block',
                realm.styles.text
              )}>
                {realm.name}
              </span>
              {hoveredRealm === realm.id && (
                <span className="text-xs text-muted-foreground animate-fade-in">
                  {realm.description}
                </span>
              )}
            </div>

            {/* Current Location Indicator */}
            {currentRealm === realm.id && (
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-ancient-gold rounded-full flex items-center justify-center animate-bounce">
                <span className="text-xs">📍</span>
              </div>
            )}

            {/* Pulse Effect */}
            <div className={cn(
              'absolute inset-0 rounded-full animate-ping opacity-30',
              realm.styles.glow
            )} />
          </button>
        ))}
      </div>

      {/* Instructions */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
        <p className="text-muted-foreground text-sm">
          انقر على العالم للانتقال إليه • اضغط <kbd className="px-2 py-1 bg-secondary/30 rounded mx-1">ESC</kbd> للإغلاق
        </p>
      </div>
    </div>
  );
};

export default WorldMap;
