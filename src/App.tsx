/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BenefitsSection } from './components/BenefitsSection';
import { FeaturedPassSection } from './components/FeaturedPassSection';
import { CatalogSection } from './components/CatalogSection';
import { AboutAndProofSection } from './components/AboutAndProofSection';
import { ConversionHub, type ConversionMode } from './components/ConversionHub';
import { Footer } from './components/Footer';
import type { CatalogOffering, RoutePreview } from './data/avioqenData';

export default function App() {
  const [conversionMode, setConversionMode] = useState<ConversionMode>('registrar');
  const [selectedProductId, setSelectedProductId] = useState<string>('pase-inaugural');
  const [selectedRouteId, setSelectedRouteId] = useState<string>('bog-ctg');

  const scrollToConversion = useCallback((mode: ConversionMode) => {
    setConversionMode(mode);
    const element = document.getElementById('conversion');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBuyRoute = useCallback(
    (route: RoutePreview) => {
      setSelectedRouteId(route.id);
      if (route.scope === 'internacional') {
        const isLongHaul = ['bog-mad', 'bog-cdg', 'bog-gig'].includes(route.id);
        setSelectedProductId(isLongHaul ? 'ticket-turismo-europa-sur' : 'ticket-turismo-caribe-usa');
      } else {
        setSelectedProductId('ticket-nacional-esencial');
      }
      scrollToConversion('comprar');
    },
    [scrollToConversion]
  );

  const handleBuyFeatured = useCallback(() => {
    setSelectedProductId('pase-inaugural');
    setSelectedRouteId('bog-ctg');
    scrollToConversion('comprar');
  }, [scrollToConversion]);

  const handleSelectOffering = useCallback(
    (offering: CatalogOffering) => {
      setSelectedProductId(offering.id);
      if (offering.defaultRouteId) {
        setSelectedRouteId(offering.defaultRouteId);
      }
      scrollToConversion('comprar');
    },
    [scrollToConversion]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F2736]">
      <Header onRegisterClick={() => scrollToConversion('registrar')} />

      <main className="flex-1">
        <HeroSection
          onRegisterClick={() => scrollToConversion('registrar')}
          onBuyRouteClick={handleBuyRoute}
        />

        <BenefitsSection />

        <FeaturedPassSection
          onBuyFeatured={handleBuyFeatured}
          onRegisterEvent={() => scrollToConversion('registrar')}
        />

        <CatalogSection onSelectOffering={handleSelectOffering} />

        <AboutAndProofSection />

        <ConversionHub
          mode={conversionMode}
          onModeChange={setConversionMode}
          preselectedProductId={selectedProductId}
          preselectedRouteId={selectedRouteId}
        />
      </main>

      <Footer />
    </div>
  );
}
