import HeroSection from '@/components/HeroSection';
import HighlightSection from '@/components/HighlightSection';
import AboutSection from '@/components/AboutSection';
import ComparisonSection from '@/components/ComparisonSection';
import BenefitsSection from '@/components/BenefitsSection';
import PricingSection from '@/components/PricingSection';
import ResourcesSection from '@/components/ResourcesSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden bg-white">
      {/* 1. Topo: Navbar e Hero */}
      <HeroSection />

      {/* 2. Destaque (Homem de terno) */}
      <HighlightSection />

      {/* 3. Missão, Visão e Valores */}
      <AboutSection />

      {/* 4. Comparativo (Sem vs Com Altivuz) */}
      <ComparisonSection />

      {/* 5. Benefícios (Grid azul claro) */}
      <BenefitsSection />

      {/* 6. Planos (Agora com 3 cards) */}
      <PricingSection />

      {/* 7. Recursos e Footer */}
      <div className="bg-[#001D3D]"> {/* Wrapper escuro para conectar visualmente */}
        <ResourcesSection />
        <Footer />
      </div>
    </main>
  );
}