import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Music2, Cpu, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#101112] border-t border-[#2E3236] pt-16 pb-12 text-sm text-[#ADB2B6]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Concept Disclaimer Alert Banner */}
        <div className="mb-14 p-5 rounded bg-[#1C1E20] border border-[#2E3236] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#D9F279] mt-0.5 shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-wider text-[#F1F0EA] font-medium">
                Fictional Concept Brand & Open-Source Frontend Demonstration
              </p>
              <p className="text-xs text-[#ADB2B6] mt-0.5 leading-relaxed">
                SONARA is an original concept created to showcase high-fidelity product art direction, responsive editorial web design, and accessible React commerce architecture. No real transactions take place.
              </p>
            </div>
          </div>
          <span className="text-[11px] font-mono uppercase text-[#6F767C] px-2.5 py-1 border border-[#2E3236] rounded shrink-0">
            MIT Licensed
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <Link to="/" className="text-xl font-light tracking-[0.28em] text-[#F1F0EA] uppercase block">
              SONARA
            </Link>
            <p className="text-xs text-[#ADB2B6] leading-relaxed">
              Sound, sculpted. Electroacoustic precision instruments machined from solid alloys and tuned for uncompromised sonic fidelity.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="w-2 h-2 rounded-full bg-[#D9F279] animate-pulse" />
              <span className="text-xs text-[#F1F0EA] font-mono">System Online</span>
            </div>
          </div>

          {/* Instruments */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[#F1F0EA] font-semibold mb-4">
              Instruments
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/products/sonara-one" className="hover:text-[#D9F279] transition-colors">
                  SONARA ONE — Closed-Back
                </Link>
              </li>
              <li>
                <Link to="/products/sonara-master" className="hover:text-[#D9F279] transition-colors">
                  SONARA MASTER — Open-Back
                </Link>
              </li>
              <li>
                <Link to="/products/sonara-air" className="hover:text-[#D9F279] transition-colors">
                  SONARA AIR — Lossless Wireless
                </Link>
              </li>
              <li>
                <Link to="/collection" className="hover:text-[#D9F279] transition-colors flex items-center gap-1">
                  Complete Collection <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Architecture */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[#F1F0EA] font-semibold mb-4">
              Architecture
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/compare" className="hover:text-[#D9F279] transition-colors">
                  Acoustic Matrix Comparison
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#D9F279] transition-colors">
                  Design & Acoustic Story
                </Link>
              </li>
              <li>
                <span className="text-[#6F767C] cursor-not-allowed">
                  Beryllium Drivers (Documented)
                </span>
              </li>
              <li>
                <span className="text-[#6F767C] cursor-not-allowed">
                  Planar Magnetic Grilles
                </span>
              </li>
            </ul>
          </div>

          {/* Technology Stack */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[#F1F0EA] font-semibold mb-4">
              Open-Source Stack
            </h4>
            <div className="space-y-2 text-xs text-[#ADB2B6]">
              <div className="flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-[#D9F279]" />
                <span>React 19 + TypeScript 5.8</span>
              </div>
              <div className="flex items-center gap-2">
                <Music2 className="w-3.5 h-3.5 text-[#D9F279]" />
                <span>Web Audio API Synthesizer</span>
              </div>
              <p className="pt-2 text-[11px] text-[#6F767C] leading-normal">
                Designed with zero heavy canvas dependencies. Clean CSS and responsive typography.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#1C1E20] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6F767C]">
          <p>© {new Date().getFullYear()} SONARA Concept Studio. All original code released under the MIT License.</p>
          <div className="flex items-center gap-6">
            <span className="text-[11px] uppercase tracking-wider">Concept Showcase</span>
            <span className="text-[11px] uppercase tracking-wider text-[#ADB2B6]">No Tracking Cookies</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
