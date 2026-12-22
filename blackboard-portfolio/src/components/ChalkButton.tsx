import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import type { Tone } from '../data';

type Look = {
  tone?: Tone;
  /** Filled with the tone colour, for the main call to action. */
  filled?: boolean;
  /** Which of the two wobbly outlines to use. */
  wobble?: 1 | 2;
  size?: 'lg' | 'md' | 'sm';
  className?: string;
  children: ReactNode;
};

type LinkProps = Look & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof Look>;
type ButtonProps = Look & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Look>;

/** A hand-drawn button. Renders a real `<a>` with `href`, otherwise a `<button>`. */
export function ChalkButton(props: LinkProps | ButtonProps) {
  const { tone = 'white', filled = false, wobble = 1, size = 'md', className, children, ...rest } = props;
  const classes = [
    'chalk-btn',
    `chalk-btn--${size}`,
    `wobble-${wobble}`,
    `tone-${tone}`,
    filled && 'chalk-btn--filled',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (rest.href !== undefined) {
    return (
      <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} className={classes}>
      {children}
    </button>
  );
}
