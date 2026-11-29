import { useState } from "react";
import AgeGate from "./components/AgeGate";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Stats from "./components/Stats";
import Timeline from "./components/Timeline";
import Devices from "./components/Devices";
import Liquids from "./components/Liquids";
import Myths from "./components/Myths";
import Safety from "./components/Safety";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

export default function App() {
  const [verified, setVerified] = useState<boolean>(
    () => localStorage.getItem("vc-verified") === "1"
  );

  const handleVerify = () => {
    localStorage.setItem("vc-verified", "1");
    setVerified(true);
  };

  return (
    <div className="min-h-screen bg-void font-body text-mist antialiased">
      {!verified && <AgeGate onVerify={handleVerify} />}
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Timeline />
        <Devices />
        <Liquids />
        <Myths />
        <Safety />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
