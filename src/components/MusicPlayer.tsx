import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Disc3 } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: 'GLITCH.WAV',
    artist: 'SYNTH_MIND',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: 2,
    title: 'CYBER_PULSE.MP3',
    artist: 'NEURAL_BEATS',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: 3,
    title: 'NULL_POINTER.OGG',
    artist: 'ALGO_RHYTHM',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration > 0) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnded = () => {
    handleNext();
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
      setProgress(percentage * 100);
    }
  };

  return (
    <div className="bg-black border-4 border-[#0ff] p-6 w-full font-terminal relative shadow-[0_0_20px_#0ff]">
      <div className="absolute -top-4 right-4 bg-[#0ff] text-black px-2 py-1 text-sm font-pixel border border-[#0ff]">
        V.1.0.4
      </div>
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnded}
      />
      
      <div className="flex flex-col gap-4 mb-8 mt-4">
        <div className="flex items-center gap-4">
          <div className={`w-20 h-20 border-4 border-[#f0f] flex items-center justify-center bg-black ${isPlaying ? 'animate-pulse' : ''}`}>
            <Disc3 className={`w-10 h-10 ${isPlaying ? 'text-[#0ff]' : 'text-[#f0f]'}`} />
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="text-[#0ff] font-pixel text-[10px] mb-2">{'>'} CURRENT_TRACK:</div>
            <h3 className="text-white font-pixel text-sm truncate uppercase bg-[#f0f]/20 p-2 border-l-4 border-[#f0f]">
              {currentTrack.title}
            </h3>
            <p className="text-[#0ff] text-2xl mt-2 uppercase">[{currentTrack.artist}]</p>
          </div>
        </div>
      </div>

      <div className="mb-2 text-[#0ff] font-pixel text-xs flex justify-between">
        <span>{'>'} PROGRESS</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div 
        className="h-8 w-full bg-black border-2 border-[#0ff] mb-8 cursor-pointer relative"
        onClick={handleProgressClick}
      >
        <div 
          className="absolute top-0 left-0 h-full bg-[#f0f] transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
        {/* Grid overlay for progress bar */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_90%,#000_100%)] bg-[length:10px_100%] pointer-events-none opacity-50"></div>
      </div>

      <div className="flex items-center justify-between border-t-4 border-b-4 border-[#f0f] py-6 mb-6">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="text-[#0ff] hover:text-black hover:bg-[#0ff] p-2 transition-none border-2 border-transparent hover:border-[#0ff]"
        >
          {isMuted ? <VolumeX className="w-8 h-8" /> : <Volume2 className="w-8 h-8" />}
        </button>

        <div className="flex items-center gap-6">
          <button 
            onClick={handlePrev}
            className="text-[#f0f] hover:text-black hover:bg-[#f0f] p-2 transition-none border-2 border-transparent hover:border-[#f0f]"
          >
            <SkipBack className="w-8 h-8" />
          </button>
          
          <button 
            onClick={handlePlayPause}
            className="w-16 h-16 border-4 border-[#0ff] bg-black flex items-center justify-center text-[#0ff] hover:bg-[#0ff] hover:text-black transition-none"
          >
            {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
          </button>
          
          <button 
            onClick={handleNext}
            className="text-[#f0f] hover:text-black hover:bg-[#f0f] p-2 transition-none border-2 border-transparent hover:border-[#f0f]"
          >
            <SkipForward className="w-8 h-8" />
          </button>
        </div>

        <div className="w-12" />
      </div>
      
      <div className="mt-4">
        <div className="text-[#0ff] font-pixel text-xs mb-4">{'>'} QUEUE_LIST:</div>
        <div className="flex flex-col gap-2">
          {TRACKS.map((track, idx) => (
            <div 
              key={track.id}
              onClick={() => {
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }}
              className={`text-2xl cursor-pointer transition-none truncate p-2 border-l-4 ${idx === currentTrackIndex ? 'border-[#0ff] bg-[#0ff]/20 text-white' : 'border-transparent text-[#0ff]/50 hover:border-[#f0f] hover:text-[#f0f]'}`}
            >
              [{idx + 1}] {track.title}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
