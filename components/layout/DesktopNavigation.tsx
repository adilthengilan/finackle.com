'use client';

import type { PointerEvent, RefObject } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { ServicesMegaMenu } from './ServicesMegaMenu';
import { FinanceInsightsMegaMenu } from './FinanceInsightsMegaMenu';

export type ActiveDropdown = 'services' | 'insights' | null;

interface DesktopNavigationProps {
  navRef: RefObject<HTMLDivElement | null>;
  pathname: string;
  activeDropdown: ActiveDropdown;
  onToggleDropdown: (menu: 'services' | 'insights') => void;
  onHoverEnter: (menu: 'services' | 'insights') => void;
  onHoverLeave: () => void;
  onCloseDropdown: () => void;
}

export function DesktopNavigation({
  navRef,
  pathname,
  activeDropdown,
  onToggleDropdown,
  onHoverEnter,
  onHoverLeave,
  onCloseDropdown,
}: DesktopNavigationProps) {
  const isHomeActive = pathname === '/';
  const isServicesActive = pathname === '/services' || pathname.startsWith('/services/');
  const isInsightsActive = pathname === '/insights' || pathname.startsWith('/insights/');
  const isAboutActive = pathname === '/about';
  const isContactActive = pathname === '/contact';

  const linkClass = (active: boolean) =>
    `inline-flex items-center h-[76px] text-[15px] font-semibold whitespace-nowrap shrink-0 no-underline transition-colors duration-150 ${
      active ? 'text-[var(--green)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'
    }`;

  const handleMouseEnter = (menu: 'services' | 'insights') => (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse') {
      onHoverEnter(menu);
    }
  };

  const handleMouseLeave = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse') {
      onHoverLeave();
    }
  };

  return (
    <div ref={navRef} className="hidden lg:flex items-center h-full">
      <nav aria-label="Main Navigation" className="h-full">
        <ul className="flex items-center h-full gap-6 xl:gap-8 list-none m-0 p-0">
          <li className="h-full flex items-center">
            <Link href="/" onClick={onCloseDropdown} className={linkClass(isHomeActive)}>
              Home
            </Link>
          </li>

          <li
            className="static h-full flex items-center"
            onPointerEnter={handleMouseEnter('services')}
            onPointerLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => onToggleDropdown('services')}
              aria-expanded={activeDropdown === 'services'}
              aria-controls="services-mega-menu"
              aria-haspopup="true"
              className={`inline-flex items-center gap-1.5 h-[76px] bg-transparent border-0 p-0 text-[15px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                activeDropdown === 'services' || isServicesActive
                  ? 'text-[var(--green)]'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`transition-transform duration-200 ${
                  activeDropdown === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <ServicesMegaMenu
              isOpen={activeDropdown === 'services'}
              pathname={pathname}
              onClose={onCloseDropdown}
            />
          </li>

          <li
            className="static h-full flex items-center"
            onPointerEnter={handleMouseEnter('insights')}
            onPointerLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => onToggleDropdown('insights')}
              aria-expanded={activeDropdown === 'insights'}
              aria-controls="insights-mega-menu"
              aria-haspopup="true"
              className={`inline-flex items-center gap-1.5 h-[76px] bg-transparent border-0 p-0 text-[15px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                activeDropdown === 'insights' || isInsightsActive
                  ? 'text-[var(--green)]'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              <span>Finance Insights</span>
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`transition-transform duration-200 ${
                  activeDropdown === 'insights' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <FinanceInsightsMegaMenu
              isOpen={activeDropdown === 'insights'}
              pathname={pathname}
              onClose={onCloseDropdown}
            />
          </li>

          <li className="h-full flex items-center">
            <Link href="/about" onClick={onCloseDropdown} className={linkClass(isAboutActive)}>
              About Us
            </Link>
          </li>

          <li className="h-full flex items-center">
            <Link href="/contact" onClick={onCloseDropdown} className={linkClass(isContactActive)}>
              Contact Us
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
