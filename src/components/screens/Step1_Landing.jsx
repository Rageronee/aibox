import React from 'react';

function LandingPage({ onNext }) {
  const features = [
    {
      icon: 'camera_enhance',
      title: 'Neo-Capture Engine',
      desc: 'Ultra-low latency studio camera stream with active hardware optimization.'
    },
    {
      icon: 'psychology',
      title: 'Cognitive Art Filters',
      desc: 'Style-transfer neural layers designed to transform your shots into digital masterpieces.'
    },
    {
      icon: 'redeem',
      title: 'Merch Integration',
      desc: 'Accumulate points with every capture session to instantly redeem physical collectibles.'
    },
    {
      icon: 'qr_code_2',
      title: 'Seamless Share',
      desc: 'Instant QR code delivery for high-resolution cloud sharing and digital copies.'
    }
  ];

  const galleryItems = [
    {
      title: 'Cyberpunk Neon',
      filter: 'Neon Glow',
      img: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=500&auto=format&fit=crop&q=60'
    },
    {
      title: 'Warm Retro',
      filter: 'Vintage Film',
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60'
    },
    {
      title: 'Monochrome Luxe',
      filter: 'Silver Halide',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60'
    },
    {
      title: 'Future Tech',
      filter: 'Vector Edge',
      img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=60'
    }
  ];

  const pricingTiers = [
    {
      name: 'Lite Capture',
      price: 'IDR 50.000',
      points: '+500 points',
      features: [
        '1 Photo Session',
        '2 Digital Prints via QR',
        'Standard Filter Access',
        'Active for 24 Hours'
      ],
      popular: false
    },
    {
      name: 'Pro Experience',
      price: 'IDR 85.000',
      points: '+1,200 points',
      features: [
        '2 Photo Sessions',
        '4 Digital Prints & Video Loop',
        'Premium AI Art Styles',
        'Priority Merch Voucher'
      ],
      popular: true
    },
    {
      name: 'Studio Kiosk Pass',
      price: 'IDR 120.000',
      points: '+2,500 points',
      features: [
        '3 Photo Sessions',
        'All Digital Formats + Video',
        'Exclusive Frame Presets',
        'Free Keychain Voucher'
      ],
      popular: false
    }
  ];

  return (
    <div className="w-full text-on-surface bg-[#faf8ff] relative selection:bg-primary/30 selection:text-white min-h-screen">
      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen relative z-10 flex flex-col justify-center items-center text-center px-6 pt-28 pb-16 w-full overflow-hidden bg-[#090b11]"
      >
        {/* Background Image specifically for Hero */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none z-0"
          style={{ backgroundImage: "url('/bg.png')" }}
        >
          {/* Premium Dark Overlay */}
          <div className="absolute inset-0 bg-[#090b11]/65 backdrop-blur-[4px]"></div>
        </div>

        <div className="max-w-container-max mx-auto relative z-20 flex flex-col items-center">
          <div className="inline-block mb-6 px-5 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase animate-[fadeIn_0.6s_ease-out]">
            Next-Gen AI Photobooth
          </div>

          <h1 className="font-display-lg-mobile md:font-display-lg text-4xl md:text-7xl text-white mb-8 leading-tight font-extrabold tracking-tight max-w-5xl animate-[fadeIn_0.8s_ease-out]">
            Capture Your Essence,
            <br />
            <span className="inline-flex items-center justify-center gap-3 md:gap-4 flex-wrap">
              <span>Elevated by</span>
              <img src="/word.png" alt="AIBOX" className="h-9 md:h-16 object-contain inline-block align-middle" />
            </span>
          </h1>

          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto mb-12 text-lg md:text-xl leading-relaxed text-white/70 animate-[fadeIn_1s_ease-out]">
            Step into the future of photobooths. High-fidelity capture, intelligent neural filters, and instant merchandise voucher redemption.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full max-w-md md:max-w-none animate-[fadeIn_1.2s_ease-out]">
            <button
              onClick={onNext}
              className="w-full sm:w-auto bg-primary text-on-primary font-bold text-lg px-12 py-5 rounded-full hover:bg-[#F99A03] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 shadow-[0_10px_35px_rgba(0,65,199,0.3)] hover:shadow-[0_10px_35px_rgba(249,154,3,0.3)] flex items-center justify-center gap-3"
            >
              Start Creating <span className="material-symbols-outlined font-bold">arrow_forward</span>
            </button>

            <a
              href="#features"
              className="w-full sm:w-auto bg-white/5 backdrop-blur-md text-white font-bold text-lg px-12 py-5 rounded-full hover:bg-white/15 border border-white/10 transition-all duration-300 flex items-center justify-center gap-3 hover-lift text-center"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Features <span className="material-symbols-outlined text-primary">expand_more</span>
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="relative z-10 py-24 px-6 max-w-container-max mx-auto bg-[#faf8ff] border-t border-outline-variant/10"
      >
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase tracking-widest text-[#F99A03] font-bold mb-3">Capabilities</h2>
          <h3 className="text-3xl md:text-5xl font-black text-on-surface">Engineered for Excellence</h3>
          <div className="w-16 h-[2px] bg-primary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="bg-white border border-outline-variant/10 rounded-3xl p-8 hover:bg-primary/[0.01] hover:border-primary/30 transition-all duration-500 group hover-lift shadow-[0_10px_30px_rgba(0,0,0,0.01)]"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined text-2xl">{feat.icon}</span>
              </div>
              <h4 className="text-xl font-bold text-on-surface mb-3">{feat.title}</h4>
              <p className="text-on-surface-variant text-sm leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section
        id="gallery"
        className="relative z-10 py-24 px-6 max-w-container-max mx-auto border-t border-outline-variant/10 bg-[#faf8ff]"
      >
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase tracking-widest text-[#F99A03] font-bold mb-3">Showcase</h2>
          <h3 className="text-3xl md:text-5xl font-black text-on-surface">Visual Presets</h3>
          <div className="w-16 h-[2px] bg-[#F99A03] mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-3xl group border border-outline-variant/10 hover:border-primary/30 transition-all duration-500 shadow-md cursor-pointer bg-white"
            >
              {/* Image Aspect ratio 4:5 for standard photo vibe */}
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-xs uppercase tracking-widest text-[#F99A03] font-bold mb-1">{item.filter}</span>
                <h4 className="text-xl font-bold text-white">{item.title}</h4>
              </div>

              {/* Default corner tag */}
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] text-gray-300 border border-white/10 uppercase tracking-widest font-bold">
                {item.filter}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="relative z-10 py-24 px-6 max-w-container-max mx-auto border-t border-outline-variant/10 pb-32 bg-[#faf8ff]"
      >
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase tracking-widest text-primary font-bold mb-3">Pricing</h2>
          <h3 className="text-3xl md:text-5xl font-black text-on-surface">Choose Your Session</h3>
          <div className="w-16 h-[2px] bg-primary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingTiers.map((tier, idx) => (
            <div
              key={idx}
              className={`relative bg-white border rounded-3xl p-8 hover-lift flex flex-col transition-all duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.02)] ${tier.popular
                ? 'border-primary shadow-[0_20px_40px_rgba(0,65,199,0.05)] ring-1 ring-primary/30'
                : 'border-outline-variant/20'
                }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-on-primary text-[10px] uppercase font-bold tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                  Most Popular
                </div>
              )}

              <h4 className="text-xl font-bold text-on-surface mb-2">{tier.name}</h4>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl md:text-3xl font-black text-on-surface">{tier.price}</span>
              </div>

              <div className="inline-block self-start mb-6 px-3 py-1 rounded-lg bg-[#F99A03]/10 text-[#F99A03] text-xs font-extrabold uppercase tracking-wide">
                {tier.points}
              </div>

              <div className="w-full h-[1px] bg-outline-variant/10 mb-6"></div>

              <ul className="flex-1 space-y-4 mb-8 text-sm text-on-surface-variant">
                {tier.features.map((feat, fidx) => (
                  <li key={fidx} className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={onNext}
                className={`w-full py-4 rounded-xl font-bold transition-all duration-300 ${tier.popular
                  ? 'bg-primary text-on-primary hover:bg-[#F99A03] shadow-[0_8px_20px_rgba(0,65,199,0.2)] hover:shadow-none'
                  : 'bg-surface-variant hover:bg-surface-dim text-on-surface border border-outline-variant/25'
                  }`}
              >
                Select Package
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-[#faf8ff] border-t border-outline-variant/10 py-8 text-center text-on-surface-variant/60 text-sm font-medium">
        <p>© 2026 AIBOX Technologies. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default LandingPage;
