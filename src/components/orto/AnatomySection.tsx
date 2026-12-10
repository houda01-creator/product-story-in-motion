import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { anatomyParts, anatomyState } from "@/lib/anatomy";
import type { AnatomyPalette } from "./AnatomyScene";
import cushionPhoto from "@/assets/orto/chaise-bois.jpg.asset.json";

const AnatomyScene = lazy(() => import("./AnatomyScene"));

function StaticCushion() {
  return <img src={cushionPhoto.url} alt="Le coussin ORTO sur une chaise" className="h-full w-full object-contain" />;
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  override render() { return this.state.failed ? <StaticCushion /> : this.props.children; }
}

export function AnatomySection() {
  const section = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [palette, setPalette] = useState<AnatomyPalette | null>(null);
  const [ready, setReady] = useState(false);
  const [near, setNear] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const signalReady = useCallback(() => setReady(true), []);
  const active = anatomyState(progress).active;

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    const token = (name: string) => {
      const canvas = document.createElement("canvas");
      canvas.width = 1; canvas.height = 1;
      const ctx = canvas.getContext("2d");
      if (!ctx) return styles.getPropertyValue(name).trim();
      ctx.fillStyle = styles.getPropertyValue(name).trim();
      ctx.fillRect(0, 0, 1, 1);
      const pixel = ctx.getImageData(0, 0, 1, 1).data;
      return `rgb(${pixel[0]}, ${pixel[1]}, ${pixel[2]})`;
    };
    setPalette({ fabric: token("--anatomy-fabric"), weave: token("--anatomy-weave"), foam: token("--anatomy-foam"), air: token("--anatomy-air"), valve: token("--anatomy-valve"), accent: token("--primary") });
    const element = section.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry?.isIntersecting) setNear(true); }, { rootMargin: "400px" });
    observer.observe(element);
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect();
        const travel = rect.height - (window.innerHeight - 64);
        setProgress(Math.max(0, Math.min(1, (64 - rect.top) / Math.max(1, travel))));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { observer.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  return <section id="sous-la-housse" ref={section} className="anatomy-section border-y border-border bg-background" aria-label="Anatomie du coussin ORTO">
    <div className="anatomy-sticky">
      <div className="anatomy-heading">
        <span className="section-label">Sous la housse</span>
        <h2 className="section-title">Le confort, pièce par pièce.</h2>
      </div>
      <div className="anatomy-view" data-scene-ready={ready ? "true" : undefined} data-progress={progress.toFixed(3)} aria-label="Vue 3D interactive du coussin ORTO">
        <ClientOnly fallback={<StaticCushion />}>
          <SceneBoundary>
            <Suspense fallback={<StaticCushion />}>
              {palette && near ? <AnatomyScene progress={progress} palette={palette} resetKey={resetKey} onReady={signalReady} /> : <StaticCushion />}
            </Suspense>
          </SceneBoundary>
        </ClientOnly>
        <Button variant="outline" size="icon" className="anatomy-reset rounded-full bg-background/90" aria-label="Réinitialiser la vue 3D" title="Réinitialiser la vue" onClick={() => setResetKey(key => key + 1)}><RotateCcw size={18} /></Button>
      </div>
      <ol className="anatomy-parts">
        {anatomyParts.map((part, index) => <li key={part.title} className={`anatomy-part ${active === index ? "is-active" : ""}`} aria-current={active === index ? "step" : undefined}>
          <span className="anatomy-number">0{index + 1}</span>
          <div><h3>{part.title}</h3><p>{part.text}</p><span className="anatomy-detail">{part.detail}</span></div>
        </li>)}
      </ol>
      <div className="anatomy-footer"><span>{active === -1 ? "ORTO · Tout se remet en place." : anatomyParts[active]?.detail}</span><progress max={1} value={progress} aria-label="Progression de l’anatomie du coussin" /></div>
    </div>
  </section>;
}
