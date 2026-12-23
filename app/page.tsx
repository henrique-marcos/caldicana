import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import HomeHero from "@/components/home/hero";
import BestSellers from "@/components/home/best-sellers";
import CaneBand from "@/components/home/cane-band";
import Stores from "@/components/home/stores";
import Trailer from "@/components/home/trailer";
import Voices from "@/components/home/voices";
import Insta from "@/components/home/insta";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <HomeHero />
        <BestSellers />
        <CaneBand />
        <div className="pt-20 sm:pt-28">
          <Stores />
        </div>
        <Trailer />
        <div className="pt-0">
          <Voices />
          <Insta />
        </div>
      </main>
      <Footer />
    </>
  );
}
