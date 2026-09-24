import React, { useEffect, useRef } from 'react';
import { X, Trash2, ArrowRight, ShieldCheck, Plus, Minus } from 'lucide-react';
import { useStore } from '../../utils/useStore';
import { Link } from 'react-router-dom';

export const BagDrawer: React.FC = () => {
  const { cart } = useStore();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Accessible keyboard trap for drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!cart.isDrawerOpen) return;
      if (e.key === 'Escape') {
        cart.setIsDrawerOpen(false);
      }
    };

    if (cart.isDrawerOpen) {
      document.body.style.overflow = 'hidden';
      closeButtonRef.current?.focus();
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [cart.isDrawerOpen, cart]);

  if (!cart.isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="bag-drawer-title">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-[#101112]/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={() => cart.setIsDrawerOpen(false)}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div 
          ref={drawerRef}
          className="w-screen max-w-md bg-[#1C1E20] border-l border-[#2E3236] shadow-2xl flex flex-col justify-between"
        >
          {/* Drawer Header */}
          <div className="p-6 border-b border-[#2E3236] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h2 id="bag-drawer-title" className="text-base uppercase tracking-widest font-semibold text-[#F1F0EA]">
                Shopping Bag
              </h2>
              <span className="text-xs font-mono text-[#D9F279] bg-[#101112] border border-[#2E3236] px-2 py-0.5 rounded-full">
                {cart.totalCount} {cart.totalCount === 1 ? 'item' : 'items'}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              onClick={() => cart.setIsDrawerOpen(false)}
              className="p-1.5 rounded-full text-[#ADB2B6] hover:text-[#F1F0EA] hover:bg-[#2E3236] transition-colors focus:outline-none focus:ring-1 focus:ring-[#D9F279]"
              aria-label="Close shopping bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body: Cart Items */}
          <div className="flex-1 overflow-y-auto p-6 divide-y divide-[#2E3236]">
            {cart.items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#101112] border border-[#2E3236] flex items-center justify-center mb-4">
                  <span className="text-2xl text-[#6F767C]">∅</span>
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#F1F0EA] mb-2">
                  Your bag is empty
                </h3>
                <p className="text-xs text-[#ADB2B6] max-w-xs mb-6">
                  Select your acoustic instrument from the SONARA collection to begin.
                </p>
                <Link
                  to="/collection"
                  onClick={() => cart.setIsDrawerOpen(false)}
                  className="px-5 py-2.5 bg-[#F1F0EA] hover:bg-[#D9F279] text-[#101112] text-xs uppercase tracking-widest font-medium rounded transition-colors"
                >
                  Explore Collection
                </Link>
              </div>
            ) : (
              <div className="space-y-6 pt-2">
                {cart.items.map((item) => (
                  <div key={`${item.product.id}-${item.selectedFinish.id}`} className="flex gap-4 pt-4 first:pt-0">
                    {/* Item Thumbnail */}
                    <div className="w-20 h-20 bg-[#101112] rounded border border-[#2E3236] overflow-hidden shrink-0">
                      <img
                        src={item.selectedFinish.image}
                        alt={`${item.product.name} in ${item.selectedFinish.name}`}
                        className="w-full h-full object-cover object-center"
                        loading="lazy"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <Link
                            to={`/products/${item.product.slug}`}
                            onClick={() => cart.setIsDrawerOpen(false)}
                            className="text-sm font-semibold text-[#F1F0EA] hover:text-[#D9F279] transition-colors"
                          >
                            {item.product.name}
                          </Link>
                          <span className="text-sm font-mono text-[#F1F0EA] ml-2">
                            ${item.product.price * item.quantity}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-1.5 mt-1 text-xs text-[#ADB2B6]">
                          <span 
                            className="w-2.5 h-2.5 rounded-full border border-[#2E3236]" 
                            style={{ backgroundColor: item.selectedFinish.colorCode }}
                          />
                          <span>{item.selectedFinish.name}</span>
                        </div>
                      </div>

                      {/* Quantity Controls & Remove */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-[#2E3236] rounded bg-[#101112]">
                          <button
                            onClick={() => cart.updateQuantity(item.product.id, item.selectedFinish.id, item.quantity - 1)}
                            className="p-1 text-[#ADB2B6] hover:text-[#F1F0EA] transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-mono text-[#F1F0EA]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => cart.updateQuantity(item.product.id, item.selectedFinish.id, item.quantity + 1)}
                            className="p-1 text-[#ADB2B6] hover:text-[#F1F0EA] transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          onClick={() => cart.removeItem(item.product.id, item.selectedFinish.id)}
                          className="text-[#6F767C] hover:text-red-400 p-1 transition-colors"
                          aria-label={`Remove ${item.product.name} ${item.selectedFinish.name} from bag`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Drawer Footer & Order Preview */}
          {cart.items.length > 0 && (
            <div className="p-6 border-t border-[#2E3236] bg-[#101112]/50 space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#ADB2B6]">
                  <span>Subtotal</span>
                  <span className="font-mono text-[#F1F0EA]">${cart.subtotal}</span>
                </div>
                <div className="flex justify-between text-[#ADB2B6]">
                  <span>Insured Express Shipping</span>
                  <span className="text-[#D9F279] uppercase font-mono">Complimentary</span>
                </div>
                <div className="flex justify-between text-[#ADB2B6]">
                  <span>Demo Sales Tax (0%)</span>
                  <span className="font-mono">$0.00</span>
                </div>
                <div className="pt-2 border-t border-[#2E3236] flex justify-between text-sm font-semibold text-[#F1F0EA]">
                  <span>Estimated Total</span>
                  <span className="font-mono text-[#D9F279]">${cart.subtotal} USD</span>
                </div>
              </div>

              {/* Demo Notice */}
              <div className="p-3 bg-[#1C1E20] border border-[#2E3236] rounded text-[11px] text-[#ADB2B6] flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D9F279] shrink-0 mt-0.5" />
                <p>
                  <strong>Simulation Only:</strong> This is an open-source concept showcase. Checkout does not charge any credit card or collect sensitive credentials.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  onClick={() => {
                    alert(`[Order Simulation]\n\nYour demonstration order for ${cart.totalCount} item(s) totaling $${cart.subtotal} has been simulated.\n\nThank you for exploring the SONARA design system!`);
                    cart.clearCart();
                    cart.setIsDrawerOpen(false);
                  }}
                  className="w-full py-3 bg-[#D9F279] hover:bg-[#E5FAA0] text-[#101112] text-xs uppercase tracking-widest font-semibold rounded transition-colors flex items-center justify-center gap-1.5 focus:outline-none"
                >
                  <span>Simulate Order</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => cart.clearCart()}
                  className="w-full py-3 bg-[#1C1E20] hover:bg-[#2E3236] text-[#ADB2B6] hover:text-[#F1F0EA] text-xs uppercase tracking-widest border border-[#2E3236] rounded transition-colors"
                >
                  Clear Bag
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
