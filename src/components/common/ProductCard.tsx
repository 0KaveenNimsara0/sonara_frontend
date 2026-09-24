import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, SlidersHorizontal, Check } from 'lucide-react';
import type { Product } from '../../types/product';
import { useStore } from '../../utils/useStore';

interface ProductCardProps {
  product: Product;
  aspectClass?: string;
  showCompareToggle?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  aspectClass = 'aspect-square',
  showCompareToggle = true,
}) => {
  const { cart, compare } = useStore();
  const isCompared = compare.isComparing(product.id);

  return (
    <div className="group bg-[#1C1E20] border border-[#2E3236] hover:border-[#ADB2B6]/40 rounded transition-all duration-300 flex flex-col justify-between overflow-hidden">
      
      {/* Visual Product Display */}
      <div className={`relative ${aspectClass} bg-[#101112] overflow-hidden flex items-center justify-center p-8`}>
        {/* Subtle hover gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1E20] via-transparent to-transparent opacity-60" />

        <img
          src={product.heroImage}
          alt={product.name}
          className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500 ease-out z-10"
          loading="lazy"
        />

        {/* Category Badge */}
        <div className="absolute top-4 left-4 z-20">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#D9F279] bg-[#1C1E20]/90 border border-[#2E3236] px-2.5 py-1 rounded">
            {product.category}
          </span>
        </div>

        {/* Compare Quick Toggle */}
        {showCompareToggle && (
          <div className="absolute top-4 right-4 z-20">
            <button
              onClick={(e) => {
                e.preventDefault();
                compare.toggleCompare(product.id);
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono uppercase border transition-all ${
                isCompared
                  ? 'bg-[#D9F279] text-[#101112] border-[#D9F279]'
                  : 'bg-[#1C1E20]/80 text-[#ADB2B6] hover:text-[#F1F0EA] border-[#2E3236] hover:border-[#ADB2B6]/40'
              }`}
              title="Add or remove from comparison matrix"
            >
              {isCompared ? <Check className="w-3 h-3" /> : <SlidersHorizontal className="w-3 h-3" />}
              <span>{isCompared ? 'Comparing' : 'Compare'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Card Content & Details */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between mb-2">
            <Link
              to={`/products/${product.slug}`}
              className="text-lg md:text-xl font-light uppercase tracking-wider text-[#F1F0EA] group-hover:text-[#D9F279] transition-colors"
            >
              {product.name}
            </Link>
            <span className="text-base font-mono text-[#F1F0EA]">
              ${product.price}
            </span>
          </div>

          <p className="text-xs text-[#ADB2B6] leading-relaxed line-clamp-2 mb-4">
            {product.description}
          </p>

          {/* Key Specs Ribbon */}
          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-[#6F767C] py-3 border-y border-[#2E3236]">
            <div>
              <span className="text-[#ADB2B6]">DRIVER: </span>
              {product.specifications.transducerSize.split(' ')[0]}
            </div>
            <div>
              <span className="text-[#ADB2B6]">WEIGHT: </span>
              {product.specifications.weight.split(' ')[0]} g
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center justify-between gap-3 pt-2">
          <Link
            to={`/products/${product.slug}`}
            className="text-xs uppercase tracking-widest text-[#ADB2B6] hover:text-[#D9F279] transition-colors flex items-center gap-1 font-medium"
          >
            <span>Explore Specs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={() => cart.addItem(product, product.finishes[0], 1)}
            className="px-4 py-2 bg-[#2E3236] hover:bg-[#D9F279] hover:text-[#101112] text-[#F1F0EA] text-xs uppercase tracking-widest font-mono rounded transition-colors"
          >
            Add to Bag
          </button>
        </div>
      </div>

    </div>
  );
};
