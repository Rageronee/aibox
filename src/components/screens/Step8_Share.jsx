import React, { useState, useEffect } from 'react';

function Share({ onNext }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 5;
      });
    }, 150);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen relative screen-flow-section pb-24 animate-[fadeIn_0.5s_ease-out]">
      <div className="absolute inset-0 bg-ambient -z-10 pointer-events-none"></div>
      
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-12 flex flex-col items-center">
        
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className={`material-symbols-outlined text-4xl text-primary ${progress < 100 ? 'animate-bounce' : ''}`}>
              {progress < 100 ? 'print' : 'task_alt'}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display-lg text-on-surface mb-4 font-bold">
            {progress < 100 ? 'Printing your Memories...' : 'Print Complete!'}
          </h2>
          <p className="text-on-surface-variant font-body-lg text-lg max-w-xl mx-auto">
            {progress < 100 
              ? "Please wait while we prepare your high-quality prints. Don't forget to download the digital copy below!"
              : "Your prints are ready. You can collect them from the slot. Thank you!"}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 justify-center items-center w-full max-w-4xl">
          {/* Digital Download */}
          <div className="glass-card p-8 rounded-3xl flex flex-col items-center flex-1 w-full max-w-sm hover-lift">
            <h3 className="font-headline-md text-xl mb-6 text-on-surface font-bold">Digital Copy</h3>
            <div className="w-48 h-48 bg-white p-3 rounded-2xl shadow-md mb-6">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" 
                alt="Download QR" 
                className="w-full h-full"
              />
            </div>
            <p className="text-on-surface-variant text-sm text-center mb-6">
              Scan this QR code with your phone to download the high-resolution files.
            </p>
            <div className="flex gap-2 w-full">
              <button className="flex-1 bg-surface-container hover:bg-surface-variant text-primary py-3 rounded-xl font-label-sm flex items-center justify-center gap-2 transition-colors">
                <span className="material-symbols-outlined">download</span> Save
              </button>
              <button className="flex-1 bg-[#F99A03]/10 hover:bg-[#F99A03]/20 text-[#F99A03] py-3 rounded-xl font-label-sm flex items-center justify-center gap-2 transition-colors">
                <span className="material-symbols-outlined">share</span> Share
              </button>
            </div>
          </div>
          
          {/* Print Status */}
          <div className="glass-panel p-8 rounded-3xl flex flex-col flex-1 w-full max-w-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-surface-container">
              <div 
                className="h-full bg-primary rounded-r-full transition-all duration-150"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            
            <h3 className="font-headline-md text-xl mb-6 text-on-surface font-bold mt-2">Print Status</h3>
            
            <div className="space-y-6">
              <div className={`flex items-center gap-4 transition-colors duration-300 ${progress >= 30 ? 'text-primary' : 'text-on-surface-variant'}`}>
                <span className="material-symbols-outlined">{progress >= 30 ? 'check_circle' : 'circle'}</span>
                <span className="font-label-sm">Processing image</span>
              </div>
              <div className={`flex items-center gap-4 transition-colors duration-300 ${progress >= 65 ? 'text-primary' : 'text-on-surface-variant'}`}>
                <span className="material-symbols-outlined">{progress >= 65 ? 'check_circle' : 'circle'}</span>
                <span className="font-label-sm">Applying filters</span>
              </div>
              <div className={`flex items-center gap-4 transition-colors duration-300 ${progress === 100 ? 'text-primary' : progress >= 65 ? 'text-[#F99A03] animate-pulse' : 'text-on-surface-variant'}`}>
                <span className="material-symbols-outlined">{progress === 100 ? 'check_circle' : 'pending'}</span>
                <span className="font-label-sm">
                  {progress === 100 ? 'Printing (100% - Complete)' : `Printing (${progress}%)`}
                </span>
              </div>
            </div>
            
            <div className="mt-12 text-center text-on-surface-variant text-sm">
              {progress < 100 ? (
                <>Estimated time remaining: <span className="font-bold text-on-surface">{Math.ceil((100 - progress) * 0.15)} seconds</span></>
              ) : (
                <span className="text-primary font-bold">Done! Collect your prints now</span>
              )}
            </div>
          </div>
        </div>

        <button 
          onClick={onNext}
          className="mt-16 text-outline hover:text-primary transition-colors font-label-sm tracking-wider uppercase underline"
        >
          Return to Home
        </button>

      </div>
    </section>
  );
}

export default Share;
