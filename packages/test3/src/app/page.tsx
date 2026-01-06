'use client';

import { useState } from 'react';

export default function Landing() {
  const [isDark, setIsDark] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleToggle = () => {
    setIsTransitioning(true);
    setIsDark(!isDark);
    setTimeout(() => setIsTransitioning(false), 700);
  };

  return (
    <div 
      className={`relative h-[100dvh] w-full overflow-hidden transition-colors duration-700 ${
        isDark ? 'bg-[#121212] text-white' : 'bg-white text-black'
      }`}
    >
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 py-6">
        <div className="text-sm font-medium tracking-wider">STUDIO</div>
        <nav className="flex gap-8 text-sm">
          <button className="hover:opacity-60 transition-opacity">Work</button>
          <button className="hover:opacity-60 transition-opacity">About</button>
          <button className="hover:opacity-60 transition-opacity">Contact</button>
        </nav>
      </header>

      {/* Main content - centered */}
      <main className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        <h1 className="text-center text-[8vw] font-bold leading-[1.1] tracking-tight">
          We craft digital
        </h1>
        
        {/* Toggle word with fixed width container */}
        <div className="mt-2 flex items-center justify-center">
          <span className="text-[8vw] font-bold leading-[1.1] tracking-tight">[</span>
          <button
            onClick={handleToggle}
            className="inline-block text-[8vw] font-bold leading-[1.1] tracking-tight hover:opacity-60 transition-opacity"
            style={{ width: '18ch', textAlign: 'center' }}
          >
            {isDark ? 'moods' : 'experiences'}
          </button>
          <span className="text-[8vw] font-bold leading-[1.1] tracking-tight">]</span>
        </div>
      </main>
    </div>
  );
}

