import React, { useState, useEffect } from 'react';

function Payment({ onNext, onBack }) {
  const [timeLeft, setTimeLeft] = useState(120);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          onBack(); // Auto-cancel if time runs out
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [onBack]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <section className="min-h-screen relative screen-flow-section pb-24 animate-[fadeIn_0.5s_ease-out]">
      <div className="absolute inset-0 bg-ambient -z-10 pointer-events-none"></div>
      
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-8 flex flex-col md:flex-row gap-12 items-center justify-center">
        
        {/* Left: Summary */}
        <div className="w-full md:w-1/3 flex flex-col gap-6">
          <div className="inline-block px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-xs tracking-wider uppercase self-start">Step 3 of 6</div>
          <h2 className="text-4xl font-display-lg text-on-surface font-bold">Complete Payment</h2>
          
          <div className="glass-panel p-6 rounded-3xl mt-4">
            <h3 className="font-headline-md font-bold text-lg mb-4">Order Summary</h3>
            <div className="flex justify-between items-center mb-3 text-on-surface-variant font-body-md">
              <span>Photo Strip (3 frames)</span>
              <span>Rp 35.000</span>
            </div>
            <div className="flex justify-between items-center mb-4 text-on-surface-variant font-body-md text-sm text-[#F99A03]">
              <span>Voucher Applied</span>
              <span>- Rp 5.000</span>
            </div>
            <div className="h-px w-full bg-outline-variant/30 mb-4"></div>
            <div className="flex justify-between items-center font-bold text-xl text-primary">
              <span>Total</span>
              <span>Rp 30.000</span>
            </div>
          </div>
          
          <button 
            onClick={onBack}
            className="w-full bg-surface-container hover:bg-surface-variant text-on-surface py-4 rounded-xl font-label-sm transition-colors duration-300 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined">arrow_back</span> Back to Selection
          </button>
        </div>

        {/* Right: QR Code */}
        <div className="w-full md:w-1/3 flex flex-col items-center">
          <div className="glass-card p-8 rounded-[2.5rem] flex flex-col items-center w-full max-w-sm relative group overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-[#F99A03]"></div>
            
            <h3 className="font-headline-md font-bold text-xl mb-2 mt-2">Scan to Pay</h3>
            <p className="text-on-surface-variant text-sm mb-8 text-center">Use any QRIS supported app</p>
            
            <div className="w-48 h-48 bg-white p-4 rounded-2xl shadow-inner mb-8 flex items-center justify-center relative">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" 
                alt="QRIS Code" 
                className="w-full h-full opacity-90 group-hover:opacity-100 transition-opacity"
              />
              {/* Scanning laser animation */}
              <div className="absolute top-0 left-0 w-full h-1 bg-[#F99A03] shadow-[0_0_10px_#F99A03] animate-[fadeInUp_2s_ease-in-out_infinite_alternate]"></div>
            </div>
            
            <div className="flex items-center gap-2 text-error font-bold font-label-sm tracking-widest bg-error-container/30 px-4 py-2 rounded-full">
              <span className="material-symbols-outlined text-xl">timer</span>
              {formatTime(timeLeft)}
            </div>
            
            {/* Simulation button - remove in prod */}
            <button 
              onClick={onNext}
              className="mt-6 text-xs text-outline hover:text-primary underline"
            >
              (Simulate Payment Success)
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Payment;
