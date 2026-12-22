/**
 * The grainy chalk texture. Rendered once; headings and sketch strokes use it
 * through `filter: url(#chalk)`.
 */
export function ChalkFilter() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="chalk-filter">
      <defs>
        <filter id="chalk" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={2} seed={4} result="n" />
          <feColorMatrix
            in="n"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -5 3.7"
            result="g"
          />
          <feComposite in="SourceGraphic" in2="g" operator="in" result="c" />
          <feDisplacementMap in="c" in2="n" scale={2.2} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}
