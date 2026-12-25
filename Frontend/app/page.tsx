"use client";

import { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import Preloader from "@/src/components/Preloader";
import Navbar from "@/src/components/Navbar";
import HeroSection from "@/src/components/HeroSection";
import BrandIntroduction from "@/src/components/BrandIntroduction";
import FeaturedFood from "@/src/components/FeaturedFood";
import PromotionalSection from "@/src/components/PromotionalSection";
import DeliverySection from "@/src/components/DeliverySection";
import LocationSection from "@/src/components/LocationSection";
import FinalCTA from "@/src/components/FinalCTA";
import Footer from "@/src/components/Footer";
import QuickOrderModal from "@/src/components/QuickOrderModal";
import TrackOrderModal from "@/src/components/TrackOrderModal";

export default function Home() {
  const [heroReady, setHeroReady] = useState(false);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedOrderItem, setSelectedOrderItem] = useState<string | null>(
    null
  );
  const [trackModalOpen, setTrackModalOpen] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleOpenOrder = (item: string | null = null) => {
    setSelectedOrderItem(item);
    setOrderModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Minimal ~1.8s Initial Load Brand Preloader */}
      <Preloader onComplete={handlePreloaderComplete} />

      <div className="relative min-h-screen flex flex-col bg-[#FFF8EE]">
        <Navbar
          onOpenOrder={handleOpenOrder}
          onOpenTrack={() => setTrackModalOpen(true)}
        />

        <main className="flex-1">
          <HeroSection onOpenOrder={handleOpenOrder} isLoaded={heroReady} />
          <BrandIntroduction />
          <FeaturedFood onOpenOrder={handleOpenOrder} />
          <PromotionalSection onOpenOrder={handleOpenOrder} />
          <DeliverySection />
          <LocationSection />
          <FinalCTA onOpenOrder={handleOpenOrder} />
        </main>

        <Footer />

        <QuickOrderModal
          isOpen={orderModalOpen}
          selectedItem={selectedOrderItem}
          onClose={() => setOrderModalOpen(false)}
        />

        <TrackOrderModal
          isOpen={trackModalOpen}
          onClose={() => setTrackModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
