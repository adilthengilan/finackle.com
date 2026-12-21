'use client';

import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export interface MobileAccordionEntry {
  href: string;
  title: string;
  description?: string;
  active?: boolean;
}

export interface MobileAccordionGroup {
  groupTitle: string;
  entries: MobileAccordionEntry[];
}

interface MobileAccordionProps {
  id: string;
  label: string;
  isOpen: boolean;
  isActiveSection?: boolean;
  viewAllHref: string;
  viewAllLabel: string;
  groups: MobileAccordionGroup[];
  onToggle: () => void;
  onNavigate: () => void;
}

export function MobileAccordion({
  id,
  label,
  isOpen,
  isActiveSection = false,
  viewAllHref,
  viewAllLabel,
  groups,
  onToggle,
  onNavigate,
}: MobileAccordionProps) {
  return (
    <div className="border-b border-[var(--line)] pb-2">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={id}
        className={`flex items-center justify-between w-full bg-transparent border-0 py-2.5 text-left text-[17px] font-bold cursor-pointer transition-colors ${
          isOpen || isActiveSection ? 'text-[var(--green)]' : 'text-[var(--ink)]'
        }`}
      >
        <span>{label}</span>
        <ChevronDown
          size={19}
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-250 ease-out ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      <div
        id={id}
        aria-hidden={!isOpen}
        inert={isOpen ? undefined : true}
        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="mt-1 pt-2 pb-3 pl-3 border-l-2 border-[var(--green)] flex flex-col gap-4">
            <Link
              href={viewAllHref}
              onClick={onNavigate}
              className="text-[14px] font-bold text-[var(--green)] no-underline"
            >
              {viewAllLabel} →
            </Link>

            {groups.map((grp) => (
              <div key={grp.groupTitle} className="flex flex-col gap-1.5">
                <div className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[var(--faint)]">
                  {grp.groupTitle}
                </div>
                {grp.entries.map((entry) => (
                  <Link
                    key={entry.href}
                    href={entry.href}
                    onClick={onNavigate}
                    className={`block p-2.5 rounded-xl no-underline transition-colors ${
                      entry.active
                        ? 'bg-[var(--mint)] text-[var(--mint-fg)]'
                        : 'bg-[var(--soft)]/60 hover:bg-[var(--soft)] text-[var(--ink)]'
                    }`}
                  >
                    <div className="text-[14.5px] font-bold leading-snug">{entry.title}</div>
                    {entry.description && (
                      <div className="text-[12px] text-[var(--muted)] mt-0.5 leading-snug">
                        {entry.description}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
