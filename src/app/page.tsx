import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Problema } from "@/components/Problema";
import { ComoFunciona } from "@/components/ComoFunciona";
import { QueHace } from "@/components/QueHace";
import { Demo } from "@/components/Demo";
import { ParaQuien } from "@/components/ParaQuien";
import { Cierre } from "@/components/Cierre";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <Problema />
        <ComoFunciona />
        <QueHace />
        <Demo />
        <ParaQuien />
        <Cierre />
      </main>
      <Footer />
    </>
  );
}
