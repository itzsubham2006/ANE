import { useEffect, useRef, useState } from "react";
import type { RobotHandle } from "./robot";
import { SERVICES } from "./services";
import "./robot.css";

export default function AneRobot() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const robot = useRef<RobotHandle | null>(null);
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    import("./robot")
      .then(({ createRobot }) => {
        if (cancelled || !canvas.current) return;
        robot.current = createRobot(canvas.current);
        setReady(true);
      })
      .catch((err) => console.warn("Robot unavailable", err));
    return () => {
      cancelled = true;
      robot.current?.destroy();
      robot.current = null;
    };
  }, []);

  useEffect(() => robot.current?.setService(active), [active, ready]);

  useEffect(() => {
    if (picked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % SERVICES.length), 3000);
    return () => window.clearInterval(id);
  }, [picked]);

  const choose = (i: number) => { setActive(i); setPicked(true); };

  return (
    <div className="ane-robot">
      <div className="ane-stage"><canvas ref={canvas} aria-hidden="true" /></div>
      <ul>
        {SERVICES.map((s, i) => (
          <li key={s.short}>
            <button type="button" aria-pressed={i === active}
              onClick={() => choose(i)} onPointerEnter={() => choose(i)} onFocus={() => choose(i)}>
              {s.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
