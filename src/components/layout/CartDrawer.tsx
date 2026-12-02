import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShieldAlert, CheckCircle2, ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { BottleFallbackCard } from '@/components/three/BottleFallbackCard';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    getFragrance,
  } = useStore();
  const [demoConfirmed, setDemoConfirmed] = useState(false);

  const handleDemoCheckout = () => {
    setDemoConfirmed(true);
    setTimeout(() => {
      clearCart();
    }, 300);
  };

  const handleClose = () => {
    setDemoConfirmed(false);
    setIsCartOpen(false);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[75] bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-[80] flex w-full max-w-md flex-col border-l border-white/10 bg-[#08080a] text-platinum shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <p className="font-mono text-[10px] tracking-[0.28em] text-ash">
                  PRIVATE SELECTION
                </p>
                <h2 className="mt-1 font-serif text-2xl font-light tracking-wide text-white">
                  Acquisition Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-silver transition-colors hover:border-white/50 hover:text-white"
                aria-label="Close bag"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {demoConfirmed ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center border border-white/20 bg-white/[0.04]">
                    <CheckCircle2 className="h-6 w-6 text-platinum" />
                  </div>
                  <p className="font-mono text-[10px] tracking-[0.28em] text-ash">
                    DEMO RESERVATION LOGGED
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-light text-white">
                    Concept Order Preview
                  </h3>
                  <p className="mt-3 max-w-xs text-xs leading-relaxed text-silver/80">
                    No payment was processed and no personal data was transmitted. NOCTIVÈRE is an
                    experimental luxury brand concept awaiting live payment provider configuration.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-7 border border-white/25 px-6 py-3 font-mono text-[10px] tracking-[0.25em] text-platinum transition-colors hover:bg-white hover:text-obsidian"
                  >
                    RETURN TO EXHIBITION
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 h-12 w-[1px] bg-gradient-to-b from-transparent via-white/30 to-transparent" />
                  <p className="font-serif text-xl font-light text-silver">
                    Your selection is currently empty.
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-ash">
                    Explore the four signature Extraits de Parfum to curate your personal olfactory
                    archive.
                  </p>
                </div>
              ) : (
                <ul className="space-y-5">
                  {cart.map((item) => {
                    const fragrance = getFragrance(item.fragranceId);
                    if (!fragrance) return null;

                    return (
                      <li
                        key={item.sku}
                        className="flex gap-4 border-b border-white/[0.08] pb-5"
                      >
                        <div className="flex h-28 w-24 shrink-0 items-center justify-center border border-white/10 bg-[#0d0d10] p-2">
                          <div className="scale-[0.48]">
                            <BottleFallbackCard fragrance={fragrance} size="sm" />
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="font-mono text-[9px] tracking-[0.24em] text-ash">
                                  {fragrance.code} · {item.sizeMl} ML
                                </p>
                                <h3 className="mt-0.5 font-serif text-lg tracking-wide text-white">
                                  {fragrance.name}
                                </h3>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.sku)}
                                className="text-ash transition-colors hover:text-white"
                                aria-label={`Remove ${fragrance.name}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="mt-1 font-mono text-[10px] text-silver/70">
                              {fragrance.concentration}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-white/15 bg-white/[0.02]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.sku, item.quantity - 1)}
                                className="px-2.5 py-1.5 text-silver hover:text-white"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[28px] text-center font-mono text-xs text-white">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.sku, item.quantity + 1)}
                                className="px-2.5 py-1.5 text-silver hover:text-white"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="font-mono text-xs tracking-wider text-platinum">
                              ${(item.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && !demoConfirmed && (
              <div className="border-t border-white/10 bg-[#060608] px-6 py-6">
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-ash">
                  <span>DISCOVERY VIAL (2 ML)</span>
                  <span className="text-silver">COMPLIMENTARY</span>
                </div>
                <div className="mb-5 flex items-baseline justify-between border-t border-white/[0.07] pt-3">
                  <span className="font-mono text-xs tracking-[0.24em] text-silver">
                    SUBTOTAL
                  </span>
                  <span className="font-serif text-2xl font-light text-white">
                    ${subtotal.toLocaleString()}
                  </span>
                </div>

                {/* Clear Demo Notice */}
                <div className="mb-4 flex items-start gap-2.5 border border-white/10 bg-white/[0.03] p-3">
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-silver" />
                  <p className="text-[11px] leading-relaxed text-silver/80">
                    <span className="font-mono uppercase tracking-wider text-white">
                      Demo Mode:
                    </span>{' '}
                    Live payment processing is disabled until a payment provider is configured.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleDemoCheckout}
                  className="flex w-full items-center justify-center gap-3 border border-white/30 bg-white px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-obsidian transition-all hover:bg-silver"
                >
                  <span>PROCEED TO DEMO CHECKOUT</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
