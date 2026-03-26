import { useEffect, useRef, useState } from "react";

export type ComponentPage = 'Button' | 'TextField' | 'Avatar' | 'IconButton' | 'Badge' | 'CheckBox' | 'Tooltip';

export const atomComponents: { label: string; id: ComponentPage }[] = [
  { label: 'Button', id: 'Button' },
  { label: 'TextField', id: 'TextField' },
  { label: 'Avatar', id: 'Avatar' },
  { label: 'IconButton', id: 'IconButton' },
  { label: 'Badge', id: 'Badge' },
  { label: 'CheckBox', id: 'CheckBox' },
  { label: 'Tooltip', id: 'Tooltip' },
];

/* ================================================================
   Header
   ================================================================ */
function Header({
  active,
  onSelect,
}: Readonly<{
  active: ComponentPage;
  onSelect: (c: ComponentPage) => void;
}>) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="ds-header">
      <span className="ds-header__brand">SISTE-UI</span>

      <nav className="ds-header__nav" ref={menuRef}>
        {/* Pruebas dropdown */}
        <div className="ds-dropdown">
          <button
            className="ds-dropdown__trigger"
            onClick={() => setMenuOpen((v) => !v)}
          >
            Pruebas ▾
          </button>

          {menuOpen && (
            <div className="ds-dropdown__panel">
              <div className="ds-dropdown__submenu">
                <span className="ds-dropdown__subtitle">Átomos</span>
                <ul className="ds-dropdown__list">
                  {atomComponents.map((c) => (
                    <li key={c.id}>
                      <button
                        className={`ds-dropdown__item${active === c.id ? ' ds-dropdown__item--active' : ''}`}
                        onClick={() => {
                          onSelect(c.id);
                          setMenuOpen(false);
                        }}
                      >
                        {c.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="ds-dropdown__submenu ds-dropdown__submenu--disabled">
                <span className="ds-dropdown__subtitle">Moléculas</span>
                <p className="ds-dropdown__hint">Próximamente</p>
              </div>
              <div className="ds-dropdown__submenu ds-dropdown__submenu--disabled">
                <span className="ds-dropdown__subtitle">Organismos</span>
                <p className="ds-dropdown__hint">Próximamente</p>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;