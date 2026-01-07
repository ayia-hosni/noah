import { useState, useEffect, lazy, Suspense } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import LoadingSpinner from './LoadingSpinner';

// All heavy components lazy loaded - nothing eagerly imported
const LandingSection = lazy(() => import('./LandingSection'));
const Realm3DScene = lazy(() => import('./Realm3DScene'));
const WorldMap = lazy(() => import('./WorldMap'));
const AboutBook = lazy(() => import('./AboutBook'));
const AboutAuthor = lazy(() => import('./AboutAuthor'));
const CharacterModal = lazy(() => import('./CharacterModal'));

type GameState = 'landing' | 'exploring' | 'fate' | 'author';
type RealmType = 'human' | 'elven' | 'demon';

const InteractiveExperience = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Determine initial realm from path
    const getRealmFromPath = () => {
        const path = location.pathname.substring(1); // Remove leading slash
        if (['human', 'elven', 'demon'].includes(path)) {
            return path as RealmType;
        }
        return 'human';
    };

    // Determine initial game state from path
    const getGameStateFromPath = () => {
        const path = location.pathname.substring(1);
        if (['human', 'elven', 'demon'].includes(path)) {
            return 'exploring';
        }
        return 'landing';
    };

    const [gameState, setGameState] = useState<GameState>(getGameStateFromPath());
    const [currentRealm, setCurrentRealm] = useState<RealmType>(getRealmFromPath());
    const [isMapOpen, setIsMapOpen] = useState(false);
    const [isCharacterModalOpen, setIsCharacterModalOpen] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(false);

    // Dynamic realm image loading - prevents heavy images from initial bundle
    const [realmImages, setRealmImages] = useState<Record<RealmType, string>>({
        human: '',
        elven: '',
        demon: ''
    });

    // Load realm images dynamically after mount
    useEffect(() => {
        Promise.all([
            import('@/assets/realm-human.webp'),
            import('@/assets/realm-elven.png'),
            import('@/assets/realm-demon.png')
        ]).then(([human, elven, demon]) => {
            setRealmImages({
                human: human.default,
                elven: elven.default,
                demon: demon.default
            });
        });
    }, []);

    // Sync state with URL changes (back/forward navigation)
    useEffect(() => {
        const path = location.pathname.substring(1);
        if (['human', 'elven', 'demon'].includes(path)) {
            if (gameState === 'landing') setGameState('exploring');
            setCurrentRealm(path as RealmType);
        }
    }, [location.pathname]);

    const realmsData = {
        human: {
            title: 'عالم البشر',
            description: `عالم عقلاني تحكمه التكنولوجيا والمنظمات السرّية التي تراقب الخوارق.
لا يعرف أغلب البشر بوجود الجان، لكن الصراع الخفي يقترب من الانفجار.`,
            backgroundImage: realmImages.human,
        },
        elven: {
            title: 'عالم الجان',
            description: `عالم كان ممزقًا بصراعات القبائل حتى وُحِّد بالقوة تحت حكم فاليمور.
يحكمه الآن نظام صارم يوازن بين السحر والقوة، بينما التوتر القديم ما زال مشتعل خلف الظلال`,
            backgroundImage: realmImages.elven,
        },
        demon: {
            title: 'عالم أورفالم',
            description: `أرض محرّمة على الجان وجحيم مفتوح للبشر، لا يجرؤ أحد على دخولها إلا من استعد لمواجهة شياطينها.
عالم متصدّع تتجمع فيه اللعنات القديمة، ولا ينجو من يعبره إلا من يحمل قوة تتجاوز حدود عالَمه.`,
            backgroundImage: realmImages.demon,
        },
    };

    const handleEnterWorld = () => {
        setIsTransitioning(true);
        setTimeout(() => {
            setGameState('exploring');
            setIsTransitioning(false);
        }, 800);
    };

    const handleSelectRealm = (realm: string) => {
        if (realm === currentRealm) {
            setIsMapOpen(false);
            return;
        }

        setIsTransitioning(true);
        setIsMapOpen(false);

        setTimeout(() => {
            navigate(`/${realm}`);
            setIsTransitioning(false);
        }, 800);
    };

    const handlePortalEnter = (realm: string) => {
        if (realm === 'bear') {
            setIsTransitioning(true);
            setTimeout(() => {
                navigate('/bear');
            }, 800);
            return;
        }

        // Navigate to other realms
        if (realm !== currentRealm) {
            handleSelectRealm(realm as RealmType);
        }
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
                    <Suspense fallback={<LoadingSpinner />}>
                        <LandingSection onEnter={handleOpenFate} />
                    </Suspense>
                </div>
            )}

            {/* Exploring Realms */}
            {gameState === 'exploring' && (
                <div className={cn(
                    'transition-opacity duration-500',
                    isTransitioning && 'opacity-0'
                )}>
                    <Suspense fallback={<LoadingSpinner />}>
                        <Realm3DScene
                            realm={currentRealm}
                            backgroundImage={realmsData[currentRealm].backgroundImage}
                            title={realmsData[currentRealm].title}
                            description={realmsData[currentRealm].description}
                            onOpenMap={() => setIsMapOpen(true)}
                            onPortalEnter={handlePortalEnter}
                            isActive={!isMapOpen && !isTransitioning}
                        />
                    </Suspense>

                    {/* Unified Responsive Top Bar */}
                    <div className="fixed top-0 left-0 right-0 p-2 md:p-4 z-40 flex flex-nowrap md:justify-between items-start pointer-events-none gap-2 overflow-x-auto no-scrollbar">
                        {/* Dynamic Button Class */}
                        {(() => {
                            const buttonClass = cn(
                                'flex-1 md:flex-none px-3 py-2 md:px-4 md:py-2 rounded-lg',
                                'transition-all duration-300',
                                'flex items-center justify-center gap-1.5 min-w-[max-content]',
                                currentRealm === 'elven'
                                    ? 'bg-[#FFFDF7] text-black border border-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.4)] hover:shadow-[0_0_20px_rgba(212,175,55,0.6)]' // Ark Theme
                                    : currentRealm === 'demon'
                                        ? 'bg-[#FFFFFF] text-[#3B2A12] border border-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.15)] hover:bg-[#F3E6CC]' // Desert Royal Theme: White + Gold
                                        : 'bg-black/90 border border-[#D4AF37] text-[#D4AF37] hover:text-white hover:bg-black hover:shadow-[0_0_15px_rgba(212,175,55,0.6)]' // Default Dark Theme
                            );

                            return (
                                <>
                                    {/* Left Group: Story & Author */}
                                    <div className="contents md:flex md:gap-2 pointer-events-auto shrink-0">
                                        {/* Other Fate Button */}
                                        <button
                                            onClick={handleOpenFate}
                                            className={buttonClass}
                                        >
                                            <span className="text-xs md:text-sm font-arabic whitespace-nowrap">📖 عن الكتاب</span>
                                        </button>

                                        {/* About Author Button */}
                                        <button
                                            onClick={handleOpenAuthor}
                                            className={buttonClass}
                                        >
                                            <span className="text-xs md:text-sm font-arabic whitespace-nowrap">✍️ عن الكاتب</span>
                                        </button>
                                    </div>

                                    {/* Right Group: Tools */}
                                    <div className="contents md:flex md:gap-2 pointer-events-auto shrink-0">
                                        {/* Characters Button */}
                                        <button
                                            onClick={() => setIsCharacterModalOpen(true)}
                                            className={buttonClass}
                                        >
                                            <span className="text-xs md:text-sm font-arabic whitespace-nowrap">📰 اخبار الأمم الأربعة</span>
                                        </button>

                                        {/* Map Button */}
                                        <button
                                            onClick={() => setIsMapOpen(true)}
                                            className={buttonClass}
                                        >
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
                    onSelectRealm={handleSelectRealm}
                    currentRealm={currentRealm}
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
                    <div className="hidden md:block text-4xl animate-glow-pulse">⚔️</div>
                </div>
            )}
        </main>
    );
};

export default InteractiveExperience;
