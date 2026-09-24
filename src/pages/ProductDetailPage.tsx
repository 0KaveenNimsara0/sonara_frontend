import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Check, Plus, Minus, ShoppingBag, SlidersHorizontal, Shield, Disc3, Layers } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../utils/useStore';
import { ProductCard } from '../components/common/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { cart, compare } = useStore();
  const [selectedFinishIndex, setSelectedFinishIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return <Navigate to="/404" replace />;
  }

  const activeFinish = product.finishes[selectedFinishIndex] || product.finishes[0];
  const isComparing = compare.isComparing(product.id);

  // When finish changes, update active image to the finish image if available
  const handleFinishChange = (idx: number) => {
    setSelectedFinishIndex(idx);
    setActiveGalleryIndex(0);
  };

  const handleAddToBag = () => {
    cart.addItem(product, activeFinish, quantity);
  };

  // Related products (excluding current)
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id);

  return (
    <div className="bg-[#101112] min-h-screen text-[#F1F0EA] py-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Breadcrumb & Navigation */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            to="/collection"
            className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#ADB2B6] hover:text-[#D9F279] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Collection</span>
          </Link>

          <button
            onClick={() => compare.toggleCompare(product.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono uppercase border transition-all ${
              isComparing
                ? 'bg-[#D9F279] text-[#101112] border-[#D9F279]'
                : 'bg-[#1C1E20] text-[#ADB2B6] hover:text-[#F1F0EA] border-[#2E3236]'
            }`}
          >
            {isComparing ? <Check className="w-3.5 h-3.5" /> : <SlidersHorizontal className="w-3.5 h-3.5" />}
            <span>{isComparing ? 'In Comparison Matrix' : 'Compare Product'}</span>
          </button>
        </div>

        {/* Top Section: Gallery & Primary Buy Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-[#2E3236]">
          
          {/* Left: Product Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto shrink-0 pb-2 md:pb-0">
              {product.gallery.map((imgUrl, idx) => {
                const isActive = idx === activeGalleryIndex;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveGalleryIndex(idx)}
                    className={`w-18 h-18 md:w-20 md:h-20 rounded bg-[#1C1E20] border p-1 transition-all overflow-hidden shrink-0 ${
                      isActive ? 'border-[#D9F279] shadow-md' : 'border-[#2E3236] opacity-70 hover:opacity-100'
                    }`}
                    aria-label={`View image thumbnail ${idx + 1}`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} detail view ${idx + 1}`}
                      className="w-full h-full object-cover rounded"
                    />
                  </button>
                );
              })}
            </div>

            {/* Main Image Display */}
            <div className="flex-1 aspect-square bg-[#1C1E20] border border-[#2E3236] rounded-xl flex items-center justify-center p-8 relative overflow-hidden group">
              <div 
                className="absolute inset-0 bg-radial from-transparent to-[#101112]/40 pointer-events-none"
                aria-hidden="true"
              />
              <img
                src={activeGalleryIndex === 0 ? activeFinish.image : product.gallery[activeGalleryIndex]}
                alt={`${product.name} in ${activeFinish.name}`}
                className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500 ease-out z-10"
              />
              <div className="absolute bottom-4 left-4 z-20">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#D9F279] bg-[#101112]/90 border border-[#2E3236] px-2.5 py-1 rounded">
                  {product.category} Reference
                </span>
              </div>
            </div>

          </div>

          {/* Right: Buy Box & Product Identity */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#D9F279] block mb-2">
                Electroacoustic Masterpiece
              </span>
              <h1 className="text-3xl md:text-5xl font-light uppercase tracking-tight text-[#F1F0EA]">
                {product.name}
              </h1>
              <p className="text-sm font-mono text-[#ADB2B6] mt-1">
                {product.tagline}
              </p>

              {/* Price */}
              <div className="mt-6 flex items-baseline gap-3">
                <span className="text-3xl font-mono text-[#F1F0EA]">
                  ${product.price}
                </span>
                <span className="text-xs font-mono uppercase text-[#6F767C]">
                  {product.currency} / Demonstrational
                </span>
              </div>

              {/* Short Bio */}
              <p className="text-sm text-[#ADB2B6] leading-relaxed mt-6">
                {product.description}
              </p>

              {/* Finish Selector */}
              <div className="mt-8 pt-6 border-t border-[#2E3236]">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs uppercase font-mono tracking-wider text-[#F1F0EA]">
                    Selected Finish
                  </span>
                  <span className="text-xs font-mono text-[#D9F279]">
                    {activeFinish.name}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {product.finishes.map((finish, idx) => {
                    const isSelected = idx === selectedFinishIndex;
                    return (
                      <button
                        key={finish.id}
                        onClick={() => handleFinishChange(idx)}
                        className={`flex items-center gap-3 p-3 rounded border text-left transition-all ${
                          isSelected
                            ? 'bg-[#1C1E20] border-[#D9F279] text-[#F1F0EA]'
                            : 'bg-[#101112] border-[#2E3236] text-[#ADB2B6] hover:border-[#ADB2B6]'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-[#2E3236] shrink-0"
                          style={{ backgroundColor: finish.colorCode }}
                        />
                        <div>
                          <p className="text-xs font-semibold">{finish.name}</p>
                          <p className="text-[10px] text-[#6F767C] font-mono mt-0.5">Matching Asset</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity and Add to Bag */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-4">
                  {/* Quantity */}
                  <div className="flex items-center border border-[#2E3236] rounded bg-[#1C1E20] p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 text-[#ADB2B6] hover:text-[#F1F0EA] transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 text-xs font-mono text-[#F1F0EA]">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 text-[#ADB2B6] hover:text-[#F1F0EA] transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Add Button */}
                  <button
                    onClick={handleAddToBag}
                    className="flex-1 py-4 bg-[#F1F0EA] hover:bg-[#D9F279] text-[#101112] text-xs uppercase tracking-[0.2em] font-bold rounded transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag — ${product.price * quantity}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Reassurance notes */}
            <div className="pt-6 border-t border-[#2E3236] grid grid-cols-2 gap-4 text-xs text-[#ADB2B6]">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#D9F279]" />
                <span>5-Year Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <Disc3 className="w-4 h-4 text-[#D9F279]" />
                <span>Matched Transducers</span>
              </div>
            </div>

          </div>

        </div>

        {/* Detailed Narrative & Technical Highlights */}
        <section className="py-20 border-b border-[#2E3236]">
          <div className="max-w-4xl">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#D9F279] block mb-4">
              Acoustic Architecture
            </span>
            <h2 className="text-2xl md:text-4xl font-light uppercase tracking-tight text-[#F1F0EA] mb-8">
              A deeper dive into the acoustics
            </h2>

            <div className="space-y-6 text-sm md:text-base text-[#ADB2B6] leading-relaxed">
              {product.longDescription.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">
              {product.features.map((feat, idx) => (
                <div key={idx} className="p-6 bg-[#1C1E20] border border-[#2E3236] rounded">
                  <div className="flex items-center gap-2 text-[#D9F279] text-xs font-mono mb-2 uppercase">
                    <Layers className="w-3.5 h-3.5" />
                    <span>SPEC 0{idx + 1}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#F1F0EA] mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-[#ADB2B6] leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Comprehensive Technical Specifications Table */}
        <section className="py-20 border-b border-[#2E3236]">
          <div className="max-w-4xl">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#D9F279] block mb-4">
              Laboratory Measurements
            </span>
            <h2 className="text-2xl md:text-4xl font-light uppercase tracking-tight text-[#F1F0EA] mb-8">
              Technical Specifications
            </h2>

            <div className="divide-y divide-[#2E3236] border-y border-[#2E3236] text-xs sm:text-sm font-mono">
              {Object.entries(product.specifications).map(([key, value]) => {
                const formattedKey = key
                  .replace(/([A-Z])/g, ' $1')
                  .replace(/^./, (str) => str.toUpperCase());

                return (
                  <div key={key} className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <span className="text-[#ADB2B6] uppercase tracking-wider">{formattedKey}</span>
                    <span className="sm:col-span-2 text-[#F1F0EA]">{value}</span>
                  </div>
                );
              })}
            </div>

            <p className="text-[11px] font-mono text-[#6F767C] mt-4">
              * Fictional specifications provided for design demonstration purposes. Measured according to simulated IEC-60268 standards.
            </p>
          </div>
        </section>

        {/* Related Products Section */}
        <section className="py-20">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#D9F279] block mb-2">
                Complementary Instruments
              </span>
              <h2 className="text-2xl md:text-3xl font-light uppercase tracking-tight text-[#F1F0EA]">
                Explore Other Series
              </h2>
            </div>
            <Link
              to="/collection"
              className="text-xs font-mono uppercase tracking-widest text-[#ADB2B6] hover:text-[#D9F279] transition-colors"
            >
              All Models
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};
