import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import EventsContent from "@/components/pages/events-content";

export const metadata: Metadata = {
  title: "Eventos",
  description: "Contrata o trailer da Caldicana para o teu evento.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="main">
        <EventsContent />
      </main>
      <Footer />
    </>
  );
}
