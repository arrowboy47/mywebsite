import { createContext, useContext, useEffect, useRef, useState } from "react";

export const tracks = [
  { title: "1. Besidju", src: "/music/Besidju.mp3" },
  { title: "2. Great Fairy Fountain", src: "/music/GFF.mp3" },
  { title: "3. Ocarina of Time YT mix", src: "/music/OfTcozy.mp3" },
];

const MusicContext = createContext(null);
export const useMusic = () => useContext(MusicContext);

// Holds the one <audio> element above the routes, so changing pages never stops it.
export function MusicProvider({ children }) {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (isPlaying) audio.play().catch((e) => e.name !== "AbortError" && setIsPlaying(false));
    else audio.pause();
  }, [current, isPlaying]);

  const selectTrack = (index) => {
    if (index === current) return;
    setCurrent(index);
    setProgress(0);
  };

  const value = {
    current,
    isPlaying,
    progress,
    selectTrack,
    togglePlay: () => setIsPlaying((p) => !p),
    nextTrack: () => selectTrack((current + 1) % tracks.length),
    prevTrack: () => selectTrack((current - 1 + tracks.length) % tracks.length),
    seek: (percent) => {
      const audio = audioRef.current;
      if (!audio.duration) return;
      audio.currentTime = (percent / 100) * audio.duration;
      setProgress(percent);
    },
  };

  return (
    <MusicContext.Provider value={value}>
      <audio
        ref={audioRef}
        src={tracks[current].src}
        preload="none"
        onEnded={value.nextTrack}
        onPlay={() => setIsPlaying(true)}
        // Pauses from headphone or media keys; the end of a track is not a pause.
        onPause={(e) => !e.currentTarget.ended && setIsPlaying(false)}
        onTimeUpdate={(e) => setProgress((e.currentTarget.currentTime / e.currentTarget.duration) * 100 || 0)}
      />
      {children}
    </MusicContext.Provider>
  );
}
