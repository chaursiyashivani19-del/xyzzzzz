import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { FRAGRANCES } from '@/data/fragrances';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!valid) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus('success');
    setErrorMsg('');
    setEmail('');
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#050505] px-5 pb-12 pt-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        {/* Top editorial grid */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/[0.08] pb-16 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <span className="font-display text-2xl tracking-[0.38em] text-white">
              NOCTIVÈRE
            </span>
            <p className="mt-4 max-w-sm font-serif text-lg font-light leading-relaxed text-silver/80">
              An experimental haute parfumerie concept exploring the intersection of obsidian glass,
              chilled metal, and nocturnal botanicals.
            </p>
            <p className="mt-5 font-mono text-[10px] tracking-[0.24em] text-ash">
              CONCEPT DIGITAL EXHIBITION · FICTIONAL BRAND ARCHIVE
            </p>
          </div>

          {/* Collection links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] tracking-[0.28em] text-ash">ARCHIVE</h3>
            <ul className="mt-5 space-y-3">
              {FRAGRANCES.map((f) => (
                <li key={f.id}>
                  <Link
                    to={`/fragrance/${f.slug}`}
                    className="group inline-flex items-center gap-1.5 text-xs tracking-wider text-silver/80 transition-colors hover:text-white"
                  >
                    <span>{f.name}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Atelier contact */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] tracking-[0.28em] text-ash">ATELIERS</h3>
            <ul className="mt-5 space-y-4 text-xs leading-relaxed text-silver/80">
              <li>
                <span className="block font-mono text-[10px] text-white">PARIS (CONCEPT)</span>
                14 Rue de Turenne, 75004
              </li>
              <li>
                <span className="block font-mono text-[10px] text-white">TOKYO (CONCEPT)</span>
                Minami-Aoyama 5-Chome
              </li>
              <li>
                <a
                  href="mailto:concierge@noctivere-concept.example"
                  className="font-mono text-[10px] text-silver underline decoration-white/20 underline-offset-4 hover:text-white"
                >
                  concierge@noctivere-concept.example
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10px] tracking-[0.28em] text-ash">
              PRIVATE DISPATCH
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-silver/75">
              Receive seasonal olfactory essays and limited vessel edition announcements.
            </p>
            <form onSubmit={handleNewsletterSubmit} noValidate className="mt-5">
              <div className="flex border border-white/20 bg-white/[0.02] focus-within:border-white/60">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="ENTER EMAIL"
                  className="w-full bg-transparent px-4 py-3 font-mono text-[11px] tracking-wider text-white placeholder:text-ash focus:outline-none"
                />
                <button
                  type="submit"
                  className="border-l border-white/20 px-4 font-mono text-[10px] tracking-[0.24em] text-platinum transition-colors hover:bg-white hover:text-obsidian"
                >
                  JOIN
                </button>
              </div>
              {status === 'error' && (
                <p className="mt-2 font-mono text-[10px] text-silver" role="alert">
                  {errorMsg}
                </p>
              )}
              {status === 'success' && (
                <p
                  className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] text-platinum"
                  role="status"
                >
                  <Check className="h-3 w-3" />
                  <span>DISPATCH REGISTERED (DEMO)</span>
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 font-mono text-[10px] tracking-[0.22em] text-ash sm:flex-row sm:items-center">
          <p>© 2026 NOCTIVÈRE PARFUMS — CONCEPTUAL E-COMMERCE PROJECT</p>
          <div className="flex items-center gap-6">
            <a href="#hero" className="hover:text-white">
              INSTAGRAM
            </a>
            <a href="#hero" className="hover:text-white">
              ARE.NA
            </a>
            <a href="#hero" className="hover:text-white">
              EDITORIAL ARCHIVE
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
