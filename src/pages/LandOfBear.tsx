import { useState, useEffect, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import LoadingSpinner from '@/components/LoadingSpinner';

// Lazy load heavy components to prevent initial freeze
const Realm3DScene = lazy(() => import('@/components/Realm3DScene'));
const WorldMap = lazy(() => import('@/components/WorldMap'));
const AboutBook = lazy(() => import('@/components/AboutBook'));
const AboutAuthor = lazy(() => import('@/components/AboutAuthor'));
const CharacterModal = lazy(() => import('@/components/CharacterModal'));

// Import Bear Realm Image
import realmBearBg from '@/assets/realm-bear.jpg';

type GameState = 'exploring' | 'fate' | 'author';

const LandOfBear = () => {
    const navigate = useNavigate();
    const [gameState, setGameState] = useState<GameState>('exploring');
    const [isMapOpen, setIsMapOpen] = useState(false);
    const [isCharacterModalOpen, setIsCharacterModalOpen] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(false);

    // Hardcoded data for Bear Realm
    const bearRealmData = {
        title: 'أرض توبال',
        description: 'أرض الجنود والسلاح والثروة البشرية الضخمة.',
        backgroundImage: realmBearBg,
    };

    const handlePortalEnter = (realm: string) => {
        if (realm === 'bear') return; // Already here

        // Navigate to other realms paths
        setIsTransitioning(true);
        setTimeout(() => {
            navigate(`/${realm}`);
        }, 800);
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
        <main className="relative overflow-hidden min-h-screen">
            {/* Exploring Realm */}
            {gameState === 'exploring' && (
                <div className={cn(
                    'transition-opacity duration-500',
                    isTransitioning && 'opacity-0'
                )}>
                    <Suspense fallback={<LoadingSpinner />}>
                        <Realm3DScene
                            realm="bear"
                            backgroundImage={bearRealmData.backgroundImage}
                            title={bearRealmData.title}
                            description={bearRealmData.description}
                            onOpenMap={() => setIsMapOpen(true)}
                            onPortalEnter={handlePortalEnter}
                            isActive={!isMapOpen && !isTransitioning}
                        />
                    </Suspense>

                    {/* Unified Responsive Top Bar */}
                    <div className="fixed top-0 left-0 right-0 p-2 md:p-4 z-40 flex flex-nowrap md:justify-between items-start pointer-events-none gap-2 overflow-x-auto no-scrollbar">
                        {/* Dynamic Button Class - Using Gold/Black theme similar to Kush */}
                        {(() => {
                            const buttonClass = cn(
                                'flex-1 md:flex-none px-3 py-2 md:px-4 md:py-2 rounded-lg',
                                'transition-all duration-300',
                                'flex items-center justify-center gap-1.5 min-w-[max-content]',
                                'bg-white/90 border border-cyan-200 text-cyan-900 shadow-[0_0_10px_rgba(173,216,230,0.4)] hover:bg-cyan-50 hover:text-cyan-700 hover:shadow-[0_0_15px_rgba(34,211,238,0.6)]' // Ice/Frost Theme
                            );

                            return (
                                <>
                                    {/* Left Group: Story & Author */}
                                    <div className="contents md:flex md:gap-2 pointer-events-auto shrink-0">
                                        <button onClick={handleOpenFate} className={buttonClass}>
                                            <span className="text-xs md:text-sm font-arabic whitespace-nowrap">📖 عن الكتاب</span>
                                        </button>
                                        <button onClick={handleOpenAuthor} className={buttonClass}>
                                            <span className="text-xs md:text-sm font-arabic whitespace-nowrap">✍️ عن الكاتب</span>
                                        </button>
                                    </div>

                                    {/* Right Group: Tools */}
                                    <div className="contents md:flex md:gap-2 pointer-events-auto shrink-0">
                                        <button onClick={() => setIsCharacterModalOpen(true)} className={buttonClass}>
                                            <span className="text-xs md:text-sm font-arabic whitespace-nowrap">📰 اخبار الأمم الأربعة</span>
                                        </button>
                                        <button onClick={() => setIsMapOpen(true)} className={buttonClass}>
                                            <span className="text-xs md:text-sm font-arabic whitespace-nowrap">🗺️ الخريطة</span>
                                        </button>
                                    </div>
                                </>
                            );
                        })()}
                    </div>
                </div>
            )}

            {/* Fate Question */}
            {gameState === 'fate' && (
                <div className={cn(
                    'transition-opacity duration-500',
                    isTransitioning && 'opacity-0'
                )}>
                    <Suspense fallback={<LoadingSpinner />}>
                        <AboutBook onBackToRealms={handleBackToExploring} />
                    </Suspense>
                </div>
            )}

            {/* About Author Page */}
            {gameState === 'author' && (
                <div className={cn(
                    'transition-opacity duration-500',
                    isTransitioning && 'opacity-0'
                )}>
                    <Suspense fallback={<LoadingSpinner />}>
                        <AboutAuthor onBackToRealms={handleBackToExploring} />
                    </Suspense>
                </div>
            )}

            {/* World Map Overlay */}
            <Suspense fallback={null}>
                <WorldMap
                    isOpen={isMapOpen}
                    onClose={() => setIsMapOpen(false)}
                    onSelectRealm={(realm) => handlePortalEnter(realm)}
                    currentRealm="bear"
                />
            </Suspense>

            {/* Character Modal */}
            <Suspense fallback={null}>
                <CharacterModal
                    isOpen={isCharacterModalOpen}
                    onClose={() => setIsCharacterModalOpen(false)}
                />
            </Suspense>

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

export default LandOfBear;
