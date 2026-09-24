import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, SlidersHorizontal, Menu, X } from 'lucide-react';
import { useStore } from '../../utils/useStore';

export const Navbar: React.FC = () => {
  const { cart, compare } = useStore();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Collection', path: '/collection' },
    { label: 'Compare', path: '/compare', badge: compare.selectedIds.length > 0 ? compare.selectedIds.length : null },
    { label: 'Design Story', path: '/about' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#101112]/90 backdrop-blur-md border-b border-[#2E3236]/60 transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Left: Minimal SONARA Wordmark */}
        <div className="flex items-center gap-8">
          <Link 
            to="/" 
            className="text-xl md:text-2xl font-light tracking-[0.28em] text-[#F1F0EA] hover:text-[#D9F279] transition-colors uppercase select-none"
            aria-label="SONARA Home"
          >
            SONARA
          </Link>
          <span className="hidden lg:inline-block text-[11px] uppercase tracking-widest text-[#6F767C] border-l border-[#2E3236] pl-6 py-0.5">
            Sound, sculpted.
          </span>
        </div>

        {/* Center / Right: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm tracking-wider uppercase transition-colors relative py-1 ${
                  isActive 
                    ? 'text-[#F1F0EA] font-medium' 
                    : 'text-[#ADB2B6] hover:text-[#F1F0EA]'
                }`}
              >
                {link.label}
                {link.badge && (
                  <span className="ml-1.5 px-1.5 py-0.5 text-[10px] font-mono rounded-full bg-[#1C1E20] border border-[#2E3236] text-[#D9F279]">
                    {link.badge}
                  </span>
                )}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D9F279]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-4">
          {/* Compare shortcut */}
          <Link
            to="/compare"
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-xs uppercase tracking-wider text-[#ADB2B6] hover:text-[#F1F0EA] hover:bg-[#1C1E20] border border-transparent hover:border-[#2E3236] rounded transition-all"
            title="Compare Products"
            aria-label="Compare Products"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#D9F279]" />
            <span>Compare</span>
            {compare.selectedIds.length > 0 && (
              <span className="text-[10px] bg-[#2E3236] text-[#F1F0EA] px-1.5 rounded font-mono">
                {compare.selectedIds.length}
              </span>
            )}
          </Link>

          {/* Bag Trigger */}
          <button
            onClick={() => cart.setIsDrawerOpen(true)}
            className="relative flex items-center gap-2 p-2.5 rounded-full text-[#F1F0EA] hover:bg-[#1C1E20] border border-[#2E3236] hover:border-[#ADB2B6]/40 transition-all focus:outline-none focus:ring-1 focus:ring-[#D9F279]"
            aria-label={`Shopping bag with ${cart.totalCount} items`}
          >
            <ShoppingBag className="w-4 h-4 text-[#F1F0EA]" />
            {cart.totalCount > 0 && (
              <span className="flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold font-mono bg-[#D9F279] text-[#101112] rounded-full">
                {cart.totalCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#ADB2B6] hover:text-[#F1F0EA] focus:outline-none"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#2E3236] bg-[#101112] px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-base uppercase tracking-wider text-[#ADB2B6] hover:text-[#F1F0EA] py-2 border-b border-[#1C1E20]"
            >
              <span>{link.label}</span>
              {link.badge && (
                <span className="px-2 py-0.5 text-xs font-mono rounded bg-[#1C1E20] text-[#D9F279] border border-[#2E3236]">
                  {link.badge}
                </span>
              )}
            </Link>
          ))}
          <div className="pt-2">
            <Link
              to="/collection"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full py-3 text-center text-xs uppercase tracking-widest bg-[#1C1E20] hover:bg-[#2E3236] text-[#F1F0EA] border border-[#2E3236] rounded font-medium"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
