'use client'
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { createPortal } from 'react-dom';
import { LanguageSelect, useLanguage } from '@/components/LanguageProvider';
import { siteConfig } from '@/lib/seo';
import { megaMenus } from '@/lib/nav-menu';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();
  const isAdminPage = pathname?.startsWith('/admin') || false;
  const isHeroOverlay = !isScrolled;
  const desktopLinkColor = isHeroOverlay ? 'text-white' : 'text-[var(--dream-dark)]';
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const navBefore = [
    { href: '/', label: 'Ana Sayfa' },
    { href: '/hakkimizda', label: 'Hakkımızda' },
  ];
  const navAfter = [
    { href: '/haberler', label: 'Blog' },
    { href: '/iletisim', label: 'İletişim' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setOpenMenu(null);
    setMobileSection(null);
  }, [pathname]);

  // Close menu on escape key and handle body scroll
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    // Simple body scroll lock without jumping to top
    if (isMenuOpen) {
      // Store current scroll position
      const scrollY = window.scrollY;
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
    } else {
      // Restore scroll position
      const scrollY = document.body.style.top;
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY.replace('-', '')));
      }
    }

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Admin sayfasında Header'ı gösterme
  if (isAdminPage) {
    return null;
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/90 backdrop-blur-xl shadow-[0_12px_40px_rgba(223,167,69,0.10)] border-b border-[rgba(223,167,69,0.10)]' 
        : 'border-transparent bg-transparent shadow-none'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="group flex items-center">
            <Image src={siteConfig.logo} alt={siteConfig.name} width={56} height={56} className="h-11 w-11 rounded-sm object-contain sm:h-12 sm:w-12" priority />
            <span className="ml-3 hidden leading-tight sm:block">
              <strong className={`block text-sm tracking-[0.08em] transition-colors duration-300 ${isHeroOverlay ? 'text-white' : 'text-[var(--dream-dark)]'}`}>YP METROPOL</strong>
              <span className={`block text-[11px] tracking-[0.18em] transition-colors duration-300 ${isHeroOverlay ? 'text-white/72' : 'text-[var(--lale-gold)]'}`}>TERCÜME</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navBefore.map((item) => (
              <Link key={item.href} href={item.href} className={`px-3 py-2 text-sm font-medium transition-all duration-300 hover:text-[var(--lale-gold)] ${desktopLinkColor}`}>
                {t(item.label)}
              </Link>
            ))}
            {megaMenus.map((menu, menuIndex) => {
              const isOpen = openMenu === menu.key;
              const alignRight = menuIndex === megaMenus.length - 1;
              return (
                <div
                  key={menu.key}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(menu.key)}
                  onMouseLeave={() => setOpenMenu((current) => (current === menu.key ? null : current))}
                  onFocus={() => setOpenMenu(menu.key)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenMenu(null);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') setOpenMenu(null);
                  }}
                >
                  <Link
                    href={menu.href}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium transition-all duration-300 hover:text-[var(--lale-gold)] ${isOpen ? 'text-[var(--lale-gold)]' : desktopLinkColor}`}
                  >
                    {t(menu.label)}
                    <svg className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                    </svg>
                  </Link>
                  <div
                    className={`absolute top-full z-50 pt-3 transition-all duration-200 ${alignRight ? 'right-0' : 'left-1/2'} ${
                      isOpen ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
                    }`}
                    style={{ transform: `${alignRight ? '' : 'translateX(-50%) '}translateY(${isOpen ? '0' : '-4px'})` }}
                  >
                    <div className="overflow-hidden rounded-[22px] border border-[rgba(195,149,58,0.18)] bg-white shadow-[0_28px_70px_rgba(95,89,108,0.18)]" style={{ width: menu.columns.length > 2 ? 760 : 560 }}>
                      <div className="flex items-center justify-between border-b border-[rgba(195,149,58,0.14)] bg-[var(--lale-cream)] px-6 py-4">
                        <p className="text-xs leading-5 text-[var(--dream-dark)]/75">{t(menu.intro)}</p>
                        <Link href={menu.footer.href} className="ml-4 shrink-0 text-xs font-semibold tracking-[0.06em] text-[var(--lale-gold)] hover:underline">
                          {t(menu.footer.label)} →
                        </Link>
                      </div>
                      <div className="grid gap-x-6 gap-y-2 px-6 py-5" style={{ gridTemplateColumns: `repeat(${menu.columns.length}, minmax(0, 1fr))` }}>
                        {menu.columns.map((column, index) => (
                          <div key={`${menu.key}-${index}`}>
                            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--lale-gold)]">{column.title === '\u00a0' ? '\u00a0' : t(column.title)}</p>
                            <ul className="space-y-0.5">
                              {column.links.map((link) => (
                                <li key={link.href}>
                                  <Link
                                    href={link.href}
                                    className={`block rounded-lg px-2 py-1.5 text-[13px] leading-5 transition-colors hover:bg-[rgba(195,149,58,0.10)] hover:text-[var(--lale-gold)] ${pathname === link.href ? 'font-semibold text-[var(--lale-gold)]' : 'text-[var(--dream-dark)]'}`}
                                  >
                                    {t(link.label)}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            {navAfter.map((item) => (
              <Link key={item.href} href={item.href} className={`px-3 py-2 text-sm font-medium transition-all duration-300 hover:text-[var(--lale-gold)] ${desktopLinkColor}`}>
                {t(item.label)}
              </Link>
            ))}
            <a
              href={`https://wa.me/${siteConfig.whatsapp.replace('+', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`ml-2 inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 ${
                isHeroOverlay
                  ? 'border-white/35 bg-white/10 text-white backdrop-blur-sm hover:border-white/60 hover:bg-white/20'
                  : 'border-transparent bg-[var(--dream-dark)] text-white hover:bg-[var(--lale-gold)]'
              }`}
            >
              {t('WhatsApp')}
            </a>
            <div className="ml-2">
              <LanguageSelect inverse={isHeroOverlay} />
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`xl:hidden rounded-full border p-2 transition-colors duration-200 ${
              isScrolled
                ? 'border-[rgba(223,167,69,0.24)] text-[var(--dream-dark)] hover:bg-[rgba(223,167,69,0.08)]'
                : 'border-white/35 text-white hover:bg-white/10'
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={t('Menüyü aç/kapat')}
            aria-expanded={isMenuOpen}
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${
                isMenuOpen ? 'rotate-45 translate-y-1.5' : 'translate-y-0'
              }`}></span>
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 my-1 ${
                isMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}></span>
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${
                isMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-0'
              }`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu Portal */}
        {isMenuOpen && typeof window !== 'undefined' && createPortal(
          <div className="xl:hidden fixed inset-0 z-[9999] flex flex-col bg-[var(--lale-cream)] text-[var(--dream-dark)]">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[rgba(195,149,58,0.16)] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(248,241,229,0.78))] px-6 py-5 shadow-[0_12px_34px_rgba(95,89,108,0.05)] backdrop-blur">
              <Link
                href="/"
                className="flex h-16 items-center rounded-[18px] border border-[rgba(195,149,58,0.14)] bg-white/86 px-4 shadow-[0_16px_36px_rgba(95,89,108,0.08)] transition-transform duration-300 active:scale-[0.98]"
                onClick={() => setIsMenuOpen(false)}
              >
                <Image src={siteConfig.logo} alt={siteConfig.name} width={52} height={52} className="h-11 w-11 rounded-sm object-contain" priority />
                <span className="ml-3 text-sm font-semibold tracking-[0.08em]">YP METROPOL TERCÜME</span>
              </Link>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(195,149,58,0.22)] bg-white/78 text-[var(--lale-gold)] shadow-[0_14px_30px_rgba(95,89,108,0.07)] transition-colors duration-200 hover:bg-[rgba(195,149,58,0.10)]"
                aria-label={t('Menüyü kapat')}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Navigation */}
            <nav className="min-h-0 flex-1 overflow-y-auto py-6 px-6">
              <div className="space-y-2">
                {navBefore.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-[14px] border border-[rgba(195,149,58,0.12)] bg-white/58 px-5 py-4 text-sm font-medium tracking-[0.10em] text-[var(--dream-dark)] shadow-[0_10px_26px_rgba(95,89,108,0.04)] transition-colors duration-200 hover:border-[rgba(195,149,58,0.24)] hover:bg-white/82 hover:text-[var(--lale-gold)]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t(item.label)}
                  </Link>
                ))}
                {megaMenus.map((menu) => {
                  const isOpen = mobileSection === menu.key;
                  return (
                    <div key={menu.key} className="rounded-[14px] border border-[rgba(195,149,58,0.12)] bg-white/58 shadow-[0_10px_26px_rgba(95,89,108,0.04)]">
                      <button
                        type="button"
                        className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium tracking-[0.10em] text-[var(--dream-dark)]"
                        aria-expanded={isOpen}
                        onClick={() => setMobileSection(isOpen ? null : menu.key)}
                      >
                        {t(menu.label)}
                        <svg className={`h-4 w-4 text-[var(--lale-gold)] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                        </svg>
                      </button>
                      {isOpen && (
                        <div className="border-t border-[rgba(195,149,58,0.12)] px-3 pb-4 pt-2">
                          {menu.columns.map((column, index) => (
                            <div key={`${menu.key}-m-${index}`} className="mt-2">
                              {column.title !== '\u00a0' && <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--lale-gold)]">{t(column.title)}</p>}
                              <div className="grid grid-cols-2 gap-1">
                                {column.links.map((link) => (
                                  <Link key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="rounded-lg px-2 py-2 text-[13px] leading-5 text-[var(--dream-dark)] hover:bg-[rgba(195,149,58,0.10)] hover:text-[var(--lale-gold)]">
                                    {t(link.label)}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                          <Link href={menu.footer.href} onClick={() => setIsMenuOpen(false)} className="mt-3 block px-2 text-xs font-semibold text-[var(--lale-gold)]">
                            {t(menu.footer.label)} →
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                })}
                {navAfter.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-[14px] border border-[rgba(195,149,58,0.12)] bg-white/58 px-5 py-4 text-sm font-medium tracking-[0.10em] text-[var(--dream-dark)] shadow-[0_10px_26px_rgba(95,89,108,0.04)] transition-colors duration-200 hover:border-[rgba(195,149,58,0.24)] hover:bg-white/82 hover:text-[var(--lale-gold)]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t(item.label)}
                  </Link>
                ))}
                <a
                  href={`https://wa.me/${siteConfig.whatsapp.replace('+', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 block rounded-full bg-[var(--dream-dark)] px-5 py-4 text-center text-sm font-semibold tracking-[0.10em] text-white shadow-[0_18px_42px_rgba(95,89,108,0.14)] transition-colors hover:bg-[var(--lale-gold)] hover:text-black"
                >
                  {t('WhatsApp')}
                </a>
                <div className="mt-5 px-1">
                  <LanguageSelect compact />
                </div>
              </div>
            </nav>
          </div>,
          document.body
        )}
      </div>
    </header>
  );
};

export default Header;
