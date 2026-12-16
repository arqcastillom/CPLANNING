/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { NosotrosSection } from './components/NosotrosSection';
import { PortafolioSection } from './components/PortafolioSection';
import { LaBajaSection } from './components/LaBajaSection';
import { ContactoSection } from './components/ContactoSection';
import { Footer } from './components/Footer';

export default function App() {
  const [prefilledRegion, setPrefilledRegion] = useState<string | undefined>(undefined);
  const [prefilledService, setPrefilledService] = useState<string | undefined>(undefined);
  const [prefilledReference, setPrefilledReference] = useState<string | undefined>(undefined);

  const scrollToContact = () => {
    const el = document.getElementById('contacto');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProjectForQuote = (service: string, projectName: string) => {
    setPrefilledService(service);
    setPrefilledReference(projectName);
    scrollToContact();
  };

  const handleSelectRegionForQuote = (regionName: string) => {
    setPrefilledRegion(regionName);
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#111214]">
      <Navbar onNavigateContact={scrollToContact} />

      <main className="flex-1">
        <NosotrosSection onNavigateContact={scrollToContact} />
        <PortafolioSection onSelectProjectForQuote={handleSelectProjectForQuote} />
        <LaBajaSection onSelectRegionForQuote={handleSelectRegionForQuote} />
        <ContactoSection
          prefilledRegion={prefilledRegion}
          prefilledService={prefilledService}
          prefilledReference={prefilledReference}
        />
      </main>

      <Footer />
    </div>
  );
}
