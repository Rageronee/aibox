import React, { useState } from 'react';
import { useToast } from '../../hooks/useToast';

const VOUCHERS = [
  { id: 1, title: 'Free A3 Print Upgrade', expires: 'Dec 2030', cost: null },
  { id: 2, title: 'Extra Photo Strip', expires: 'Jan 2031', cost: 300 }
];

const MERCH = [
  { id: 1, title: 'AIBOX Tote Bag', image: '/merch/totebaga.png', cost: 1000 },
  { id: 2, title: 'Premium Keychain', image: '/merch/keychains.png', cost: 500 },
  { id: 3, title: 'AIBOX Tumblr', image: '/merch/tumblr.png', cost: 750 }
];

function ProfileHub({ onClose, points, setPoints }) {
  const [activeTab, setActiveTab] = useState('shop');
  const [vouchers, setVouchers] = useState(VOUCHERS);
  const toast = useToast();
  
  const handleRedeemMerch = (item) => {
    if (points >= item.cost) {
      setPoints(prev => prev - item.cost);
      toast.addToast(`Successfully redeemed ${item.title}! Check email for details.`, 'success');
    } else {
      toast.addToast(`Not enough points to redeem ${item.title}.`, 'error');
    }
  };

  const handleBuyVoucher = (item) => {
    if (points >= item.cost) {
      setPoints(prev => prev - item.cost);
      setVouchers(prev => [...prev, { ...item, cost: null, id: Date.now() }]);
      toast.addToast(`Successfully purchased ${item.title}!`, 'success');
    } else {
      toast.addToast(`Not enough points.`, 'error');
    }
  };

  return (
    <section className="min-h-screen bg-surface pt-28 pb-12 animate-[fadeIn_0.3s_ease-out] relative z-10 w-full flex flex-col justify-between overflow-x-hidden">
      <div className="absolute inset-0 bg-ambient -z-10"></div>
      
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 w-full flex-1">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-display-lg text-on-surface font-bold">AIBOX Hub</h1>
          <button 
            onClick={onClose}
            className="flex items-center gap-2 bg-surface-container hover:bg-surface-variant px-6 py-3 rounded-full transition-all hover:-translate-y-1 shadow-sm hover:shadow-md"
          >
            <span className="material-symbols-outlined">close</span> Close Hub
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Profile Card & Navigation */}
          <div className="w-full lg:w-1/3 flex flex-col gap-6">
            <div className="glass-card p-8 rounded-[2.5rem] flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-[#0255FD] text-white flex items-center justify-center text-3xl font-bold mb-4 shadow-[0_10px_30px_rgba(2,85,253,0.3)]">
                A
              </div>
              <h2 className="text-2xl font-headline-md font-bold">Afnan Risandi</h2>
              <p className="text-on-surface-variant mb-6 text-sm tracking-wide">Pro Member</p>
              
              <div className="w-full bg-gradient-to-br from-[#0041c7] to-[#0255FD] p-6 rounded-3xl text-on-primary shadow-[0_20px_40px_rgba(0,65,199,0.2)] relative overflow-hidden group">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700"></div>
                <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-black/10 rounded-full blur-2xl"></div>
                <p className="text-xs font-label-sm opacity-90 uppercase tracking-widest text-left relative z-10">AIBOX Rewards Balance</p>
                <div className="text-4xl font-display-lg mt-2 font-bold text-left relative z-10">{points.toLocaleString()} <span className="text-xl font-normal opacity-70">Pts</span></div>
              </div>
            </div>

            <div className="glass-panel rounded-[2rem] p-4 flex flex-col gap-2">
              <button 
                onClick={() => setActiveTab('shop')}
                className={`flex items-center gap-4 px-6 py-4 rounded-xl font-label-sm transition-all ${activeTab === 'shop' ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]' : 'hover:bg-surface-container text-on-surface-variant hover:translate-x-1'}`}
              >
                <span className="material-symbols-outlined">storefront</span> Rewards Shop
              </button>
              <button 
                onClick={() => setActiveTab('vouchers')}
                className={`flex items-center gap-4 px-6 py-4 rounded-xl font-label-sm transition-all ${activeTab === 'vouchers' ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]' : 'hover:bg-surface-container text-on-surface-variant hover:translate-x-1'}`}
              >
                <span className="material-symbols-outlined">local_activity</span> My Vouchers ({vouchers.length})
              </button>
              <button 
                onClick={() => setActiveTab('history')}
                className={`flex items-center gap-4 px-6 py-4 rounded-xl font-label-sm transition-all ${activeTab === 'history' ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]' : 'hover:bg-surface-container text-on-surface-variant hover:translate-x-1'}`}
              >
                <span className="material-symbols-outlined">history</span> History
              </button>
            </div>
          </div>

          {/* Right Column: Dynamic Content */}
          <div className="w-full lg:w-2/3">
            {activeTab === 'shop' && (
              <div className="glass-panel p-8 rounded-[2.5rem] min-h-[500px]">
                <h3 className="text-2xl font-headline-md font-bold mb-6 flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">redeem</span> Redeem Merchandise
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {MERCH.map(item => (
                    <div key={item.id} className="border border-outline-variant/30 rounded-3xl p-5 flex flex-col items-center text-center bg-surface-container-lowest hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:border-primary/20 transition-all duration-500 group">
                      <div className="w-full aspect-square rounded-2xl bg-surface-container/50 mb-4 overflow-hidden relative flex items-center justify-center p-4">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <img src={item.image} alt={item.title} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 ease-out drop-shadow-xl" />
                      </div>
                      <h4 className="font-bold text-md text-on-surface line-clamp-1">{item.title}</h4>
                      <p className="text-primary font-bold mt-2 text-sm bg-primary/5 border border-primary/10 px-4 py-1.5 rounded-full">{item.cost} Pts</p>
                      <button 
                        onClick={() => handleRedeemMerch(item)}
                        className="mt-6 w-full bg-surface-container hover:bg-primary hover:text-white text-on-surface py-3 rounded-xl font-bold transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-primary/30"
                      >
                        Redeem
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'vouchers' && (
              <div className="glass-panel p-8 rounded-[2.5rem] min-h-[500px]">
                <h3 className="text-2xl font-headline-md font-bold mb-6 flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">local_activity</span> My Vouchers
                </h3>
                <div className="space-y-4">
                  {vouchers.length === 0 ? (
                    <p className="text-on-surface-variant">You have no active vouchers.</p>
                  ) : (
                    vouchers.map(v => (
                      <div key={v.id} className="border-l-4 border-l-primary bg-surface-container-lowest p-6 rounded-r-xl shadow-sm flex items-center justify-between">
                        <div>
                          <h4 className="font-bold text-lg">{v.title}</h4>
                          <p className="text-sm text-on-surface-variant">Valid until: {v.expires}</p>
                        </div>
                        <button className="text-primary font-bold bg-primary-container/10 hover:bg-primary hover:text-white px-6 py-2 rounded-full transition-colors">
                          Use Code
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'history' && (
              <div className="glass-panel p-8 rounded-[2.5rem] min-h-[500px]">
                <h3 className="text-2xl font-headline-md font-bold mb-6">Activity History</h3>
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
                    <div>
                      <h4 className="font-bold">Photo Session - Photo Strip</h4>
                      <p className="text-xs text-on-surface-variant">Today, 10:45 AM</p>
                    </div>
                    <span className="text-[#F99A03] font-bold">+ 50 Pts</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
                    <div>
                      <h4 className="font-bold">Daily Login</h4>
                      <p className="text-xs text-on-surface-variant">Today, 10:40 AM</p>
                    </div>
                    <span className="text-[#F99A03] font-bold">+ 10 Pts</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="w-full bg-[#faf8ff] border-t border-outline-variant/10 py-8 text-center text-on-surface-variant/60 text-sm font-medium mt-16">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <p>© 2026 AIBOX Technologies. All rights reserved.</p>
        </div>
      </footer>
    </section>
  );
}

export default ProfileHub;
