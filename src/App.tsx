import { LangProvider } from "./i18n/LangContext";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Calculator } from "./components/Calculator";
import { Pickup } from "./components/Pickup";
import { Tracking } from "./components/Tracking";
import { Gallery } from "./components/Gallery";
import { Live } from "./components/Live";
import { Concierge } from "./components/Concierge";
import { Personal } from "./components/Personal";
import { Business } from "./components/Business";
import { Club } from "./components/Club";
import { Eco } from "./components/Eco";
import { Knowledge } from "./components/Knowledge";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <LangProvider>
      <Header />
      <main>
        <Hero />
        <Calculator />
        <Pickup />
        <Tracking />
        <Gallery />
        <Live />
        <Concierge />
        <Personal />
        <Business />
        <Club />
        <Eco />
        <Knowledge />
      </main>
      <Footer />
    </LangProvider>
  );
}
