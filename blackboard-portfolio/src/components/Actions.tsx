import { actions } from '../data';
import { ChalkButton } from './ChalkButton';

/** The two calls to action: one for clients, one for recruiters. */
export function Actions() {
  return (
    <div className="actions">
      <ChalkButton href={actions.project.href} size="lg" tone="yellow" wobble={2} filled>
        {actions.project.label}
      </ChalkButton>
      <ChalkButton href={actions.job.href} size="lg" tone="white" wobble={1}>
        {actions.job.label}
      </ChalkButton>
    </div>
  );
}
