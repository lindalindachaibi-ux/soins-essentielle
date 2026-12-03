import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Soins from "@/components/Soins";
import Pause from "@/components/Pause";
import Reservation from "@/components/Reservation";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Soins />
        <Pause />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}
