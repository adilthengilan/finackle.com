import { SITE_CONFIG } from '@/lib/config/site';

export function WhatsAppFloat() {
  return (
    <a
      className="wa"
      href={SITE_CONFIG.whatsappBaseUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      title="WhatsApp"
    >
      <svg width="22" height="22" aria-hidden="true">
        <use href="#wa" />
      </svg>
      <span className="txt">WhatsApp</span>
    </a>
  );
}
