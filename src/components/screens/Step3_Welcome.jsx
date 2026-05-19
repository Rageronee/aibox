import React, { useEffect, useRef } from 'react';
import { useCamera } from '../../hooks/useCamera';

function WelcomeScreen({ onNext, onBack }) {
  const { stream } = useCamera();
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <section className="min-h-screen relative screen-flow-section pb-24 animate-[fadeIn_0.5s_ease-out]">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-8 md:mt-12 flex flex-col md:flex-row gap-12 items-center">
        
        {/* Left: Video Feed */}
        <div className="w-full md:w-1/2 relative h-[50vh] md:h-[65vh] rounded-3xl overflow-hidden shadow-2xl bg-surface-variant/30 border border-outline-variant/30 group">
          <div className="absolute inset-0 z-10 pointer-events-none rounded-3xl border-4 border-transparent transition-colors duration-300"></div>
          {/* Camera Feed */}
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted 
            className="w-full h-full object-cover transform -scale-x-100"
          ></video>
          
          {/* Camera UI Overlay */}
          <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-20">
            <div className="bg-black/40 backdrop-blur-md text-white px-4 py-1.5 rounded-full font-label-sm text-xs flex items-center gap-2 border border-white/20">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              LIVE
            </div>
            <button className="bg-black/40 backdrop-blur-md text-white w-10 h-10 rounded-full flex items-center justify-center border border-white/20 hover:bg-black/60 transition-colors">
              <span className="material-symbols-outlined text-[20px]">cameraswitch</span>
            </button>
          </div>
          <div className="absolute bottom-6 left-0 right-0 flex justify-center z-20 opacity-60">
            <div className="w-24 h-1 bg-white/50 rounded-full"></div>
          </div>
        </div>

        {/* Right: Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <div className="inline-block mb-4 px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-xs tracking-wider uppercase self-start">Step 1 of 6</div>
          <h2 className="text-4xl md:text-5xl font-display-lg text-on-surface mb-4 font-bold leading-tight">
            Strike a pose, <br/>
            <span className="text-primary">Afnan!</span>
          </h2>
          <p className="text-on-surface-variant font-body-lg mb-10 text-lg max-w-md">
            Your camera is ready. Ensure you're in the frame and well-lit. We're about to capture some magic.
          </p>
          
          <div className="space-y-4 max-w-sm">
            <button 
              onClick={onNext}
              className="w-full bg-primary hover:bg-[#F99A03] text-on-primary py-4 rounded-xl font-label-sm text-lg shadow-[0_10px_30px_rgba(249,154,3,0.2)] hover:shadow-[0_15px_40px_rgba(249,154,3,0.4)] transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-1"
            >
              Continue <span className="material-symbols-outlined">arrow_forward</span>
            </button>
            <button 
              onClick={onBack}
              className="w-full bg-surface-container hover:bg-surface-variant text-on-surface py-4 rounded-xl font-label-sm transition-colors duration-300"
            >
              Cancel
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

export default WelcomeScreen;
