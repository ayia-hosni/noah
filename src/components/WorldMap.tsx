import { useState } from 'react';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

// Import realm images
import realmHuman from '@/assets/realm-human.png';
import realmElven from '@/assets/realm-elven.png';
import realmDemon from '@/assets/realm-demon.png';

interface WorldMapProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRealm: (realm: 'human' | 'elven' | 'demon') => void;
  currentRealm?: string;
}

const WorldMap = ({ isOpen, onClose, onSelectRealm, currentRealm }: WorldMapProps) => {
  const [hoveredRealm, setHoveredRealm] = useState<string | null>(null);

  const realms = [
    { 
      id: 'human', 
      name: 'عالم البشر', 
      image: realmHuman,
      position: { x: 20, y: 50 },
      color: 'human-smoke',
      description: 'أرض الصراعات والطموح'
    },
    { 
      id: 'elven', 
      name: 'عالم الجان', 
      image: realmElven,
      position: { x: 50, y: 30 },
      color: 'elven-glow',
      description: 'أرض الأرواح والذكريات'
    },
    { 
      id: 'demon', 
      name: 'أورفالم', 
      image: realmDemon,
      position: { x: 80, y: 50 },
      color: 'demon-fire',
      description: 'أرض الفوضى والنار'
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
          خريطة العوالم
        </h2>
        <p className="text-muted-foreground text-sm">اختر وجهتك</p>
      </div>

      {/* Map Container */}
      <div 
        className="relative w-full max-w-4xl h-[70vh] mx-4"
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
          {/* Human to Elven */}
          <line 
            x1="20%" y1="50%" x2="50%" y2="30%" 
            stroke="url(#lineGradient)" 
            strokeWidth="2"
            strokeDasharray="8 4"
          />
          {/* Elven to Demon */}
          <line 
            x1="50%" y1="30%" x2="80%" y2="50%" 
            stroke="url(#lineGradient)" 
            strokeWidth="2"
            strokeDasharray="8 4"
          />
          {/* Human to Demon (through center) */}
          <path 
            d="M 20% 50% Q 50% 70% 80% 50%" 
            fill="none"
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
            onClick={() => onSelectRealm(realm.id as 'human' | 'elven' | 'demon')}
            onMouseEnter={() => setHoveredRealm(realm.id)}
            onMouseLeave={() => setHoveredRealm(null)}
          >
            {/* Marker Image */}
            <div className={cn(
              'w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden',
              'border-4 transition-all duration-300',
              realm.id === 'demon' && 'border-demon-fire/70 hover:border-demon-fire shadow-demon',
              realm.id === 'elven' && 'border-elven-glow/70 hover:border-elven-glow shadow-elven',
              realm.id === 'human' && 'border-human-ash/70 hover:border-human-ash shadow-human',
              'group-hover:scale-110',
              currentRealm === realm.id && 'ring-4 ring-ancient-gold'
            )}>
              <img 
                src={realm.image} 
                alt={realm.name}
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
                realm.id === 'demon' && 'text-demon-fire',
                realm.id === 'elven' && 'text-elven-glow',
                realm.id === 'human' && 'text-human-ash',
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
              realm.id === 'demon' && 'bg-demon-fire',
              realm.id === 'elven' && 'bg-elven-glow',
              realm.id === 'human' && 'bg-human-smoke',
            )} />
          </button>
        ))}

        {/* Center - The Nexus */}
        <div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary/50 to-primary/50 border-2 border-ancient-gold/50 flex items-center justify-center animate-glow-pulse">
            <span className="text-2xl">⚔️</span>
          </div>
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-ancient-gold whitespace-nowrap">
            نقطة التقاء العوالم
          </span>
        </div>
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
