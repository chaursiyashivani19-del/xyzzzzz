import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Menu, X, ArrowUpRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

const NAV_LINKS = [
  { label: 'STORY', href: '/#story' },
  { label: 'COLLECTION', href: '/#collection' },
  { label: 'NOTES', href: '/#notes' },
  { label: 'ATELIER 3D', href: '/#showcase' },
  { label: 'CAMPAIGN', href: '/#campaign' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount, wishlist, setIsCartOpen } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const [, hash] = href.split('#');
    if (!hash) return;

    e.preventDefault();
    setMobileOpen(false);

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const target = document.getElementById(hash);
        target?.scrollIntoView({ behavior: 'smooth' });
      }, 280);
      return;
    }

    const target = document.getElementById(hash);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#050505]/80 py-3.5 backdrop-blur-xl'
            : 'bg-gradient-to-b from-[#050505]/85 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Desktop Nav Links */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.slice(0, 3).map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="group relative font-mono text-[10px] tracking-[0.26em] text-silver/80 transition-colors hover:text-white"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-white transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center gap-2 text-silver transition-colors hover:text-white lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5 stroke-[1.5]" />
            <span className="font-mono text-[10px] tracking-[0.25em]">MENU</span>
          </button>

          {/* Center: Brand Mark */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex flex-col items-center"
            aria-label="NOCTIVÈRE Home"
          >
            <span className="font-display text-lg font-medium tracking-[0.38em] text-platinum transition-opacity group-hover:opacity-85 sm:text-xl">
              NOCTIVÈRE
            </span>
            <span className="mt-0.5 font-mono text-[8px] tracking-[0.38em] text-ash">
              PARIS · CONCEPT
            </span>
          </Link>

          {/* Right: Remaining Nav + Actions */}
          <div className="flex items-center gap-5 sm:gap-7">
            <nav className="hidden items-center gap-7 lg:flex" aria-label="Secondary Navigation">
              {NAV_LINKS.slice(3).map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  className="group relative font-mono text-[10px] tracking-[0.26em] text-silver/80 transition-colors hover:text-white"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-white transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <a
              href="/#collection"
              onClick={(e) => handleAnchorClick(e, '/#collection')}
              className="relative hidden items-center gap-1.5 text-silver/80 transition-colors hover:text-white sm:inline-flex"
              aria-label={`Saved fragrances (${wishlist.length})`}
              title="Saved Wishlist"
            >
              <Heart className="h-4 w-4 stroke-[1.5]" />
              {wishlist.length > 0 && (
                <span className="font-mono text-[10px] text-platinum">{wishlist.length}</span>
              )}
            </a>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="group inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-[10px] tracking-[0.22em] text-platinum transition-all hover:border-white/50 hover:bg-white/[0.1]"
              aria-label={`Open shopping bag (${cartCount} items)`}
            >
              <ShoppingBag className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>BAG</span>
              <span className="text-ash group-hover:text-platinum">
                ({String(cartCount).padStart(2, '0')})
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#050505]/98 px-6 py-7 backdrop-blur-2xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <span className="font-display text-lg tracking-[0.35em] text-platinum">
                NOCTIVÈRE
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.25em] text-silver hover:text-white"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
                <span>CLOSE</span>
              </button>
            </div>

            <nav className="my-auto flex flex-col gap-5 py-8">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * idx, duration: 0.4 }}
                  className="group flex items-baseline justify-between border-b border-white/[0.06] pb-4"
                >
                  <span className="font-serif text-3xl font-light tracking-wider text-platinum group-hover:text-white">
                    {item.label}
                  </span>
                  <div className="flex items-center gap-2 font-mono text-[10px] text-ash">
                    <span>0{idx + 1}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-white/10 pt-5 font-mono text-[10px] tracking-[0.22em] text-ash">
              <span>PARIS · TOKYO</span>
              <span>CONCEPT EXHIBITION</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
