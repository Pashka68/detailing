import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BeforeAfterShowcase } from './components/BeforeAfterShowcase';
import { PriceCalculator, CalculatorSummary } from './components/PriceCalculator';
import { StudioAndProcess } from './components/StudioAndProcess';
import { PortfolioAndReviews } from './components/PortfolioAndReviews';
import { FaqAndLocation } from './components/FaqAndLocation';
import { BookingModal, BookingContext } from './components/BookingModal';
import { Footer } from './components/Footer';
import {
  CALCULATOR_SERVICES,
  PaintConditionId,
  VehicleClassId,
} from './data/detailingData';

export function App() {
  const [vehicleClass, setVehicleClass] = useState<VehicleClassId>('crossover');
  const [paintCondition, setPaintCondition] = useState<PaintConditionId>('new');
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'ppf-front',
    'ceramic-9h',
  ]);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingContext, setBookingContext] = useState<BookingContext>({
    source: 'general',
  });

  const openGeneralBooking = () => {
    setBookingContext({ source: 'general' });
    setBookingOpen(true);
  };

  const handleSelectServiceFromCard = (calculatorIds: string[]) => {
    setSelectedIds((prev) => {
      let next = [...prev];
      for (const id of calculatorIds) {
        const target = CALCULATOR_SERVICES.find((s) => s.id === id);
        if (!target) continue;
        if (target.exclusiveGroup) {
          const groupIds = CALCULATOR_SERVICES.filter(
            (s) => s.exclusiveGroup === target.exclusiveGroup
          ).map((s) => s.id);
          next = next.filter((existing) => !groupIds.includes(existing));
        }
        if (!next.includes(id)) {
          next.push(id);
        }
      }
      return next;
    });

    const el = document.getElementById('calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookWithSummary = (summary: CalculatorSummary) => {
    setBookingContext({
      source: 'calculator',
      summary,
    });
    setBookingOpen(true);
  };

  const handleRequestSimilarProject = (projectTitle: string, priceByn: number) => {
    setBookingContext({
      source: 'project',
      projectNote: projectTitle,
      projectPriceByn: priceByn,
    });
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-[#F4F5F7]">
      <Navbar onOpenBooking={openGeneralBooking} />

      <main>
        <Hero onOpenBooking={openGeneralBooking} />

        <ServicesSection
          onSelectServiceForCalculator={handleSelectServiceFromCard}
        />

        <BeforeAfterShowcase />

        <PriceCalculator
          vehicleClass={vehicleClass}
          setVehicleClass={setVehicleClass}
          paintCondition={paintCondition}
          setPaintCondition={setPaintCondition}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          onBookWithSummary={handleBookWithSummary}
        />

        <StudioAndProcess />

        <PortfolioAndReviews onRequestSimilar={handleRequestSimilarProject} />

        <FaqAndLocation onOpenBooking={openGeneralBooking} />
      </main>

      <Footer />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        context={bookingContext}
      />
    </div>
  );
}

export default App;
