import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4 font-terminal overflow-hidden relative">
      <div className="static-noise"></div>
      <div className="scanlines"></div>
      
      <div className="z-10 w-full max-w-6xl flex flex-col lg:flex-row gap-8 items-start justify-center p-8 border-4 border-[#0ff] shadow-[0_0_20px_#0ff,inset_0_0_20px_#0ff] bg-black/80 relative">
        
        {/* Decorative corners */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-8 border-l-8 border-[#f0f]"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-8 border-r-8 border-[#f0f]"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-8 border-l-8 border-[#f0f]"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-8 border-r-8 border-[#f0f]"></div>

        <div className="absolute -top-4 left-8 bg-black px-4 text-[#0ff] font-pixel text-sm tracking-widest border border-[#0ff]">
          SYS.OP.01 // SNAKE_PROTOCOL
        </div>

        {/* Left Side: Game */}
        <div className="flex flex-col items-center gap-6 w-full lg:w-auto screen-tear">
          <div className="text-center w-full border-b-4 border-[#f0f] pb-4 mb-2">
            <h1 
              className="text-4xl md:text-5xl font-pixel text-white glitch-text uppercase mb-6 mt-4" 
              data-text="ENTITY.SNAKE"
            >
              ENTITY.SNAKE
            </h1>
            <div className="flex justify-between items-center px-4 bg-[#0ff] text-black font-pixel py-3">
              <span>DATA.YIELD:</span>
              <span className="text-2xl">{score.toString().padStart(4, '0')}</span>
            </div>
          </div>
          
          <SnakeGame onScoreChange={setScore} />
          
          <div className="text-[#0ff] text-xl text-left w-full border-2 border-[#0ff] p-4 bg-[#0ff]/10 uppercase font-terminal">
            {'>'} INPUT.REQ: [ARROWS] TO NAVIGATE.<br/>
            {'>'} SYS.HALT: [SPACE] TO INTERRUPT.
          </div>
        </div>

        {/* Right Side: Music Player */}
        <div className="w-full lg:w-[400px] flex flex-col gap-6 mt-8 lg:mt-0 border-l-4 border-[#f0f] pl-0 lg:pl-8 screen-tear" style={{ animationDelay: '1.5s' }}>
          <div className="text-center w-full border-b-4 border-[#0ff] pb-4 mb-2">
            <h2 
              className="text-3xl md:text-4xl font-pixel text-white glitch-text uppercase mt-4 mb-2" 
              data-text="AUDIO.MOD"
            >
              AUDIO.MOD
            </h2>
          </div>
          <MusicPlayer />
        </div>

      </div>
    </div>
  );
}
