import { createRoot } from "react-dom/client";
import { useEffect, useRef } from "react";
import { GameCanvas } from "./HockeyApp";
import { Overlay } from "./Overlay";
import { pauseGame } from "./sim";
import { useGame } from "./store";
import "../styles.css";

// docs/index.html calls this. Archived v0–v3 bundles do not.
window.__hfb = { pause: pauseGame };

const CURSOR_IDLE_MS = 2500;

function Shell() {
  const playing = useGame((s) => s.playing);
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const shell = shellRef.current;
    if (!playing || !shell) {
      shell?.classList.remove("is-cursor-idle");
      return;
    }

    const arm = () => window.setTimeout(() => {
      shell.classList.add("is-cursor-idle");
    }, CURSOR_IDLE_MS);

    let timer = arm();
    const onPointerMove = () => {
      shell.classList.remove("is-cursor-idle");
      window.clearTimeout(timer);
      timer = arm();
    };

    window.addEventListener("pointermove", onPointerMove);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.clearTimeout(timer);
      shell.classList.remove("is-cursor-idle");
    };
  }, [playing]);

  return (
    <div ref={shellRef} className="shell">
      <GameCanvas />
      <Overlay />
    </div>
  );
}

const el = document.getElementById("app");
if (!el) throw new Error("Hockey Fast Break: missing #app");

createRoot(el).render(<Shell />);
