import { useEffect, useRef, useState } from "react";

/**
 * Mobile-safe Music Component
 * - No autoplay attempt
 * - Plays only on first user interaction (click/touch)
 * - Loops indefinitely after first play
 */
const Music = () => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [hasStarted, setHasStarted] = useState(false);

    useEffect(() => {
        // Create audio element programmatically (no autoplay in JSX)
        const audio = new Audio("/ezio.mp3");
        audio.loop = true;
        audio.volume = 0.5;
        audio.preload = "auto";
        audioRef.current = audio;

        // Handler for first user interaction
        const startMusic = () => {
            if (hasStarted) return;

            const audio = audioRef.current;
            if (!audio) return;

            audio.play()
                .then(() => {
                    setHasStarted(true);
                    // Remove all listeners after successful play
                    document.removeEventListener("click", startMusic);
                    document.removeEventListener("touchstart", startMusic);
                    document.removeEventListener("keydown", startMusic);
                })
                .catch((err) => {
                    console.log("Music play failed:", err);
                });
        };

        // Add listeners for first interaction
        document.addEventListener("click", startMusic, { passive: true });
        document.addEventListener("touchstart", startMusic, { passive: true });
        document.addEventListener("keydown", startMusic, { passive: true });

        // Cleanup
        return () => {
            document.removeEventListener("click", startMusic);
            document.removeEventListener("touchstart", startMusic);
            document.removeEventListener("keydown", startMusic);
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []); // Empty deps - run once on mount

    // No render - audio handled programmatically
    return null;
};

export default Music;
