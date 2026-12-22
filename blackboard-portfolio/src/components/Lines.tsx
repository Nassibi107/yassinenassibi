import { Fragment } from 'react';

/** Writes each string on its own line. */
export function Lines({ lines }: { lines: string[] }) {
  return lines.map((text, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {text}
    </Fragment>
  ));
}
