import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

const THRESHOLD = 0.12;

type SketchProps = {
  /** The SVG source, imported with `?raw`. It comes from our own design files. */
  svg: string;
  className?: string;
  /** Draw the strokes one by one when the sketch scrolls into view. */
  draw?: boolean;
};

/**
 * Inlines a chalk sketch so it keeps the page font and the chalk filter.
 * The sketch is fully drawn by default: the `go` class only replays the
 * strokes, once, when at least 12% of it is on screen.
 */
export function Sketch({ svg, className, draw = true }: SketchProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawing, setDrawing] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !draw || prefersReducedMotion() || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const strokes = el.querySelectorAll<SVGPathElement>('path[pathLength]');
        const gap = Math.min(60, 1800 / strokes.length);
        strokes.forEach((stroke, i) => {
          stroke.style.animationDelay = `${Math.round(i * gap)}ms`;
        });
        setDrawing(true);
      },
      { threshold: THRESHOLD },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [draw]);

  const classes = ['sketch', className, drawing && 'go'].filter(Boolean).join(' ');
  return <div ref={ref} className={classes} dangerouslySetInnerHTML={{ __html: svg }} />;
}
