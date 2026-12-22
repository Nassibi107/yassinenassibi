import { header } from '../data';

export function Header() {
  return (
    <header className="section">
      <div className="site-header">
        <a className="site-header__home" href={header.home.href}>
          {header.home.label}
        </a>
        <nav className="site-header__nav" aria-label={header.navLabel}>
          {header.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
