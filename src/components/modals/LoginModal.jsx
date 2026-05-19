import React from 'react';

function LoginModal({ onClose, onSuccess }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm transition-opacity cursor-pointer" 
        onClick={onClose}
      ></div>
      <div className="relative bg-surface rounded-2xl shadow-2xl p-8 max-w-sm w-full mx-4 border border-outline-variant/30 glass-panel animate-[fadeInUp_0.3s_ease-out]">
        <div className="text-center mb-6">
          <span className="material-symbols-outlined text-5xl text-[#F99A03] mb-2">face</span>
          <h2 className="text-2xl font-headline-md text-on-surface">Welcome Back</h2>
          <p className="text-on-surface-variant text-sm mt-1">Sign in to AIBOX to start creating</p>
        </div>
        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Username / Email" 
            defaultValue="demo_user" 
            className="w-full px-4 py-3 rounded-lg border border-outline-variant/50 bg-surface-bright focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-on-surface"
          />
          <input 
            type="password" 
            placeholder="Password" 
            defaultValue="password123" 
            className="w-full px-4 py-3 rounded-lg border border-outline-variant/50 bg-surface-bright focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-on-surface"
          />
          <button 
            onClick={onSuccess}
            className="w-full bg-primary hover:bg-[#F99A03] text-on-primary py-3 rounded-lg font-label-sm hover:scale-[1.02] shadow-[0_5px_15px_rgba(2,85,253,0.3)] transition-all"
          >
            Secure Sign In
          </button>
          <button 
            onClick={onClose}
            className="w-full bg-transparent text-outline py-2 rounded-lg font-label-sm hover:text-on-surface transition-colors mt-2"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginModal;
