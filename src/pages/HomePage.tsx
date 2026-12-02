import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { HeroSection } from '@/components/sections/HeroSection';
import { BrandStorySection } from '@/components/sections/BrandStorySection';
import { SignatureCollectionSection } from '@/components/sections/SignatureCollectionSection';
import { IngredientsSection } from '@/components/sections/IngredientsSection';
import { ImmersiveShowcaseSection } from '@/components/sections/ImmersiveShowcaseSection';
import { CampaignSection } from '@/components/sections/CampaignSection';

export const HomePage: React.FC = () => {
  useEffect(() => {
    document.title = 'NOCTIVÈRE — Haute Parfumerie & Sculptural 3D Fragrance Concept';
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#050505]"
    >
      <HeroSection />
      <BrandStorySection />
      <SignatureCollectionSection />
      <IngredientsSection />
      <ImmersiveShowcaseSection />
      <CampaignSection />
    </motion.main>
  );
};
