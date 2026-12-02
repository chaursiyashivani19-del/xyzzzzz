import React, { useRef, useState } from 'react';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  strength?: number;
  className?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  variant = 'primary',
  strength = 0.28,
  className = '',
  onClick,
  ...rest
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * strength, y: relY * strength });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    'group relative inline-flex items-center justify-center overflow-hidden transition-all duration-300 ease-out focus:outline-none focus-visible:ring-1 focus-visible:ring-silver';

  const variantStyles = {
    primary:
      'border border-white/25 bg-white/[0.06] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.28em] text-platinum hover:border-white/70 hover:bg-white hover:text-obsidian',
    secondary:
      'border border-white/15 bg-transparent px-6 py-3 text-[11px] font-medium uppercase tracking-[0.26em] text-silver hover:border-silver/60 hover:text-white',
    ghost:
      'px-3 py-2 text-[11px] uppercase tracking-[0.24em] text-silver hover:text-white',
  };

  return (
    <button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...rest}
    >
      <span className="relative z-10 flex items-center gap-3">{children}</span>
    </button>
  );
};
