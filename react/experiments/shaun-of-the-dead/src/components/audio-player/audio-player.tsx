import "./audio-player.scss";

import { useEffect, useRef, useState } from "react";

// audio
import zombiesAudio from "../../assets/zombies.mp3";

// images
import Speaker from "../../assets/speaker.svg?react";
import SpeakerMuted from "../../assets/speaker-muted.svg?react";

const AudioPlayer = () => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        audio.volume = 0.3; // 0.12

        const startAudio = async () => {
            try {
                await audio.play();
            } catch (error) {
                console.log("Autoplay blocked by browser:", error);
            }
        };

        startAudio();

        return () => {
            audio.pause();
        };
    }, []);

    const toggleAudio = async () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (audio.paused) {
            try {
                await audio.play();
            } catch (error) {
                console.error("Audio playback failed:", error);
            }
        } else audio.pause();
    };

    return (
        <div className="audio-player">
            <audio ref={audioRef} src={zombiesAudio} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
            <button onClick={toggleAudio}>{playing ? <Speaker /> : <SpeakerMuted />}</button>
        </div>
    );
};

export default AudioPlayer;
