import { Play, Pause, SkipBack, SkipForward } from "lucide-react";
import { tracks, useMusic } from "./MusicContext.jsx";

export default function MusicPlayer() {
  const { current, isPlaying, progress, selectTrack, togglePlay, nextTrack, prevTrack, seek } = useMusic();

  return (
      <div className="w-full flex flex-col items-center">
      <h2 className="text-xl text-latte-mauve dark:text-mocha-mauve font-semibold mb-2">
        🎵Fav Study Music🎵
      </h2>

      {/* Controls */}
      <div className="flex items-center gap-4 mb-2">
        <button onClick={prevTrack} className="hover:text-latte-mauve dark:hover:text-mocha-mauve">
          <SkipBack className="w-4 h-4" />
        </button>
        <button onClick={togglePlay} className="hover:text-latte-mauve dark:hover:text-mocha-mauve">
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
        </button>
        <button onClick={nextTrack} className="hover:text-latte-mauve dark:hover:text-mocha-mauve">
          <SkipForward className="w-4 h-4" />
        </button>
      </div>

      {/* Progress bar */}
      <input
        type="range"
        min="0"
        max="100"
        value={progress}
        onChange={(e) => seek(Number(e.target.value))}
        className="w-full accent-latte-mauve dark:accent-mocha-mauve"
      />

      {/* Track list */}
      <ul className="mt-2 text-xs w-full text-left space-y-1">
        {tracks.map((track, index) => (
          <li key={index}>
            <button
              onClick={() => selectTrack(index)}
              className={`w-full text-left px-2 py-1 rounded ${
                index === current
                  ? "bg-latte-surface1 dark:bg-mocha-surface1 text-latte-mauve dark:text-mocha-mauve"
                  : "hover:bg-latte-surface1 dark:hover:bg-mocha-surface1"
              }`}
            >
              {track.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
