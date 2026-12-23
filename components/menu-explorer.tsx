'use client'

import Image from 'next/image'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { BookOpen, ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react'
import {
  formatPrice,
  menuTabs,
  printedMenuPages,
  type MenuItem,
} from '@/lib/menu-data'

function MenuRow({ item }: { item: MenuItem }) {
  return (
    <li className={`menu-item${item.variants ? ' menu-item-wide' : ''}`}>
      <div className="menu-item-head">
        <span className="menu-item-name">{item.name}</span>
        {item.price !== undefined && (
          <>
            <span className="menu-leader" aria-hidden="true" />
            <span className="menu-item-price">{formatPrice(item.price)}</span>
          </>
        )}
      </div>
      {item.note && <p className="menu-item-note">{item.note}</p>}
      {item.variants && (
        <ul className="menu-variants">
          {item.variants.map((variant) => (
            <li key={variant.label} className="menu-variant">
              <span className="menu-variant-label">{variant.label}</span>
              {variant.price !== undefined && (
                <>
                  <span className="menu-leader" aria-hidden="true" />
                  <span className="menu-variant-price">{formatPrice(variant.price)}</span>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

export default function MenuExplorer({ titleTag = 'h2' }: { titleTag?: 'h1' | 'h2' }) {
  const Heading = titleTag
  const PanelHeading = titleTag === 'h1' ? 'h2' : 'h3'
  const GroupHeading = titleTag === 'h1' ? 'h3' : 'h4'
  const [activeId, setActiveId] = useState(menuTabs[0].id)
  const baseId = useId()
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const tablistRef = useRef<HTMLDivElement | null>(null)

  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const [pageIndex, setPageIndex] = useState(0)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isZoomed, setIsZoomed] = useState(false)

  const selectTab = useCallback((id: string, moveFocus = false) => {
    setActiveId(id)
    const tab = tabRefs.current[id]
    if (!tab) return
    if (moveFocus) tab.focus()
    const list = tablistRef.current
    if (list) {
      const left = tab.offsetLeft
      const right = left + tab.offsetWidth
      if (left < list.scrollLeft) list.scrollLeft = Math.max(0, left - 24)
      else if (right > list.scrollLeft + list.clientWidth)
        list.scrollLeft = right - list.clientWidth + 24
    }
  }, [])

  function onTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % menuTabs.length
    else if (event.key === 'ArrowLeft')
      nextIndex = (index - 1 + menuTabs.length) % menuTabs.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = menuTabs.length - 1
    if (nextIndex === null) return
    event.preventDefault()
    selectTab(menuTabs[nextIndex].id, true)
  }

  useEffect(() => {
    document.body.style.overflow = isDialogOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isDialogOpen])

  function openDialog() {
    setPageIndex(0)
    setIsZoomed(false)
    setIsDialogOpen(true)
    dialogRef.current?.showModal()
  }

  function closeDialog() {
    dialogRef.current?.close()
  }

  function showPage(index: number) {
    setIsZoomed(false)
    setPageIndex((index + printedMenuPages.length) % printedMenuPages.length)
  }

  function goToPage(delta: number) {
    setIsZoomed(false)
    setPageIndex(
      (index) => (index + delta + printedMenuPages.length) % printedMenuPages.length,
    )
  }

  const page = printedMenuPages[pageIndex]

  return (
    <>
      <noscript>
        <style>{`
          .menu-tabs { display: none !important; }
          .menu-panel[hidden] { display: block !important; }
          .menu-panel + .menu-panel { margin-top: 2.2rem; padding-top: 2rem; border-top: 1px solid var(--line); }
        `}</style>
      </noscript>

      <div className="menu-card">
        <div className="menu-card-head">
          <div className="menu-card-intro">
            <Heading id="menu-title" className="menu-title">
              The <em>menu</em>
            </Heading>
            <p>
              Filipino classics made for sharing, silog and rice meals, pancit by the platter,
              and feasts for a crowd. Prices are in Philippine pesos and may vary by branch —
              check with your branch for today&rsquo;s offerings.
            </p>
          </div>
          <button type="button" className="button button-outline menu-print-button" onClick={openDialog}>
            <BookOpen aria-hidden="true" />
            View printed menu
          </button>
        </div>

        <div
          className="menu-tabs"
          role="tablist"
          aria-label="Menu categories"
          ref={tablistRef}
        >
          {menuTabs.map((tab, index) => {
            const selected = tab.id === activeId
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[tab.id] = node
                }}
                id={`${baseId}-tab-${tab.id}`}
                type="button"
                role="tab"
                className="menu-tab"
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectTab(tab.id)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {menuTabs.map((tab) => (
          <div
            key={tab.id}
            id={`${baseId}-panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${tab.id}`}
            className="menu-panel"
            hidden={tab.id !== activeId}
            tabIndex={0}
          >
            <div className="menu-panel-head">
              <PanelHeading className="menu-panel-title">{tab.title}</PanelHeading>
              {tab.blurb && <p className="menu-panel-blurb">{tab.blurb}</p>}
            </div>
            {tab.groups.map((group, groupIndex) => (
              <section
                key={`${tab.id}-${groupIndex}`}
                className="menu-group"
                aria-label={group.title ?? tab.title}
              >
                {(group.title || group.note) && (
                  <div className="menu-group-head">
                    {group.title && <GroupHeading className="menu-group-title">{group.title}</GroupHeading>}
                    {group.note && <p className="menu-group-note">{group.note}</p>}
                  </div>
                )}
                <ul className="menu-items">
                  {group.items.map((item) => (
                    <MenuRow key={item.name} item={item} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="print-dialog"
        aria-labelledby="print-dialog-title"
        onClose={() => {
          setIsDialogOpen(false)
          setIsZoomed(false)
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDialog()
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') {
            event.preventDefault()
            goToPage(-1)
          } else if (event.key === 'ArrowRight') {
            event.preventDefault()
            goToPage(1)
          }
        }}
      >
        <div className="print-dialog-inner">
          <header className="print-dialog-head">
            <div>
              <h2 id="print-dialog-title" className="print-dialog-title">
                Printed menu
              </h2>
              <p className="print-dialog-caption">
                {page.label}
                <span aria-hidden="true"> · </span>
                {pageIndex + 1} / {printedMenuPages.length}
              </p>
            </div>
            <div className="print-dialog-actions">
              <button
                type="button"
                className="print-dialog-tool"
                onClick={() => setIsZoomed((zoomed) => !zoomed)}
                aria-pressed={isZoomed}
                aria-label={isZoomed ? 'Fit page to screen' : 'Zoom in to read the fine print'}
                title={isZoomed ? 'Fit page to screen' : 'Zoom in'}
              >
                {isZoomed ? <ZoomOut aria-hidden="true" /> : <ZoomIn aria-hidden="true" />}
              </button>
              <button
                type="button"
                className="print-dialog-tool print-dialog-close"
                onClick={closeDialog}
                aria-label="Close printed menu"
              >
                <X aria-hidden="true" />
              </button>
            </div>
          </header>

          <div className={`print-dialog-stage${isZoomed ? ' is-zoomed' : ''}`}>
            <button
              type="button"
              className="print-nav print-nav-prev"
              onClick={() => goToPage(-1)}
              aria-label="Previous menu page"
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <Image
              key={page.src}
              src={page.src}
              alt={`Fermel's Cuisine printed menu — ${page.label}`}
              width={1100}
              height={1556}
              className="print-dialog-image"
              sizes="(max-width: 760px) 82vw, 520px"
              onClick={() => setIsZoomed((zoomed) => !zoomed)}
            />
            <button
              type="button"
              className="print-nav print-nav-next"
              onClick={() => goToPage(1)}
              aria-label="Next menu page"
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>

          <div className="print-dialog-thumbs" role="group" aria-label="Choose a menu page">
            {printedMenuPages.map((thumb, index) => (
              <button
                key={thumb.src}
                type="button"
                className="print-thumb"
                aria-label={`${thumb.short}: ${thumb.label}`}
                aria-current={index === pageIndex ? 'true' : undefined}
                onClick={() => showPage(index)}
              >
                <Image src={thumb.src} alt="" width={1100} height={1556} />
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </>
  )
}
