import { useState } from "react";
import { Header } from "./components/Header";
import { Preloader } from "./components/Preloader";
import { Cursor } from "./motion/Cursor";
import { MotionToggle } from "./motion/MotionToggle";
import { ReadyContext } from "./motion/ready";
import { ScrollProgress } from "./motion/ScrollProgress";
import { useScrollTheme } from "./motion/useScrollTheme";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Differentials } from "./sections/Differentials";
import { Enrollment } from "./sections/Enrollment";
import { Facilities } from "./sections/Facilities";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Modalities } from "./sections/Modalities";
import { Portal } from "./sections/Portal";

export default function App() {
  const [ready, setReady] = useState(false);
  useScrollTheme();

  return (
    <ReadyContext.Provider value={ready}>
      <a
        href="#conteudo"
        className="fixed top-3 left-3 z-[120] -translate-y-[200%] rounded-full bg-brand px-5 py-3 text-sm font-bold text-white transition-transform focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <Preloader onDone={() => setReady(true)} />
      <ScrollProgress />
      <Cursor />
      <MotionToggle />
      <Header />
      <main id="conteudo">
        <Hero />
        <Portal />
        <About />
        <Modalities />
        <Facilities />
        <Differentials />
        <Enrollment />
        <Contact />
      </main>
      <Footer />
    </ReadyContext.Provider>
  );
}
