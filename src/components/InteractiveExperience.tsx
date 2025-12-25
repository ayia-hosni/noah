import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Realm3DScene from './Realm3DScene';
import WorldMap from './WorldMap';
import LandingSection from './LandingSection';
import AboutBook from './AboutBook';
import AboutAuthor from './AboutAuthor';
import CharacterModal from './CharacterModal';

// Import realm images
import realmHuman from '@/assets/realm-human.png';
import realmElven from '@/assets/realm-elven.png';
import realmDemon from '@/assets/realm-demon.png';

type GameState = 'landing' | 'exploring' | 'fate' | 'author';
type RealmType = 'human' | 'elven' | 'demon';

const InteractiveExperience = () => {
  const [gameState, setGameState] = useState<GameState>('landing');
  const [currentRealm, setCurrentRealm] = useState<RealmType>('human');
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isCharacterModalOpen, setIsCharacterModalOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const realmsData = {
    human: {
      title: 'عالم البشر',
      description: `عالم عقلاني تحكمه التكنولوجيا والمنظمات السرّية التي تراقب الخوارق.
لا يعرف أغلب البشر بوجود الجان، لكن الصراع الخفي يقترب من الانفجار.`,
      backgroundImage: realmHuman,
    },
    elven: {
      title: 'عالم الجان',
      description: `عالم كان ممزقًا بصراعات القبائل حتى وُحِّد بالقوة تحت حكم فاليمور.
يحكمه الآن نظام صارم يوازن بين السحر والقوة، بينما التوتر القديم ما زال مشتعل خلف الظلال`,
      backgroundImage: realmElven,
    },
    demon: {
      title: 'عالم أورفالم',
      description: `أرض محرّمة على الجان وجحيم مفتوح للبشر، لا يجرؤ أحد على دخولها إلا من استعد لمواجهة شياطينها.
عالم متصدّع تتجمع فيه اللعنات القديمة، ولا ينجو من يعبره إلا من يحمل قوة تتجاوز حدود عالَمه.`,
      backgroundImage: realmDemon,
    },
  };

  const handleEnterWorld = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setGameState('exploring');
      setIsTransitioning(false);
    }, 800);
  };

  const handleSelectRealm = (realm: RealmType) => {
    if (realm === currentRealm) {
      setIsMapOpen(false);
      return;
    }

    setIsTransitioning(true);
    setIsMapOpen(false);

    setTimeout(() => {
      setCurrentRealm(realm);
      setIsTransitioning(false);
    }, 800);
  };

  const handlePortalEnter = (realm: string) => {
    handleSelectRealm(realm as RealmType);
  };

  const handleOpenFate = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setGameState('fate');
      setIsTransitioning(false);
    }, 800);
  };

  const handleOpenAuthor = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setGameState('author');
      setIsTransitioning(false);
    }, 800);
  };

  const handleBackToExploring = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setGameState('exploring');
      setIsTransitioning(false);
    }, 800);
  };

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMapOpen(false);
      }
      if (e.key === 'm' || e.key === 'M') {
        if (gameState === 'exploring') {
          setIsMapOpen(prev => !prev);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  return (
    <main className="relative overflow-hidden">
      {/* Landing */}
      {gameState === 'landing' && (
        <div className={cn(
          'transition-opacity duration-500',
          isTransitioning && 'opacity-0'
        )}>
          <LandingSection onEnter={handleOpenFate} />
        </div>
      )}

      {/* Exploring Realms */}
      {gameState === 'exploring' && (
        <div className={cn(
          'transition-opacity duration-500',
          isTransitioning && 'opacity-0'
        )}>
          <Realm3DScene
            realm={currentRealm}
            backgroundImage={realmsData[currentRealm].backgroundImage}
            title={realmsData[currentRealm].title}
            description={realmsData[currentRealm].description}
            onOpenMap={() => setIsMapOpen(true)}
            onPortalEnter={handlePortalEnter}
            isActive={!isMapOpen && !isTransitioning}
          />

          {/* Unified Responsive Top Bar */}
          <div className="fixed top-0 left-0 right-0 p-2 md:p-4 z-40 flex flex-nowrap md:justify-between items-start pointer-events-none gap-2 overflow-x-auto no-scrollbar">

            {/* Left Group: Story & Author */}
            <div className="contents md:flex md:gap-2 pointer-events-auto shrink-0">
              {/* Other Fate Button */}
              <button
                onClick={handleOpenFate}
                className={cn(
                  'flex-1 md:flex-none px-3 py-2 md:px-4 md:py-2 rounded-lg',
                  'bg-secondary/30 border border-ancient-gold/50',
                  'text-ancient-gold hover:text-foreground',
                  'hover:bg-secondary/50 transition-all duration-300',
                  'hover:shadow-glow-purple',
                  'flex items-center justify-center gap-1.5 min-w-[max-content]'
                )}
              >
                <span className="text-xs md:text-sm font-arabic whitespace-nowrap">📖 عن الكتاب</span>
              </button>

              {/* About Author Button */}
              <button
                onClick={handleOpenAuthor}
                className={cn(
                  'flex-1 md:flex-none px-3 py-2 md:px-4 md:py-2 rounded-lg',
                  'bg-secondary/30 border border-purple-500/50',
                  'text-purple-400 hover:text-foreground',
                  'hover:bg-secondary/50 transition-all duration-300',
                  'hover:shadow-[0_0_15px_rgba(168,85,247,0.5)]',
                  'flex items-center justify-center gap-1.5 min-w-[max-content]'
                )}
              >
                <span className="text-xs md:text-sm font-arabic whitespace-nowrap">✍️ عن الكاتب</span>
              </button>
            </div>

            {/* Right Group: Tools */}
            <div className="contents md:flex md:gap-2 pointer-events-auto shrink-0">
              {/* Characters Button */}
              <button
                onClick={() => setIsCharacterModalOpen(true)}
                className={cn(
                  'flex-1 md:flex-none px-3 py-2 md:px-4 md:py-2 rounded-lg',
                  'bg-secondary/30 border border-crimson-500/50',
                  'text-crimson-400 hover:text-foreground',
                  'hover:bg-secondary/50 transition-all duration-300',
                  'hover:shadow-glow-crimson',
                  'flex items-center justify-center gap-1.5 min-w-[max-content]'
                )}
              >
                <span className="text-xs md:text-sm font-arabic whitespace-nowrap">⚔️ الشخصيات</span>
              </button>

              {/* Map Button */}
              <button
                onClick={() => setIsMapOpen(true)}
                className={cn(
                  'flex-1 md:flex-none px-3 py-2 md:px-4 md:py-2 rounded-lg',
                  'bg-secondary/30 border border-emerald-500/50',
                  'text-emerald-400 hover:text-foreground',
                  'hover:bg-secondary/50 transition-all duration-300',
                  'hover:shadow-glow-emerald',
                  'flex items-center justify-center gap-1.5 min-w-[max-content]'
                )}
              >
                <span className="text-xs md:text-sm font-arabic whitespace-nowrap">🗺️ الخريطة</span>
              </button>
            </div>
          </div>

        </div>
      )}

      {/* Fate Question */}
      {gameState === 'fate' && (
        <div className={cn(
          'transition-opacity duration-500',
          isTransitioning && 'opacity-0'
        )}>
          <AboutBook onBackToRealms={handleBackToExploring} />
        </div>
      )}

      {/* About Author Page */}
      {gameState === 'author' && (
        <div className={cn(
          'transition-opacity duration-500',
          isTransitioning && 'opacity-0'
        )}>
          <AboutAuthor onBackToRealms={handleBackToExploring} />
        </div>
      )}

      {/* World Map Overlay */}
      <WorldMap
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
        onSelectRealm={handleSelectRealm}
        currentRealm={currentRealm}
      />

      {/* Character Modal */}
      <CharacterModal
        isOpen={isCharacterModalOpen}
        onClose={() => setIsCharacterModalOpen(false)}
      />

      {/* Transition Overlay */}
      {isTransitioning && (
        <div
          className="fixed inset-0 z-[100] bg-black animate-fade-in flex items-center justify-center"
          style={{
            willChange: 'opacity',
            transform: 'translateZ(0)',
            backfaceVisibility: 'hidden',
          }}
        >
          <div className="text-4xl animate-glow-pulse">⚔️</div>
        </div>
      )}
    </main>
  );
};

export default InteractiveExperience;
