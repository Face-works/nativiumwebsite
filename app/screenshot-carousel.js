"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const screenshots = [
  ["new-tab", "New tab", "Nativium’s dark new tab page with a search field and shortcuts."],
  ["downloads", "Downloads", "The download history page with its search field and empty state."],
  ["history", "History", "Browsing history grouped by date, with search and a sidebar."],
  ["settings", "Settings", "The About Nativium panel in the browser’s settings."],
];

export default function ScreenshotCarousel() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const gesture = useRef(null);
  const wheelTime = useRef(0);
  const count = screenshots.length;
  const move = (direction) => setActive((index) => (index + direction + count) % count);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing || hovered || focused) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % count), 4500);
    return () => window.clearTimeout(timer);
  }, [active, count, focused, hovered, playing]);

  return (
    <section
      className="gallery"
      aria-label="Nativium screenshots"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div
        className="gallery-stage"
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const stage = event.currentTarget;
          const bounds = stage.getBoundingClientRect();
          stage.style.setProperty("--glow-x", `${event.clientX - bounds.left}px`);
          stage.style.setProperty("--glow-y", `${event.clientY - bounds.top}px`);
        }}
        onPointerLeave={(event) => {
          event.currentTarget.style.removeProperty("--glow-x");
          event.currentTarget.style.removeProperty("--glow-y");
        }}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerCancel={() => { gesture.current = null; }}
        onPointerUp={(event) => {
          const start = gesture.current;
          if (start?.id !== event.pointerId) return;
          gesture.current = null;
          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;
          if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? -1 : 1);
        }}
        onWheel={(event) => {
          const dx = event.shiftKey ? event.deltaY || event.deltaX : event.deltaX;
          if (!dx || (!event.shiftKey && Math.abs(dx) <= Math.abs(event.deltaY))) return;
          if (performance.now() - wheelTime.current < 450) return;
          wheelTime.current = performance.now();
          move(dx > 0 ? 1 : -1);
        }}
      >
        {screenshots.map(([file, title, alt], index) => {
          const offset = (index - active + count) % count;
          return (
            <div className="gallery-slide" data-position={offset} aria-hidden={offset !== 0} key={file}>
              <Image src={`/screenshots/${file}.png`} width={1447} height={914} alt={alt}
                draggable={false} unoptimized loading={index === 0 ? "eager" : undefined} />
            </div>
          );
        })}
      </div>
      <div className="gallery-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous screenshot">‹</button>
        <p aria-live={playing && !hovered && !focused ? "off" : "polite"}>{screenshots[active][1]}</p>
        <button type="button" onClick={() => move(1)} aria-label="Next screenshot">›</button>
      </div>
      <div className="gallery-progress" aria-hidden="true">
        {playing && !hovered && !focused && <span key={active} />}
      </div>
    </section>
  );
}
