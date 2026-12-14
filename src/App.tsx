import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ChristmasMenu } from './components/ChristmasMenu';
import { IndividualDishesSection } from './components/IndividualDishesSection';
import { DessertsSection } from './components/DessertsSection';
import { OrderingInformation } from './components/OrderingInformation';
import { ConversionSection } from './components/ConversionSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F0E5] text-[#17261E] overflow-x-clip">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ChristmasMenu />
        <IndividualDishesSection />
        <DessertsSection />
        <OrderingInformation />
        <ConversionSection />
      </main>
      <Footer />
    </div>
  );
}
