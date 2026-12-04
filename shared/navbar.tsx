'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/property-listings', label: 'Property Listings' },
  { href: '/property-category', label: 'Property Category' },
  { href: '/property-management', label: 'Property Management' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
  { href: '/gallery', label: 'gallery' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname === href + '/';

  // ✅ Close the menu in the event handler — no effect needed
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-container">

        <Link href="/" className="logo-link" onClick={closeMenu}>
          <img
            src="/images/logo.webp"
            alt="Great Lansba Realtors Logo"
            className="logo"
          />
        </Link>

        <nav className={`main-navigation${menuOpen ? ' active' : ''}`}>
          <ul className="nav-list">
            {NAV_ITEMS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={isActive(href) ? 'active' : ''}
                  onClick={closeMenu}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className={`menu-toggle${menuOpen ? ' active' : ''}`}
          aria-label="Open navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </header>
  );
}