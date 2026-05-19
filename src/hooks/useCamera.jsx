import React, { createContext, useContext, useState, useEffect } from 'react';

const CameraContext = createContext();

export function CameraProvider({ children, active }) {
  const [stream, setStream] = useState(null);

  useEffect(() => {
    let localStream = null;
    
    if (active) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        .then((mediaStream) => {
          localStream = mediaStream;
          setStream(mediaStream);
        })
        .catch(err => {
          console.error('Error accessing camera:', err);
          alert('Tolong izinkan akses kamera untuk melanjutkan pengalaman AIBOX.');
        });
    } else {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
        setStream(null);
      }
    }

    return () => {
      if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [active]); // Only re-run if 'active' prop changes

  return (
    <CameraContext.Provider value={{ stream }}>
      {children}
    </CameraContext.Provider>
  );
}

export function useCamera() {
  return useContext(CameraContext);
}
