'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import MobileNavigation from './mobile-navigation'
import { navItems } from '@/lib/navigation'

export default function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/" aria-label="Fermel's Cuisine — home">
          <Image
            className="brand-wordmark"
            src="/images/brand/wordmark.png"
            alt="Fermel's Cuisine"
            width={1168}
            height={466}
            priority
          />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} aria-current={pathname === href ? 'page' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="/find-us">
          Find a branch <ArrowUpRight aria-hidden="true" />
        </a>
        <MobileNavigation items={navItems} />
      </div>
    </header>
  )
}
