import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import LocationsContent from "@/components/pages/locations-content";

export const metadata: Metadata = {
  title: "Lojas",
  description: "Águeda e Aveiro. Horários, moradas e como chegar.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="main">
        <LocationsContent />
      </main>
      <Footer />
    </>
  );
}
