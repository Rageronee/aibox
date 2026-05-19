import React from 'react';

function ProfilePanel({ onClose }) {
  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div 
        className="absolute inset-0 bg-on-surface/20 backdrop-blur-sm transition-opacity cursor-pointer" 
        onClick={onClose}
      ></div>
      <div className="relative bg-surface w-full max-w-md h-full shadow-[-10px_0_40px_rgba(0,0,0,0.1)] flex flex-col animate-[fadeIn_0.3s_ease-out]">
        <div className="p-6 border-b border-outline-variant/20 flex justify-between items-center bg-surface-bright">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
              A
            </div>
            <div>
              <h2 className="text-lg font-headline-md text-on-surface">Afnan Risandi</h2>
              <p className="text-xs text-on-surface-variant">Pro Member</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className="p-6 overflow-y-auto flex-1 space-y-8">
          {/* Points Card with Yellow Accent */}
          <div className="bg-gradient-to-br from-primary to-[#F99A03] p-6 rounded-2xl text-on-primary shadow-xl relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
            <p className="text-xs font-label-sm opacity-80 uppercase tracking-widest">AIBOX Rewards</p>
            <div className="text-4xl font-display-lg mt-2 font-bold">2,500 <span className="text-xl font-normal opacity-70">Pts</span></div>
          </div>

          {/* Vouchers */}
          <div>
            <h3 className="font-headline-md text-lg mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#F99A03]">local_activity</span> 
              Available Vouchers (1)
            </h3>
            <div className="border border-outline-variant/30 rounded-xl p-4 flex items-center justify-between bg-surface-container-low hover:border-[#F99A03]/50 transition-colors cursor-pointer group">
              <div>
                <p className="font-bold text-on-surface group-hover:text-[#F99A03] transition-colors">Free A3 Print Upgrade</p>
                <p className="text-xs text-on-surface-variant mt-1">Valid until Dec 2030</p>
              </div>
              <button className="text-primary text-sm font-bold bg-primary-container/10 px-4 py-1.5 rounded-full group-hover:bg-[#F99A03] group-hover:text-white transition-colors">Apply</button>
            </div>
          </div>

          {/* Merch / Exchange */}
          <div>
            <h3 className="font-headline-md text-lg mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#F99A03]">redeem</span> 
              Redeem Merchandise
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-outline-variant/30 rounded-xl p-5 flex flex-col items-center text-center bg-surface-container-lowest hover:shadow-lg hover:border-[#F99A03]/30 transition-all group">
                <span className="material-symbols-outlined text-5xl text-[#F99A03] mb-3 group-hover:scale-110 transition-all">shopping_bag</span>
                <p className="font-bold text-sm text-on-surface">AIBOX Tote Bag</p>
                <p className="text-primary font-bold mt-1 text-sm bg-primary/10 px-2 py-0.5 rounded">1,000 Pts</p>
                <button className="mt-4 w-full border border-primary text-primary py-2 rounded-lg text-xs font-bold hover:bg-[#F99A03] hover:border-[#F99A03] hover:text-white transition-colors">Redeem</button>
              </div>
              <div className="border border-outline-variant/30 rounded-xl p-5 flex flex-col items-center text-center bg-surface-container-lowest hover:shadow-lg hover:border-[#F99A03]/30 transition-all group">
                <span className="material-symbols-outlined text-5xl text-[#F99A03] mb-3 group-hover:scale-110 transition-all">vpn_key</span>
                <p className="font-bold text-sm text-on-surface">Premium Keychain</p>
                <p className="text-primary font-bold mt-1 text-sm bg-primary/10 px-2 py-0.5 rounded">500 Pts</p>
                <button className="mt-4 w-full border border-primary text-primary py-2 rounded-lg text-xs font-bold hover:bg-[#F99A03] hover:border-[#F99A03] hover:text-white transition-colors">Redeem</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePanel;
