import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Sliders, ShieldCheck } from 'lucide-react';
import { BRAND_STORY } from '../data/products';
import { getAssetUrl } from '../utils/assetHelper';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#101112] min-h-screen text-[#F1F0EA] py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Intro Hero */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#D9F279] block mb-4">
            Design Ethos / Architectural Story
          </span>
          <h1 className="text-4xl sm:text-6xl font-light uppercase tracking-tight text-[#F1F0EA] leading-[1.05]">
            Sound, <br />
            Sculpted from <br />
            First Principles.
          </h1>
          <p className="mt-8 text-base md:text-xl text-[#ADB2B6] font-light leading-relaxed">
            In an industry dominated by molded plastics, aggressive DSP coloring, and artificial product obsolescence, SONARA was founded to establish an enduring architectural alternative.
          </p>
        </div>

        {/* Big Editorial Visual Banner */}
        <div className="w-full aspect-[21/9] rounded-xl overflow-hidden border border-[#2E3236] bg-[#1C1E20] mb-20 relative">
          <img
            src={getAssetUrl('images/products/sonara-lifestyle.jpg')}
            alt="SONARA listening laboratory"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101112] via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-6 left-6 max-w-md">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#D9F279] block mb-1">
              Studio Setup
            </span>
            <p className="text-xs text-[#F1F0EA]">
              Analog signal fidelity meets structural minimalism in the SONARA acoustic listening space.
            </p>
          </div>
        </div>

        {/* Three Core Tenets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-24 border-b border-[#2E3236]">
          {BRAND_STORY.manifesto.map((item, idx) => (
            <div key={idx} className="space-y-4">
              <span className="text-xs font-mono text-[#D9F279] uppercase tracking-wider block">
                0{idx + 1} / Principle
              </span>
              <h3 className="text-2xl font-light uppercase tracking-wide text-[#F1F0EA]">
                {item.heading}
              </h3>
              <p className="text-sm text-[#ADB2B6] leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Detailed Design Narrative */}
        <div className="py-20 max-w-4xl space-y-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-light uppercase tracking-tight text-[#F1F0EA] mb-6">
              The Architecture of Acoustic Mass
            </h2>
            <p className="text-sm md:text-base text-[#ADB2B6] leading-relaxed mb-4">
              Acoustic chambers cannot be treated as passive decorative shells. In any transducer system moving at thousands of cycles per second, mechanical resonance from the chassis feeds back into the air volume, smearing transient attacks and muddying fine harmonic decays.
            </p>
            <p className="text-sm md:text-base text-[#ADB2B6] leading-relaxed">
              By machining our outer shells from solid billets of 6061 aerospace-grade aluminum, we achieve structural rigidity that polymer enclosures cannot match. The physical mass absorbs parasitic resonances before they can enter the ear canal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
            <div className="p-6 bg-[#1C1E20] border border-[#2E3236] rounded">
              <Layers className="w-5 h-5 text-[#D9F279] mb-3" />
              <h4 className="text-sm font-semibold uppercase tracking-wider text-[#F1F0EA] mb-2">
                Modularity by Design
              </h4>
              <p className="text-xs text-[#ADB2B6] leading-relaxed">
                No adhesives are used on wearable surfaces. Cushions dock with high-flux neodymium magnets. Headband pads slide on precision mechanical dovetails for immediate replacement.
              </p>
            </div>

            <div className="p-6 bg-[#1C1E20] border border-[#2E3236] rounded">
              <Sliders className="w-5 h-5 text-[#D9F279] mb-3" />
              <h4 className="text-sm font-semibold uppercase tracking-wider text-[#F1F0EA] mb-2">
                Uncompromising Passivity
              </h4>
              <p className="text-xs text-[#ADB2B6] leading-relaxed">
                We believe exceptional acoustics start at the physical driver diaphragm. We never mask driver acoustic nonlinearities with synthetic DSP distortion algorithms.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="p-12 bg-[#1C1E20] border border-[#2E3236] rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-[#D9F279] text-xs font-mono mb-2 uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>Explore the Product Line</span>
            </div>
            <h3 className="text-2xl font-light uppercase text-[#F1F0EA]">
              Experience SONARA
            </h3>
            <p className="text-xs text-[#ADB2B6] mt-1">
              Discover the full specifications of our closed-back, open-back, and wireless models.
            </p>
          </div>

          <Link
            to="/collection"
            className="px-8 py-4 bg-[#F1F0EA] hover:bg-[#D9F279] text-[#101112] text-xs uppercase tracking-[0.2em] font-bold rounded transition-colors flex items-center gap-2 shrink-0"
          >
            <span>View Collection</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
};
