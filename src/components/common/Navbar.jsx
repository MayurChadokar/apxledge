"use client"
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BRAND_NAME } from '../../utils/constants'

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const pathname = usePathname()

  const handleMenuClick = () => {
    setIsMobileOpen(false)
  }

  useEffect(() => {
    // Close mobile menu when route changes
    setIsMobileOpen(false)
  }, [pathname])

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact' },
  ]

  const isActive = (path) => pathname === path

  const primary = 'ApTax'
  const secondary = BRAND_NAME.replace(new RegExp(`^${primary}\s*`), '')

  return (
    <nav className="black-navbar">
      <div className="container nav-menu-container">
        <div className="nav-left">
          <Link href="/" className="nav-logo" onClick={handleMenuClick}>
            <span className="nav-logo-text"><span className="brand-primary">{primary}</span><span className="brand-secondary">{secondary}</span></span>
          </Link>
        </div>

        {/* Navigation Links (desktop + mobile state managed via classes) */}
        <ul className={`nav-menu-list ${isMobileOpen ? 'mobile-active' : ''}`}>
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`menu-button ${isActive(item.href) ? 'active-menu-item' : ''}`}
                onClick={handleMenuClick}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger toggle */}
        <button
          className="nav-hamburger"
          aria-expanded={isMobileOpen}
          aria-label="Toggle menu"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          <span className={isMobileOpen ? 'bar bar-1' : 'bar'}></span>
          <span className={isMobileOpen ? 'bar bar-2' : 'bar'}></span>
          <span className={isMobileOpen ? 'bar bar-3' : 'bar'}></span>
        </button>

        {/* Mobile overlay to show links clearly on small screens */}
        {isMobileOpen && (
          <div className="mobile-nav-overlay" onClick={() => setIsMobileOpen(false)}>
            <ul className="mobile-nav-list">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`menu-button ${isActive(item.href) ? 'active-menu-item' : ''}`}
                    onClick={handleMenuClick}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
