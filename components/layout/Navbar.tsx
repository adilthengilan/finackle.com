'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useRef, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { DesktopNavigation, type ActiveDropdown } from './DesktopNavigation';
import { MobileNavigation } from './MobileNavigation';
import { NavigationCTA } from './NavigationCTA';

export function Navbar() {
  const pathname = usePathname() || '/';
  const [pinnedDropdown, setPinnedDropdown] = useState<ActiveDropdown>(null);
  const [hoveredDropdown, setHoveredDropdown] = useState<ActiveDropdown>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<'services' | 'insights' | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const hoverCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  const activeDropdown: ActiveDropdown = pinnedDropdown ?? hoveredDropdown;

  const clearHoverCloseTimer = useCallback(() => {
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  }, []);

  const closeAllDropdowns = useCallback(() => {
    clearHoverCloseTimer();
    setPinnedDropdown(null);
    setHoveredDropdown(null);
  }, [clearHoverCloseTimer]);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    return () => {
      clearHoverCloseTimer();
    };
  }, [clearHoverCloseTimer]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keep desktop and mobile states clean across viewport resizes
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleBreakpointChange = (e: MediaQueryListEvent | MediaQueryList) => {
      if (e.matches) {
        setMobileMenuOpen(false);
        setMobileAccordion(null);
      } else {
        closeAllDropdowns();
      }
    };
    handleBreakpointChange(mq);
    mq.addEventListener('change', handleBreakpointChange);
    return () => mq.removeEventListener('change', handleBreakpointChange);
  }, [closeAllDropdowns]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        closeAllDropdowns();
        setMobileMenuOpen(false);
      }
    }

    function handlePointerDown(e: PointerEvent) {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        closeAllDropdowns();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [closeAllDropdowns]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  // Close menus on route change
  useEffect(() => {
    closeAllDropdowns();
    setMobileMenuOpen(false);
    setMobileAccordion(null);
  }, [pathname, closeAllDropdowns]);

  const handleHoverEnter = useCallback(
    (menu: 'services' | 'insights') => {
      clearHoverCloseTimer();
      // If another dropdown was pinned via click, switch smoothly to the newly hovered one
      setPinnedDropdown((prev) => (prev && prev !== menu ? null : prev));
      setHoveredDropdown((prev) => {
        if (prev !== menu) {
          hoverOpenedAtRef.current = Date.now();
        }
        return menu;
      });
    },
    [clearHoverCloseTimer]
  );

  const handleHoverLeave = useCallback(() => {
    clearHoverCloseTimer();
    hoverCloseTimerRef.current = setTimeout(() => {
      setHoveredDropdown(null);
    }, 180);
  }, [clearHoverCloseTimer]);

  const handleToggleDropdown = useCallback(
    (menu: 'services' | 'insights') => {
      clearHoverCloseTimer();
      if (pinnedDropdown === menu) {
        // Clicked while pinned open -> close
        setPinnedDropdown(null);
        setHoveredDropdown(null);
        return;
      }
      if (hoveredDropdown === menu) {
        // Distinguish quick mouseenter-before-click (pin open) from intentional click to close
        const elapsedSinceHover = Date.now() - hoverOpenedAtRef.current;
        if (elapsedSinceHover < 350) {
          setPinnedDropdown(menu);
        } else {
          setPinnedDropdown(null);
          setHoveredDropdown(null);
        }
        return;
      }
      setPinnedDropdown(menu);
      setHoveredDropdown(null);
    },
    [clearHoverCloseTimer, pinnedDropdown, hoveredDropdown]
  );

  const handleToggleMobileAccordion = useCallback((section: 'services' | 'insights') => {
    setMobileAccordion((prev) => (prev === section ? null : section));
  }, []);

  return (
    <>
      <header
        className={`nav transition-shadow duration-200 ${
          mobileMenuOpen ? 'nav-menu-open' : ''
        } ${scrolled && !mobileMenuOpen ? 'shadow-[0_12px_30px_-16px_rgba(12,30,60,0.18)]' : ''}`}
      >
        <div className="wrap flex items-center justify-between gap-4 h-[76px]">
          <Link
            className="brand whitespace-nowrap shrink-0"
            href="/"
            aria-label="Finackle home"
            onClick={() => {
              closeAllDropdowns();
              closeMobileMenu();
            }}
          >
            <span className="logo-tile">
              <Image src={SITE_CONFIG.logoPath} alt="Finackle" width={25} height={35} priority />
            </span>
            {SITE_CONFIG.name}
          </Link>

          <DesktopNavigation
            navRef={navContainerRef}
            pathname={pathname}
            activeDropdown={activeDropdown}
            onToggleDropdown={handleToggleDropdown}
            onHoverEnter={handleHoverEnter}
            onHoverLeave={handleHoverLeave}
            onCloseDropdown={closeAllDropdowns}
          />

          <div className="flex items-center gap-2.5 shrink-0">
            <NavigationCTA variant="desktop" onAction={closeAllDropdowns} />

            <button
              type="button"
              onClick={() => {
                closeAllDropdowns();
                setMobileMenuOpen((prev) => !prev);
              }}
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden relative inline-flex items-center justify-center w-[44px] h-[44px] rounded-xl border border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] cursor-pointer transition-colors hover:border-[var(--green)]"
            >
              <Menu
                size={22}
                aria-hidden="true"
                className={`absolute transition-all duration-200 ${
                  mobileMenuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
                }`}
              />
              <X
                size={22}
                aria-hidden="true"
                className={`absolute transition-all duration-200 ${
                  mobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileMenuOpen}
        pathname={pathname}
        openSection={mobileAccordion}
        onToggleSection={handleToggleMobileAccordion}
        onClose={closeMobileMenu}
      />
    </>
  );
}
