import React, { useEffect, useRef, useState } from 'react';
import { useCamera } from '../../hooks/useCamera';

function Capture({ onNext, setCapturedImages }) {
  const { stream } = useCamera();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [countdown, setCountdown] = useState(0);
  const [currentShot, setCurrentShot] = useState(1);
  const [localPhotos, setLocalPhotos] = useState([]);
  const [flash, setFlash] = useState(false);
  const totalShots = 3;

  useEffect(() => {
    // Reset captured images when component mounts
    setCapturedImages([]);
  }, [setCapturedImages]);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  const captureFrame = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      // Flip the canvas horizontally because video is mirrored
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      
      setLocalPhotos(prev => [...prev, dataUrl]);
      setCapturedImages(prev => [...prev, dataUrl]);
    }
  };

  const takePhoto = (shotNum = currentShot) => {
    if (countdown > 0) return;
    setCountdown(3);
    
    let timer = 3;
    const interval = setInterval(() => {
      timer -= 1;
      setCountdown(timer);
      
      if (timer === 0) {
        clearInterval(interval);
        // Trigger Flash
        setFlash(true);
        captureFrame();
        
        setTimeout(() => setFlash(false), 150);
        
        setTimeout(() => {
          if (shotNum < totalShots) {
            const nextShot = shotNum + 1;
            setCurrentShot(nextShot);
            // Delay 2 seconds before automatically starting the next shot's countdown
            setTimeout(() => {
              takePhoto(nextShot);
            }, 2000);
          } else {
            // Done taking photos, go to next step after a short delay
            setTimeout(onNext, 1200);
          }
        }, 500);
      }
    }, 1000);
  };

  return (
    <section className="min-h-screen relative screen-flow-section pb-24 bg-[#0a0a0a] text-white">
      {/* Hidden canvas for capturing images */}
      <canvas ref={canvasRef} className="hidden"></canvas>
      
      {/* Flash overlay */}
      <div className={`absolute inset-0 bg-white z-[100] transition-opacity duration-100 ${flash ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}></div>
      
      <div className="h-[80vh] flex flex-col md:flex-row gap-6 max-w-[1600px] mx-auto px-4 mt-4">
        
        {/* Main Camera View */}
        <div className="w-full md:w-3/4 h-full relative rounded-3xl overflow-hidden shadow-2xl bg-black">
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted 
            className="w-full h-full object-cover transform -scale-x-100"
          ></video>
          
          {/* Overlay UI */}
          <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-20">
            <div className="bg-black/40 backdrop-blur-md px-6 py-2 rounded-full font-label-sm tracking-widest uppercase border border-white/20">
              Shot {currentShot} of {totalShots}
            </div>
          </div>
          
          {/* Grid Overlay */}
          <div className="absolute inset-0 pointer-events-none grid grid-cols-3 grid-rows-3 opacity-20">
            <div className="border-r border-b border-white"></div>
            <div className="border-r border-b border-white"></div>
            <div className="border-b border-white"></div>
            <div className="border-r border-b border-white"></div>
            <div className="border-r border-b border-white"></div>
            <div className="border-b border-white"></div>
            <div className="border-r border-white"></div>
            <div className="border-r border-white"></div>
            <div></div>
          </div>

          {/* Countdown Display */}
          {countdown > 0 && (
            <div className="absolute inset-0 flex items-center justify-center z-30">
              <span className="text-[15rem] font-display-lg font-bold text-white drop-shadow-[0_0_20px_rgba(249,154,3,0.8)] animate-[pulse-soft_1s_ease-in-out_infinite]">
                {countdown}
              </span>
            </div>
          )}
        </div>

        {/* Controls Sidebar */}
        <div className="w-full md:w-1/4 h-full flex flex-col gap-4">
          <div className="flex-1 bg-surface-inverse rounded-3xl p-6 flex flex-col justify-between border border-outline/20">
            <div>
              <h3 className="font-headline-md text-xl mb-6">Camera Controls</h3>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <button className="bg-white/10 hover:bg-white/20 py-3 rounded-xl flex flex-col items-center gap-2 transition-colors">
                  <span className="material-symbols-outlined">zoom_in</span>
                  <span className="text-xs font-label-sm">Zoom</span>
                </button>
                <button className="bg-[#F99A03]/20 hover:bg-[#F99A03]/40 text-[#F99A03] py-3 rounded-xl flex flex-col items-center gap-2 transition-colors border border-[#F99A03]/30">
                  <span className="material-symbols-outlined">auto_awesome</span>
                  <span className="text-xs font-label-sm">AI Enhance</span>
                </button>
              </div>
            </div>

            <div className="flex justify-center pb-8">
              <button 
                onClick={() => takePhoto(currentShot)}
                disabled={countdown > 0 || currentShot > 1}
                className="w-24 h-24 rounded-full bg-white flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)] disabled:opacity-50 disabled:scale-100"
              >
                <div className="w-20 h-20 rounded-full border-4 border-black"></div>
              </button>
            </div>
          </div>
          
          <div className="h-48 bg-surface-inverse rounded-3xl p-4 border border-outline/20 overflow-hidden relative">
            <div className="absolute top-4 left-4 text-xs font-label-sm tracking-widest text-outline">GALLERY</div>
            <div className="mt-8 flex gap-3 h-full overflow-x-auto hide-scrollbar">
              {localPhotos.map((photoUrl, i) => (
                <div key={i} className="w-24 h-24 rounded-lg flex-shrink-0 animate-[fadeIn_0.3s_ease-out] overflow-hidden border border-white/20">
                  <img src={photoUrl} alt={`Captured shot ${i+1}`} className="w-full h-full object-cover" />
                </div>
              ))}
              {currentShot <= totalShots && (
                <div className="w-24 h-24 rounded-lg border-2 border-dashed border-white/20 flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-white/20">photo_camera</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Capture;
