import { useEffect, useRef } from "react";
import { onScrollFrame } from "./scroll";

/** Barra fina no topo mostrando quanto da página já foi percorrido. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(
    () =>
      onScrollFrame((y) => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.scale = `${max > 0 ? y / max : 0} 1`;
      }),
    [],
  );
  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[70] h-[3px]">
      <div ref={bar} className="h-full origin-left bg-linear-to-r from-brand via-brand to-gold" style={{ scale: "0 1" }} />
    </div>
  );
}
