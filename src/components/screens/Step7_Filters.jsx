import React, { useState } from 'react';

const FILTERS = [
  { id: 'original', name: 'Original', css: '' },
  { id: 'vintage', name: 'Vintage', css: 'sepia-[.5] hue-rotate-[-30deg] saturate-150' },
  { id: 'bw', name: 'B & W', css: 'grayscale' },
  { id: 'cyber', name: 'Cyber', css: 'hue-rotate-90 saturate-200 contrast-125' },
  { id: 'warm', name: 'Warm', css: 'sepia-[.3] saturate-150' },
];

function Filters({ onNext, onBack, capturedImages = [] }) {
  const [selectedFilter, setSelectedFilter] = useState('original');
  const activeCss = FILTERS.find(f => f.id === selectedFilter)?.css || '';

  return (
    <section className="min-h-screen relative screen-flow-section pb-24 animate-[fadeIn_0.5s_ease-out]">
      <div className="absolute inset-0 bg-ambient -z-10 pointer-events-none"></div>
      
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-8">
        
        <div className="flex flex-col md:flex-row gap-8 lg:gap-16">
          {/* Left: Preview */}
          <div className="w-full md:w-1/2 lg:w-3/5 flex justify-center">
            <div className="glass-card p-6 md:p-10 rounded-[3rem] w-full max-w-lg shadow-2xl relative">
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#F99A03]/20 blur-3xl rounded-full pointer-events-none"></div>
              
              <div className="bg-white p-4 pb-16 rounded-xl shadow-md rotate-[-2deg] hover:rotate-0 transition-transform duration-500 relative">
                {/* Real Captured Photos */}
                <div className="flex flex-col gap-2">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="w-full h-32 md:h-40 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                      {capturedImages[i] ? (
                        <img 
                          src={capturedImages[i]} 
                          className={`w-full h-full object-cover transition-all duration-500 ${activeCss}`}
                          alt={`Captured ${i+1}`} 
                        />
                      ) : (
                        <span className="material-symbols-outlined text-gray-300">photo</span>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="absolute bottom-4 left-0 w-full text-center">
                  <span className="font-display-lg text-primary text-2xl font-bold tracking-tighter">AIBOX</span>
                  <span className="text-[8px] block text-on-surface-variant font-label-sm">Batam - 2026</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Controls */}
          <div className="w-full md:w-1/2 lg:w-2/5 flex flex-col justify-center">
            <div className="inline-block px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-xs tracking-wider uppercase self-start mb-4">Step 5 of 6</div>
            <h2 className="text-4xl md:text-5xl font-display-lg text-on-surface mb-2 font-bold">Enhance & Filter</h2>
            <p className="text-on-surface-variant font-body-lg mb-10 text-lg">Swipe through our AI-powered filters to give your photos the perfect vibe.</p>
            
            <h3 className="font-headline-md text-lg mb-4">Filters</h3>
            <div className="flex overflow-x-auto gap-4 hide-scrollbar pb-4 mb-8">
              {FILTERS.map(filter => (
                <div 
                  key={filter.id}
                  onClick={() => setSelectedFilter(filter.id)}
                  className="flex flex-col items-center gap-2 cursor-pointer group"
                >
                  <div className={`w-20 h-24 rounded-2xl border-4 transition-all duration-300 overflow-hidden bg-gray-200 flex items-center justify-center ${
                    selectedFilter === filter.id 
                      ? 'border-[#F99A03] scale-110 shadow-[0_10px_20px_rgba(249,154,3,0.3)]' 
                      : 'border-transparent hover:border-primary/50'
                  }`}>
                    {capturedImages[0] ? (
                       <img src={capturedImages[0]} className={`w-full h-full object-cover ${filter.css}`} alt="" />
                    ) : (
                       <span className={`material-symbols-outlined text-gray-400 ${filter.css}`}>photo</span>
                    )}
                  </div>
                  <span className={`font-label-sm text-xs ${selectedFilter === filter.id ? 'text-[#F99A03] font-bold' : 'text-on-surface-variant'}`}>
                    {filter.name}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-auto">
              <button 
                onClick={onBack}
                className="w-full sm:w-1/3 bg-surface-container hover:bg-surface-variant text-on-surface py-4 rounded-xl font-label-sm transition-colors duration-300"
              >
                Retake
              </button>
              <button 
                onClick={onNext}
                className="w-full sm:w-2/3 bg-primary hover:bg-[#F99A03] text-on-primary py-4 rounded-xl font-label-sm text-lg shadow-[0_10px_30px_rgba(2,85,253,0.3)] transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-1"
              >
                Print & Share <span className="material-symbols-outlined">print</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Filters;
