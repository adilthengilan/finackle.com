'use client';

import { useEffect, useState } from 'react';
import { SECTION_NAV_ITEMS } from '@/lib/config/site';

export function ScrollEnhancer() {
  const [activeNavDot, setActiveNavDot] = useState<string>('top');

  useEffect(() => {
    const rvElements = document.querySelectorAll('.rv');
    rvElements.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add('pre');
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.remove('pre');
            observer.unobserve(en.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    rvElements.forEach((el) => observer.observe(el));
    const safetyTimer = setTimeout(() => {
      document.querySelectorAll('.pre').forEach((el) => el.classList.remove('pre'));
    }, 6000);

    const handleScroll = () => {
      let current: string = SECTION_NAV_ITEMS[0][0];
      for (const [s] of SECTION_NAV_ITEMS) {
        const el = document.getElementById(s);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) {
          current = s;
        }
      }
      setActiveNavDot(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      clearTimeout(safetyTimer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav className="secnav" id="secnav" aria-label="Jump to section">
      {SECTION_NAV_ITEMS.map(([id, label]) => (
        <a
          key={id}
          href={`#${id}`}
          className={activeNavDot === id ? 'on' : ''}
          data-s={id}
        >
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
