import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import MenuContent from "@/components/menu/menu-content";

export const metadata: Metadata = {
  title: "Menu",
  description: "Pastéis, tapiocas, salgados, porções e caldo de cana. Preços iguais aos do Uber Eats.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="main">
        <MenuContent />
      </main>
      <Footer />
    </>
  );
}
