import type { KwPost, KwSite } from "./types";
import { apostil } from "./sites/apostil";
import { noter } from "./sites/noter";
import { yeminli } from "./sites/yeminli";
import { ofis } from "./sites/ofis";
import { konsolosluk } from "./sites/konsolosluk";
import apostilPosts from "@/content/kw/apostil.json";
import noterPosts from "@/content/kw/noter.json";
import yeminliPosts from "@/content/kw/yeminli.json";
import ofisPosts from "@/content/kw/ofis.json";
import konsoloslukPosts from "@/content/kw/konsolosluk.json";

export const KW_SITES: KwSite[] = [apostil, noter, yeminli, ofis, konsolosluk];

const POSTS: Record<string, KwPost[]> = {
  apostil: apostilPosts as KwPost[],
  noter: noterPosts as KwPost[],
  yeminli: yeminliPosts as KwPost[],
  ofis: ofisPosts as KwPost[],
  konsolosluk: konsoloslukPosts as KwPost[],
};

/** Main YP Metropol site every keyword site belongs to. */
export const YP = {
  name: "YP Metropol Tercüme",
  url: "https://ypmetropoltercume.com",
  phone: "+902122110655",
  phoneDisplay: "0212 211 06 55",
  whatsapp: "905325173672",
  whatsappDisplay: "0532 517 36 72",
  email: "info@ypmetropoltercume.com",
  address: "Mecidiyeköy Mah. Büyükdere Cad. No: 95/12, Şişli / İstanbul",
  street: "Büyükdere Cad. Çınar Apt. No: 95/12",
  locality: "Şişli",
  region: "İstanbul",
  postalCode: "34363",
  geo: { lat: 41.06710325895077, lng: 29.001327751131047 },
};

export function getKwSite(id: string): KwSite | undefined {
  return KW_SITES.find((s) => s.id === id);
}

export function kwSiteForHost(host?: string | null): KwSite | undefined {
  if (!host) return undefined;
  const h = host.split(",")[0].trim().split(":")[0].toLowerCase();
  return KW_SITES.find((s) => s.host === h || s.aliases.includes(h));
}

export function siteUrl(site: KwSite, path = "/") {
  return `https://${site.host}${path === "/" ? "/" : path}`;
}

export function getPosts(id: string): KwPost[] {
  return [...(POSTS[id] || [])].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(id: string, slug: string) {
  return (POSTS[id] || []).find((p) => p.slug === slug);
}

export function waLink(site: KwSite, text?: string) {
  const msg = text || `Merhaba, ${site.host} üzerinden yazıyorum. Belgem için bilgi almak istiyorum.`;
  return `https://wa.me/${YP.whatsapp}?text=${encodeURIComponent(msg)}`;
}

export const telLink = `tel:${YP.phone}`;
