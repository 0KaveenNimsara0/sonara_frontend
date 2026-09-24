import React from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, ArrowRight, ShieldAlert } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../utils/useStore';

export const ComparePage: React.FC = () => {
  const { compare, cart } = useStore();

  const selectedProducts = PRODUCTS.filter((p) =>
    compare.selectedIds.includes(p.id)
  );

  const availableToAdd = PRODUCTS.filter(
    (p) => !compare.selectedIds.includes(p.id)
  );

  const specKeys: { key: keyof typeof PRODUCTS[0]['specifications']; label: string }[] = [
    { key: 'acousticDesign', label: 'Acoustic Enclosure' },
    { key: 'transducerType', label: 'Transducer Architecture' },
    { key: 'transducerSize', label: 'Driver Caliber' },
    { key: 'frequencyResponse', label: 'Frequency Response' },
    { key: 'totalHarmonicDistortion', label: 'Total Harmonic Distortion (THD)' },
    { key: 'impedance', label: 'Nominal Impedance' },
    { key: 'sensitivity', label: 'Sensitivity / Efficiency' },
    { key: 'weight', label: 'Weight' },
    { key: 'batteryLife', label: 'Power & Endurance' },
    { key: 'connectivity', label: 'Audio Interconnect' },
    { key: 'materials', label: 'Materials & Finish' },
  ];

  return (
    <div className="bg-[#101112] min-h-screen text-[#F1F0EA] py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#D9F279] mb-3">
              Acoustic Matrix / Side-by-Side Analysis
            </p>
            <h1 className="text-3xl md:text-5xl font-light uppercase tracking-tight text-[#F1F0EA]">
              Compare Instruments
            </h1>
            <p className="text-sm text-[#ADB2B6] mt-3 max-w-xl">
              Compare acoustic properties, transducer engineering, and mechanical specifications across up to three SONARA models.
            </p>
          </div>

          {selectedProducts.length > 0 && (
            <button
              onClick={() => compare.clearCompare()}
              className="text-xs font-mono uppercase tracking-wider text-[#ADB2B6] hover:text-[#D9F279] px-3 py-2 border border-[#2E3236] rounded hover:border-[#D9F279] transition-all self-start md:self-auto"
            >
              Clear Comparison
            </button>
          )}
        </div>

        {/* Selected Counter & Selector drawer */}
        {selectedProducts.length < 3 && availableToAdd.length > 0 && (
          <div className="p-4 mb-8 bg-[#1C1E20] border border-[#2E3236] rounded flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#ADB2B6] font-mono">
              Add model to matrix ({selectedProducts.length}/3 selected):
            </span>
            <div className="flex flex-wrap gap-2">
              {availableToAdd.map((p) => (
                <button
                  key={p.id}
                  onClick={() => compare.toggleCompare(p.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#101112] border border-[#2E3236] hover:border-[#D9F279] text-xs font-mono text-[#F1F0EA] transition-all"
                >
                  <Plus className="w-3.5 h-3.5 text-[#D9F279]" />
                  <span>{p.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {selectedProducts.length === 0 ? (
          <div className="py-24 border border-dashed border-[#2E3236] rounded-xl text-center flex flex-col items-center justify-center bg-[#1C1E20]/20">
            <ShieldAlert className="w-12 h-12 text-[#6F767C] mb-4" />
            <h3 className="text-base uppercase tracking-wider font-semibold text-[#F1F0EA] mb-2">
              No instruments selected for comparison
            </h3>
            <p className="text-xs text-[#ADB2B6] max-w-md mb-6 leading-relaxed">
              Select at least two models to analyze frequency responses, enclosure impedances, and structural materials.
            </p>
            <div className="flex gap-3">
              {PRODUCTS.slice(0, 2).map((p) => (
                <button
                  key={p.id}
                  onClick={() => compare.toggleCompare(p.id)}
                  className="px-4 py-2 bg-[#D9F279] text-[#101112] text-xs uppercase tracking-widest font-semibold rounded hover:bg-[#E5FAA0] transition-colors"
                >
                  Add {p.name}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Mobile Horizontal Scroll Hint */}
            <div className="md:hidden flex items-center justify-between text-[11px] font-mono text-[#ADB2B6] mb-3 px-1">
              <span>Swipe horizontally to compare models</span>
              <span className="text-[#D9F279]">← Scroll →</span>
            </div>

            {/* Responsive Comparison Table / Matrix */}
            <div className="overflow-x-auto pb-6 -mx-6 px-6 sm:mx-0 sm:px-0">
            <table className="w-full border-collapse border border-[#2E3236] min-w-[700px]">
              
              {/* Product Header Row */}
              <thead>
                <tr className="bg-[#1C1E20] border-b border-[#2E3236]">
                  <th className="p-6 text-left w-1/4 font-mono text-xs uppercase text-[#6F767C] tracking-wider align-top">
                    Instrument
                  </th>
                  {selectedProducts.map((p) => (
                    <th key={p.id} className="p-6 text-left w-1/3 align-top border-l border-[#2E3236]">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <span className="text-[10px] font-mono uppercase text-[#D9F279] tracking-widest block mb-1">
                            {p.category}
                          </span>
                          <Link
                            to={`/products/${p.slug}`}
                            className="text-lg font-light uppercase tracking-wider text-[#F1F0EA] hover:text-[#D9F279] transition-colors block"
                          >
                            {p.name}
                          </Link>
                          <span className="text-sm font-mono text-[#ADB2B6] block mt-1">
                            ${p.price} USD
                          </span>
                        </div>
                        <button
                          onClick={() => compare.removeCompare(p.id)}
                          className="p-1.5 rounded-full text-[#6F767C] hover:text-red-400 hover:bg-[#101112] transition-colors"
                          aria-label={`Remove ${p.name} from comparison`}
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Product Thumbnail */}
                      <div className="aspect-square w-full max-w-[200px] mx-auto bg-[#101112] rounded border border-[#2E3236] p-4 mb-4 flex items-center justify-center">
                        <img
                          src={p.heroImage}
                          alt={p.name}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      {/* Add to bag from comparison */}
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={() => cart.addItem(p, p.finishes[0], 1)}
                          className="w-full py-2.5 bg-[#F1F0EA] hover:bg-[#D9F279] text-[#101112] text-xs uppercase tracking-widest font-mono font-medium rounded transition-colors"
                        >
                          Add to Bag
                        </button>
                        <Link
                          to={`/products/${p.slug}`}
                          className="text-center text-xs font-mono uppercase text-[#ADB2B6] hover:text-[#F1F0EA] py-1 transition-colors flex items-center justify-center gap-1"
                        >
                          <span>Full Overview</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Specification Rows */}
              <tbody className="divide-y divide-[#2E3236] text-xs font-mono">
                {specKeys.map(({ key, label }) => (
                  <tr key={key} className="hover:bg-[#1C1E20]/30 transition-colors">
                    <td className="p-4 font-semibold text-[#ADB2B6] bg-[#101112] uppercase tracking-wider">
                      {label}
                    </td>
                    {selectedProducts.map((p) => (
                      <td key={p.id} className="p-4 border-l border-[#2E3236] text-[#F1F0EA] leading-relaxed">
                        {p.specifications[key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </>
      )}

      </div>
    </div>
  );
};
