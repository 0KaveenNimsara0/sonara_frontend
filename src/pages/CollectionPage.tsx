import React, { useState, useMemo } from 'react';
import { Search, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/common/ProductCard';

type CategoryFilter = 'All' | 'Over-Ear' | 'Open-Back' | 'Wireless';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export const CollectionPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const categories: CategoryFilter[] = ['All', 'Over-Ear', 'Open-Back', 'Wireless'];

  // Filter and Sort Pipeline
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category match
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;

      // Search match
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.specifications.acousticDesign.toLowerCase().includes(q) ||
        product.specifications.materials.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      return 0; // featured default
    });
  }, [searchQuery, selectedCategory, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortBy('featured');
  };

  const hasActiveFilters = searchQuery !== '' || selectedCategory !== 'All' || sortBy !== 'featured';

  return (
    <div className="bg-[#101112] min-h-screen text-[#F1F0EA] py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#D9F279] mb-3">
            Portfolio / Sound Instruments
          </p>
          <h1 className="text-4xl md:text-6xl font-light uppercase tracking-tight text-[#F1F0EA]">
            The Collection
          </h1>
          <p className="text-sm md:text-base text-[#ADB2B6] mt-4 leading-relaxed">
            Each headphone architecture is dedicated to a distinct acoustic discipline. Explore individual electroacoustic specifications, driver assemblies, and material compositions.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-[#1C1E20] border border-[#2E3236] rounded-lg p-4 mb-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#ADB2B6] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by model, acoustic design, or material..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#101112] border border-[#2E3236] focus:border-[#D9F279] rounded pl-10 pr-4 py-2.5 text-xs text-[#F1F0EA] placeholder-[#6F767C] focus:outline-none transition-colors font-mono"
            />
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded text-xs uppercase tracking-wider font-mono transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#D9F279] text-[#101112] font-semibold'
                    : 'bg-[#101112] text-[#ADB2B6] hover:text-[#F1F0EA] border border-[#2E3236]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort Selector & Reset */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#ADB2B6]">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#D9F279]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-[#101112] border border-[#2E3236] text-[#F1F0EA] text-xs font-mono rounded px-3 py-2 focus:outline-none focus:border-[#D9F279]"
                aria-label="Sort products"
              >
                <option value="featured">Featured Hierarchy</option>
                <option value="price-asc">Price: Ascending</option>
                <option value="price-desc">Price: Descending</option>
                <option value="name-asc">Alphabetical</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="flex items-center gap-1.5 text-xs text-[#ADB2B6] hover:text-[#D9F279] p-2 transition-colors font-mono"
                title="Reset all filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
          </div>

        </div>

        {/* Results Count & State */}
        <div className="flex items-center justify-between mb-8 text-xs font-mono text-[#6F767C]">
          <span>Showing {filteredProducts.length} of {PRODUCTS.length} instruments</span>
          {hasActiveFilters && (
            <span className="text-[#D9F279]">Filters active</span>
          )}
        </div>

        {/* Products Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 border border-dashed border-[#2E3236] rounded-xl text-center flex flex-col items-center justify-center bg-[#1C1E20]/30">
            <div className="w-16 h-16 rounded-full bg-[#101112] border border-[#2E3236] flex items-center justify-center mb-4 text-[#6F767C]">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-base uppercase tracking-wider font-semibold text-[#F1F0EA] mb-2">
              No matching instruments found
            </h3>
            <p className="text-xs text-[#ADB2B6] max-w-sm mb-6 leading-relaxed">
              We couldn't find any headphones matching "{searchQuery}". Try adjusting your keywords or clearing the category filter.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-2.5 bg-[#D9F279] text-[#101112] text-xs uppercase tracking-widest font-semibold rounded hover:bg-[#E5FAA0] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                aspectClass="aspect-square"
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
