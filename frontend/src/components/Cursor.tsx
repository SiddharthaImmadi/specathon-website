import { useEffect, useRef } from "react";

export default function Cursor() {
  const wrap = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;

    const move = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    document.addEventListener("mousemove", move);

    const interactive = document.querySelectorAll("a, button, input, textarea, [data-cursor]");
    const grow = () => dot.current?.classList.add("cursor-hover");
    const shrink = () => dot.current?.classList.remove("cursor-hover");
    interactive.forEach((el) => {
      el.addEventListener("mouseenter", grow);
      el.addEventListener("mouseleave", shrink);
    });

    let animation: number;
    const animate = () => {
      currentX += (mouseX - currentX) * 0.2;
      currentY += (mouseY - currentY) * 0.2;
      if (wrap.current) {
        wrap.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      animation = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animation);
      document.removeEventListener("mousemove", move);
      interactive.forEach((el) => {
        el.removeEventListener("mouseenter", grow);
        el.removeEventListener("mouseleave", shrink);
      });
    };
  }, []);

  return (
    <div
      ref={wrap}
      className="pointer-events-none fixed left-0 top-0 z-[9999] will-change-transform"
    >
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
