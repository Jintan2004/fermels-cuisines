'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowRight, Menu, X } from 'lucide-react'

type MobileNavigationProps = {
  items: readonly (readonly [string, string])[]
}

export default function MobileNavigation({ items }: MobileNavigationProps) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  function closeMenu() {
    setIsOpen(false)
  }

  return (
    <div className="mobile-menu">
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!isOpen}>
        {items.map(([label, href]) => (
          <a
            key={label}
            href={href}
            aria-current={pathname === href ? 'page' : undefined}
            onClick={closeMenu}
          >
            {label}
            <ArrowRight aria-hidden="true" />
          </a>
        ))}
        <a href="/find-us" onClick={closeMenu}>
          Find a branch
          <ArrowRight aria-hidden="true" />
        </a>
      </nav>
    </div>
  )
}
