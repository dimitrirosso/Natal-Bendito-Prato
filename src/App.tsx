import { useState } from 'react';
import { DinnerId } from './data/christmasMenu';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ChristmasMenu } from './components/ChristmasMenu';
import { ChristmasKits } from './components/ChristmasKits';
import { DinnerDetails } from './components/DinnerDetails';
import { GuestGuide } from './components/GuestGuide';
import { OrderingInformation } from './components/OrderingInformation';
import { ConversionSection } from './components/ConversionSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedDinnerId, setSelectedDinnerId] = useState<DinnerId>('peru-639');

  const handleInspectDinner = (id: DinnerId) => {
    setSelectedDinnerId(id);
    const detailsEl = document.getElementById('detalhes');
    if (detailsEl) {
      detailsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F0E5] text-[#17261E] overflow-x-clip">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ChristmasMenu onInspectDinner={handleInspectDinner} />
        <ChristmasKits onSelectKit={handleInspectDinner} />
        <DinnerDetails
          selectedId={selectedDinnerId}
          onSelectDinner={setSelectedDinnerId}
        />
        <GuestGuide
          selectedId={selectedDinnerId}
          onSelectDinner={handleInspectDinner}
        />
        <OrderingInformation />
        <ConversionSection />
      </main>
      <Footer />
    </div>
  );
}
