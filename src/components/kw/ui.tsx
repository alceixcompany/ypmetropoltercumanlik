"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBars, FaPhoneAlt, FaTimes, FaWhatsapp } from "react-icons/fa";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

function track(event: string, site: string, where: string) {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, kw_site: site, cta_location: where });
  } catch {}
}

type Contact = { tel: string; phoneDisplay: string; wa: string };

export function CallButton({ site, where, c, label = "Hemen Ara", className = "kw-btn kw-btn-call" }: { site: string; where: string; c: Contact; label?: string; className?: string }) {
  return (
    <a href={c.tel} className={className} onClick={() => track("kw_call_click", site, where)}>
      <FaPhoneAlt aria-hidden /> <span>{label}</span>
    </a>
  );
}

export function WaButton({ site, where, c, label = "WhatsApp'tan Belge Gönder", className = "kw-btn kw-btn-wa" }: { site: string; where: string; c: Contact; label?: string; className?: string }) {
  return (
    <a href={c.wa} target="_blank" rel="noopener noreferrer" className={className} onClick={() => track("kw_whatsapp_click", site, where)}>
      <FaWhatsapp aria-hidden /> <span>{label}</span>
    </a>
  );
}

export function Header({ site, brand, tagline, nav, c }: { site: string; brand: string; tagline: string; nav: { href: string; label: string }[]; c: Contact }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="kw-header">
      <div className="kw-wrap kw-header-in">
        <Link href="/" className="kw-logo" aria-label={`${brand} ana sayfa`}>
          <span className="kw-logo-mark" aria-hidden>{brand.charAt(0)}</span>
          <span className="kw-logo-text">
            <strong>{brand}</strong>
            <small>{tagline}</small>
          </span>
        </Link>
        <nav className={`kw-nav ${open ? "is-open" : ""}`} aria-label="Ana menü">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="kw-header-cta">
          <a href={c.tel} className="kw-header-phone" onClick={() => track("kw_call_click", site, "header")}>
            <FaPhoneAlt aria-hidden /> <span>{c.phoneDisplay}</span>
          </a>
          <button type="button" className="kw-burger" aria-label={open ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <FaTimes aria-hidden /> : <FaBars aria-hidden />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function MobileBar({ site, c }: { site: string; c: Contact }) {
  return (
    <div className="kw-mobilebar" role="region" aria-label="Hızlı iletişim">
      <CallButton site={site} where="mobile_bar" c={c} label="Ara" className="kw-mb kw-mb-call" />
      <WaButton site={site} where="mobile_bar" c={c} label="WhatsApp" className="kw-mb kw-mb-wa" />
    </div>
  );
}
