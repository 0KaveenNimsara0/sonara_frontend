import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, SlidersHorizontal, Sparkles, Layers, Disc3 } from 'lucide-react';
import { EditorialHero } from '../components/hero/EditorialHero';
import { ProductCard } from '../components/common/ProductCard';
import { AudioExperienceSection } from '../components/common/AudioExperienceSection';
import { FaqSection } from '../components/common/FaqSection';
import { PRODUCTS, BRAND_STORY } from '../data/products';
import { getAssetUrl } from '../utils/assetHelper';

export const HomePage: React.FC = () => {
  return (
    <div className="bg-[#101112] min-h-screen text-[#F1F0EA]">
      {/* 1. Hero Composition */}
      <EditorialHero />

      {/* 2. Concise Design Statement with Large Typography */}
      <section className="py-28 border-t border-[#2E3236] bg-[#101112]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#D9F279] block mb-6">
              Acoustic Manifesto
            </span>
            <blockquote className="text-2xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.2] text-[#F1F0EA]">
              “{BRAND_STORY.statement}”
            </blockquote>
            <p className="mt-8 text-base md:text-lg text-[#ADB2B6] leading-relaxed max-w-2xl font-normal">
              Every chamfer, air-port, and planar driver in a SONARA instrument is tuned for uncompromising neutrality. We strip away the unnecessary so that only the raw performance of the artist remains.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Editorial Feature Section: Pairing Product-Detail Imagery with Short Explanations */}
      <section className="py-24 border-t border-[#2E3236] bg-[#1C1E20]/40">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#D9F279] mb-3">
                Architectural Integrity
              </p>
              <h2 className="text-3xl md:text-5xl font-light uppercase tracking-tight text-[#F1F0EA]">
                Engineered from the billet
              </h2>
            </div>
            <p className="text-sm text-[#ADB2B6] max-w-md">
              A breakdown of the materials, acoustic enclosures, and precision mechanical tolerances governing every SONARA assembly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-[#101112] border border-[#2E3236] rounded p-6 flex flex-col justify-between group hover:border-[#ADB2B6]/40 transition-colors">
              <div className="aspect-square w-full rounded overflow-hidden mb-6 bg-[#1C1E20]">
                <img
                  src={getAssetUrl('images/products/sonara-craft-detail.jpg')}
                  alt="Precision knurled hardware detail"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div>
                <div className="flex items-center gap-2 text-[#D9F279] text-xs font-mono mb-2 uppercase">
                  <Disc3 className="w-3.5 h-3.5" />
                  <span>01 / Tactile Controls</span>
                </div>
                <h3 className="text-lg font-medium text-[#F1F0EA] mb-2 uppercase tracking-wide">
                  Knurled Rotary Crown
                </h3>
                <p className="text-xs text-[#ADB2B6] leading-relaxed">
                  Diamond-cut aluminum dials machined to 15-micron precision, offering physical tactile step increments without capacitive misfires.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-[#101112] border border-[#2E3236] rounded p-6 flex flex-col justify-between group hover:border-[#ADB2B6]/40 transition-colors">
              <div className="aspect-square w-full rounded overflow-hidden mb-6 bg-[#1C1E20]">
                <img
                  src={getAssetUrl('images/products/sonara-driver-detail.jpg')}
                  alt="40mm Beryllium transducer driver"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div>
                <div className="flex items-center gap-2 text-[#D9F279] text-xs font-mono mb-2 uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>02 / Transduction</span>
                </div>
                <h3 className="text-lg font-medium text-[#F1F0EA] mb-2 uppercase tracking-wide">
                  Pure Beryllium Dome
                </h3>
                <p className="text-xs text-[#ADB2B6] leading-relaxed">
                  Vapor-deposited pure Beryllium drivers yield the highest stiffness-to-weight ratio in electroacoustics, pushing breakup modes past 42 kHz.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-[#101112] border border-[#2E3236] rounded p-6 flex flex-col justify-between group hover:border-[#ADB2B6]/40 transition-colors">
              <div className="aspect-square w-full rounded overflow-hidden mb-6 bg-[#1C1E20]">
                <img
                  src={getAssetUrl('images/products/sonara-cushion-detail.jpg')}
                  alt="Orthopedic lambskin cushion detail"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div>
                <div className="flex items-center gap-2 text-[#D9F279] text-xs font-mono mb-2 uppercase">
                  <Layers className="w-3.5 h-3.5" />
                  <span>03 / Ergonomics</span>
                </div>
                <h3 className="text-lg font-medium text-[#F1F0EA] mb-2 uppercase tracking-wide">
                  Magnetic Lambskin Seal
                </h3>
                <p className="text-xs text-[#ADB2B6] leading-relaxed">
                  Viscoelastic slow-rebound foam clad in breathable perforated leather adapts to cranial geometry, eliminating low-end acoustic leakage.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Three-Product Collection with Varied Image Scale */}
      <section className="py-24 border-t border-[#2E3236] bg-[#101112]">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col sm:flex-row items-baseline justify-between mb-12 gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#D9F279] mb-2">
                Acoustic Lineage
              </p>
              <h2 className="text-3xl md:text-5xl font-light uppercase tracking-tight text-[#F1F0EA]">
                The Three Instruments
              </h2>
            </div>
            <Link
              to="/collection"
              className="text-xs uppercase tracking-widest text-[#ADB2B6] hover:text-[#D9F279] transition-colors flex items-center gap-2 font-mono"
            >
              <span>View Full Specs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Varied scale grid: Heroic large card on left, two complementary stacked cards on right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Primary Highlight Product: SONARA ONE (7 cols) */}
            <div className="lg:col-span-7">
              <ProductCard
                product={PRODUCTS[0]}
                aspectClass="aspect-[4/3] lg:aspect-[16/11]"
              />
            </div>

            {/* Complementary Products: MASTER and AIR (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <ProductCard
                product={PRODUCTS[1]}
                aspectClass="aspect-[16/9]"
              />
              <ProductCard
                product={PRODUCTS[2]}
                aspectClass="aspect-[16/9]"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 5. Materials Section with Close-up Imagery */}
      <section className="py-24 border-t border-[#2E3236] bg-[#1C1E20]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#D9F279]">
                Authentic Materiality
              </p>
              <h2 className="text-3xl md:text-4xl font-light uppercase tracking-tight text-[#F1F0EA]">
                No plastics. <br />
                No shortcuts.
              </h2>
              <p className="text-sm md:text-base text-[#ADB2B6] leading-relaxed">
                Conventional headphones are designed for planned obsolescence with hollow plastic shells that resonate at unpleasant frequencies. SONARA relies exclusively on dense structural materials: 6000-series structural aluminum, titanium spring alloy, and full-grain natural skins.
              </p>
              <ul className="space-y-3 pt-2 text-xs font-mono text-[#ADB2B6]">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D9F279]" />
                  Aviation 6061-T6 Aluminum CNC Milling
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D9F279]" />
                  Diamond Knurled Tactile Control Surfaces
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D9F279]" />
                  Perforated Breathable Lambskin & Velour
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] rounded overflow-hidden border border-[#2E3236] bg-[#101112]">
                <img
                  src={getAssetUrl('images/products/sonara-craft-detail.jpg')}
                  alt="Aluminum and knurled knob macro"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="aspect-[4/5] rounded overflow-hidden border border-[#2E3236] bg-[#101112] mt-8">
                <img
                  src={getAssetUrl('images/products/sonara-cushion-detail.jpg')}
                  alt="Lambskin cushion and pivot macro"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Listening-Experience Section with User-Controlled Web Audio API Preview */}
      <AudioExperienceSection />

      {/* 7. Comparison Invitation */}
      <section className="py-24 border-t border-[#2E3236] bg-[#101112]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="p-8 sm:p-12 md:p-16 rounded-xl bg-gradient-to-r from-[#1C1E20] to-[#101112] border border-[#2E3236] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#D9F279] block mb-3 flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Engineering Matrix
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-light uppercase tracking-tight text-[#F1F0EA]">
                Compare Acoustic Profiles
              </h3>
              <p className="text-sm text-[#ADB2B6] mt-3 leading-relaxed">
                Evaluate driver geometries, acoustic impedance, harmonic distortion percentages, and isolation levels side-by-side across the entire line.
              </p>
            </div>

            <Link
              to="/compare"
              className="px-8 py-4 bg-[#F1F0EA] hover:bg-[#D9F279] text-[#101112] text-xs uppercase tracking-[0.2em] font-bold rounded transition-colors flex items-center gap-2 shrink-0"
            >
              <span>Launch Comparison Matrix</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. FAQ Accordion */}
      <FaqSection />

    </div>
  );
};
