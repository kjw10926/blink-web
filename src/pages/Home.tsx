import { useState } from "react";
import { LangProvider } from "../i18n";
import Nav from "../components/site/Nav";
import Hero from "../components/site/Hero";
import Features from "../components/site/Features";
import GlassLens from "../components/site/GlassLens";
import Modes from "../components/site/Modes";
import Guide from "../components/site/Guide";
import { DownloadModal, Faq, FinalCta, Footer, Promise as PromiseSection } from "../components/site/Closing";

export default function Home() {
  const [modal, setModal] = useState(false);
  const openModal = () => setModal(true);
  return (
    <LangProvider>
      <div className="min-h-screen bg-ground text-ink">
        <Nav onDownload={openModal} />
        <main>
          <Hero onDownload={openModal} />
          <Features />
          <GlassLens />
          <Modes />
          <PromiseSection />
          <Guide />
          <Faq />
          <FinalCta onDownload={openModal} />
        </main>
        <Footer />
        <DownloadModal open={modal} onClose={() => setModal(false)} />
      </div>
    </LangProvider>
  );
}
