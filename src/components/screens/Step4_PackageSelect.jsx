import React, { useState } from 'react';

const PACKAGES = [
  {
    id: 'single',
    icon: 'portrait',
    title: 'Single Frame',
    desc: '1 High-Res Photo',
    price: 'Rp 25.000',
    popular: false
  },
  {
    id: 'strip',
    icon: 'view_carousel',
    title: 'Photo Strip',
    desc: '3 Photos in a Strip',
    price: 'Rp 35.000',
    popular: true
  },
  {
    id: 'grid',
    icon: 'grid_view',
    title: 'Grid Layout',
    desc: '4 Photos in a Grid',
    price: 'Rp 40.000',
    popular: false
  }
];

function PackageSelect({ onNext, onBack }) {
  const [selectedPkg, setSelectedPkg] = useState('strip');

  return (
    <section className="min-h-screen relative screen-flow-section pb-24 animate-[fadeIn_0.5s_ease-out]">
      <div className="absolute inset-0 bg-ambient -z-10 pointer-events-none"></div>
      
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-8">
        
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-xs tracking-wider uppercase">Step 2 of 6</div>
          <h2 className="text-4xl md:text-5xl font-display-lg text-on-surface mb-4 font-bold">Select Your Format</h2>
          <p className="text-on-surface-variant font-body-lg text-lg max-w-2xl mx-auto">Choose how you want to capture your memories today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {PACKAGES.map((pkg) => {
            const isSelected = selectedPkg === pkg.id;
            
            return (
              <div 
                key={pkg.id}
                onClick={() => setSelectedPkg(pkg.id)}
                className={`relative rounded-3xl p-8 cursor-pointer transition-all duration-300 transform ${
                  isSelected 
                    ? 'glass-panel-active scale-[1.02]' 
                    : 'glass-panel hover:bg-surface-container-high hover:scale-[1.01]'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#F99A03] text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-widest uppercase shadow-md">
                    Most Popular
                  </div>
                )}
                
                {isSelected && (
                  <div className="absolute top-4 right-4 text-primary bg-primary/10 rounded-full p-1">
                    <span className="material-symbols-outlined text-lg">check_circle</span>
                  </div>
                )}
                
                <span className={`material-symbols-outlined text-5xl mb-4 transition-colors ${
                  isSelected ? 'text-[#F99A03]' : 'text-primary'
                }`}>
                  {pkg.icon}
                </span>
                
                <h3 className="text-2xl font-headline-md font-bold text-on-surface mb-2">{pkg.title}</h3>
                <p className="text-on-surface-variant font-body-md mb-8">{pkg.desc}</p>
                <div className={`text-xl font-bold ${isSelected ? 'text-primary' : 'text-on-surface'}`}>
                  {pkg.price}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
          <button 
            onClick={onBack}
            className="w-full sm:w-1/3 bg-surface-container hover:bg-surface-variant text-on-surface py-4 rounded-xl font-label-sm transition-colors duration-300"
          >
            Back
          </button>
          <button 
            onClick={onNext}
            className="w-full sm:w-2/3 bg-primary hover:bg-[#F99A03] text-on-primary py-4 rounded-xl font-label-sm text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-1"
          >
            Continue to Payment <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>

      </div>
    </section>
  );
}

export default PackageSelect;
