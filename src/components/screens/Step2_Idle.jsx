import React from 'react';

function IdleScreen({ onNext }) {
  return (
    <section className="min-h-screen relative flex items-center justify-center screen-flow-section animate-[fadeIn_0.5s_ease-out]">
      <div className="absolute inset-0 bg-ambient -z-10"></div>
      
      <div 
        className="text-center relative cursor-pointer group"
        onClick={onNext}
      >
        <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl scale-150 animate-pulse-soft -z-10"></div>
        
        <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto flex items-center justify-center">
          <div className="pulse-ring"></div>
          <div className="pulse-ring"></div>
          <div className="pulse-ring"></div>
          
          <div className="w-48 h-48 md:w-56 md:h-56 bg-surface glass-border rounded-full flex flex-col items-center justify-center shadow-2xl relative z-10 transition-transform duration-500 group-hover:scale-105 group-hover:shadow-[0_20px_60px_rgba(249,154,3,0.2)]">
            <span className="material-symbols-outlined text-6xl md:text-7xl text-primary mb-2 group-hover:text-[#F99A03] transition-colors duration-500">touch_app</span>
            <p className="font-headline-md text-xl md:text-2xl text-on-surface font-bold tracking-tight">Tap to Start</p>
          </div>
        </div>

        <div className="mt-16 pulse-text text-on-surface-variant font-body-lg text-lg">
          Touch anywhere on the screen to begin
        </div>
      </div>
    </section>
  );
}

export default IdleScreen;
