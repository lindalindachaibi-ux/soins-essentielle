import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Soins from "@/components/SoinsAccueil";
import Pause from "@/components/Pause";

import Footer from "@/components/Footer";
import SoinsAccueil from "@/components/SoinsAccueil";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <SoinsAccueil />
        <Pause />
        
      </main>
      <Footer />
    </>
  );
}
