import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config/site';

interface NavigationCTAProps {
  variant?: 'desktop' | 'mobile';
  onAction?: () => void;
}

export function NavigationCTA({ variant = 'desktop', onAction }: NavigationCTAProps) {
  if (variant === 'mobile') {
    return (
      <div className="flex items-center gap-3 pt-5 mt-3 border-t border-[var(--line)]">
        <a
          className="icon-btn shrink-0"
          style={{ width: '50px', height: '50px' }}
          href={SITE_CONFIG.whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Finackle"
          onClick={onAction}
        >
          <svg width="22" height="22" aria-hidden="true">
            <use href="#wa" />
          </svg>
        </a>
        <Link
          href="/contact"
          onClick={onAction}
          className="btn btn-ink flex-1 justify-center whitespace-nowrap"
          style={{ minHeight: '50px' }}
        >
          <span>Get in Touch</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="hidden lg:flex items-center gap-2.5 shrink-0">
      <a
        className="icon-btn shrink-0"
        href={SITE_CONFIG.whatsappBaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Finackle"
        onClick={onAction}
      >
        <svg width="20" height="20" aria-hidden="true">
          <use href="#wa" />
        </svg>
      </a>
      <Link className="btn btn-ink whitespace-nowrap shrink-0" href="/contact" onClick={onAction}>
        <span>Get in Touch</span>
      </Link>
    </div>
  );
}
