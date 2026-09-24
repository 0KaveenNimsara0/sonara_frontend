import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Disc3, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useStore } from '../../utils/useStore';

export const EditorialHero: React.FC = () => {
  const { cart } = useStore();
  const heroProduct = PRODUCTS[0]; // SONARA ONE
  const [selectedFinishIndex, setSelectedFinishIndex] = useState(0);

  const activeFinish = heroProduct.finishes[selectedFinishIndex] || heroProduct.finishes[0];

  const handleQuickAdd = () => {
    cart.addItem(heroProduct, activeFinish, 1);
  };

  return (
    <section className="relative w-full min-h-[calc(100vh-5rem)] bg-[#101112] overflow-hidden flex flex-col justify-between pt-8 pb-12">
      
      {/* Ambient Radial Spotlight (Accentuates product geometry without loud neon glows) */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] md:w-[900px] md:h-[900px] rounded-full pointer-events-none opacity-40 blur-[140px]"
        style={{
          background: 'radial-gradient(circle, rgba(217, 242, 121, 0.08) 0%, rgba(28, 30, 32, 0.6) 50%, transparent 80%)'
        }}
        aria-hidden="true"
      />

      {/* Main Composition Container */}
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 flex-1 flex flex-col justify-center">
        
        {/* Giant Editorial Headline */}
        <div className="relative text-center md:text-left select-none pointer-events-none">
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-[#D9F279] mb-3 flex items-center justify-center md:justify-start gap-2 relative z-10 pointer-events-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D9F279]" />
            Acoustic Master Series — Model 01
          </p>
          <h1 className="text-[15vw] sm:text-[13vw] md:text-[9.5vw] lg:text-[10vw] font-extrabold uppercase tracking-tighter leading-[0.88]">
            {/* "Sound" stays behind the headphone */}
            <span className="block text-[#F1F0EA] relative z-10">
              Sound
            </span>

            {/* "WITHOUT" is brought to the FRONT of the image with high z-index and crisp warm white/silver typography */}
            <span className="block text-[#ADB2B6] relative z-30 transition-colors drop-shadow-lg">
              Without
            </span>

            {/* "Limits." stays behind the headphone */}
            <span className="block text-[#F1F0EA] relative z-10">
              Limits.
            </span>
          </h1>
        </div>

        {/* Dominant Isolated Headphone Image Overlapping Headline */}
        {/* Layered between Sound/Limits (z-10) and Without (z-30) */}
        {/* Adjusted slightly higher and shifted to the right on desktop, centered and proportional on mobile */}
        <div className="relative md:absolute md:top-[44%] md:-right-2 lg:right-4 xl:right-10 md:-translate-y-1/2 w-full max-w-[280px] sm:max-w-[380px] md:max-w-[480px] lg:max-w-[580px] xl:max-w-[620px] mx-auto md:mx-0 my-4 md:my-0 flex items-center justify-center pointer-events-auto z-20">
          
          {/* Subtle Ground Contact Shadow */}
          <div 
            className="absolute bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-black/80 rounded-full blur-xl pointer-events-none"
            aria-hidden="true"
          />

          <img
            src={activeFinish.image}
            alt={`SONARA ONE Flagship Headphones in ${activeFinish.name}`}
            className="w-full h-auto object-contain transition-all duration-700 ease-out transform hover:scale-[1.02] drop-shadow-2xl"
          />

          {/* Restrained Technical Annotation 01 (Desktop Only) */}
          <div className="hidden lg:flex absolute top-14 -left-12 z-35 flex-col items-start text-left bg-[#1C1E20]/90 border border-[#2E3236] p-3 rounded backdrop-blur-md max-w-[200px] shadow-xl group hover:border-[#D9F279] transition-all">
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#D9F279]">
              <Disc3 className="w-3 h-3 animate-spin" style={{ animationDuration: '8s' }} />
              <span>40mm Transducer</span>
            </div>
            <p className="text-[11px] text-[#F1F0EA] font-medium mt-1">Beryllium Vapor Dome</p>
            <p className="text-[10px] text-[#ADB2B6] mt-0.5">6 Hz – 42 kHz Ultra-Linear Response</p>
            <div className="w-2 h-2 bg-[#D9F279] rounded-full absolute -right-1 top-1/2 -translate-y-1/2 border border-[#101112]" />
          </div>

          {/* Restrained Technical Annotation 02 (Desktop Only) */}
          <div className="hidden lg:flex absolute bottom-16 -right-8 z-30 flex-col items-start text-left bg-[#1C1E20]/90 border border-[#2E3236] p-3 rounded backdrop-blur-md max-w-[190px] shadow-xl group hover:border-[#D9F279] transition-all">
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#ADB2B6]">
              <ShieldCheck className="w-3 h-3 text-[#D9F279]" />
              <span>Acoustic Isolation</span>
            </div>
            <p className="text-[11px] text-[#F1F0EA] font-medium mt-1">Billet Aluminum Chamber</p>
            <p className="text-[10px] text-[#ADB2B6] mt-0.5">28dB Passive Room Attenuation</p>
            <div className="w-2 h-2 bg-[#D9F279] rounded-full absolute -left-1 top-1/2 -translate-y-1/2 border border-[#101112]" />
          </div>

        </div>

        {/* Negative Space Supporting Copy & Controls */}
        <div className="max-w-md mt-6 md:mt-10 relative z-20 space-y-6 text-center md:text-left mx-auto md:mx-0">
          <p className="text-sm md:text-base text-[#ADB2B6] leading-relaxed">
            Milled from solid aerospace alloys. Tuned for microscopic transient precision. 
            Experience reference acoustic reproduction untouched by commercial DSP.
          </p>

          {/* Finish Selectors */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <span className="text-xs uppercase tracking-widest text-[#ADB2B6] font-mono">
              Finish:
            </span>
            <div className="flex items-center gap-2.5 bg-[#1C1E20] p-1.5 rounded-full border border-[#2E3236]">
              {heroProduct.finishes.map((finish, idx) => {
                const isSelected = idx === selectedFinishIndex;
                return (
                  <button
                    key={finish.id}
                    onClick={() => setSelectedFinishIndex(idx)}
                    className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs transition-all ${
                      isSelected 
                        ? 'bg-[#101112] text-[#F1F0EA] border border-[#D9F279]' 
                        : 'text-[#ADB2B6] hover:text-[#F1F0EA] border border-transparent'
                    }`}
                    aria-label={`Select finish ${finish.name}`}
                  >
                    <span 
                      className="w-2.5 h-2.5 rounded-full border border-[#2E3236]"
                      style={{ backgroundColor: finish.colorCode }}
                    />
                    <span className="font-mono text-[11px]">{finish.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-2">
            <Link
              to="/collection"
              className="w-full sm:w-auto px-8 py-4 bg-[#F1F0EA] hover:bg-[#D9F279] text-[#101112] text-xs uppercase tracking-[0.2em] font-bold rounded transition-colors flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={handleQuickAdd}
              className="w-full sm:w-auto px-6 py-4 bg-[#1C1E20] hover:bg-[#2E3236] text-[#F1F0EA] text-xs uppercase tracking-[0.18em] font-medium border border-[#2E3236] hover:border-[#ADB2B6] rounded transition-all"
            >
              Add to Bag — ${heroProduct.price}
            </button>
          </div>

        </div>

      </div>

      {/* Hero Footnote / Specifications Ribbon */}
      <div className="max-w-7xl mx-auto px-6 w-full pt-10 border-t border-[#2E3236]/40 mt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono text-[#6F767C]">
          <div>
            <span className="block text-[#ADB2B6]">DRIVERS</span>
            <span className="text-[#F1F0EA]">40mm Beryllium Planar Hybrid</span>
          </div>
          <div>
            <span className="block text-[#ADB2B6]">IMPEDANCE</span>
            <span className="text-[#F1F0EA]">38 Ohms Reference</span>
          </div>
          <div>
            <span className="block text-[#ADB2B6]">BANDWIDTH</span>
            <span className="text-[#F1F0EA]">6 Hz – 42 kHz</span>
          </div>
          <div>
            <span className="block text-[#ADB2B6]">ENCLOSURE</span>
            <span className="text-[#F1F0EA]">Solid 6000-series Aluminum</span>
          </div>
        </div>
      </div>

    </section>
  );
};
