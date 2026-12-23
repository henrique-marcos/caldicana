import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContactContent from "@/components/pages/contact-content";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Fala com a Caldicana.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="main">
        <ContactContent />
      </main>
      <Footer />
    </>
  );
}
