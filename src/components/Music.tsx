import { useEffect, useRef } from "react";

const Music = () => {
    const audioRef = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        const playMusic = async () => {
            try {
                if (audioRef.current) {
                    audioRef.current.volume = 0.5;
                    await audioRef.current.play();
                }
            } catch (error) {
                console.log("Auto-play prevented:", error);
                // Add a one-time click listener to play music if autoplay fails
                const playOnInteraction = () => {
                    if (audioRef.current) {
                        audioRef.current.play();
                        document.removeEventListener("click", playOnInteraction);
                    }
                };
                document.addEventListener("click", playOnInteraction);
            }
        };

        playMusic();
    }, []);

    return (
        <audio ref={audioRef} loop>
            <source src="/ezio.mp3" type="audio/mpeg" />
            Your browser does not support the audio element.
        </audio>
    );
};

export default Music;
