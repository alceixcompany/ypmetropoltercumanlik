// GEO (ALCEIX): ChatGPT, Perplexity, Gemini gibi üretken arama motorları için /llms.txt.
// İçerik yalnızca sitede zaten yer alan bilgilerden (domain-seo, hizmet ve sayfa verileri) üretilir.
import { getSiteConfigByHost } from '@/lib/domain-seo'
import { translationServices } from '@/lib/translation-services'
import { landingPages } from '@/lib/landing-pages'
import { englishHome, englishPages } from '@/lib/en-pages'
import { serviceHref } from '@/lib/site-links'

export const revalidate = 86400

export async function GET(request: Request) {
  const site = getSiteConfigByHost(request.headers.get('x-forwarded-host') || request.headers.get('host'))
  const url = (path: string) => `${site.url}${path}`
  const seen = new Set<string>()
  const line = (title: string, path: string, desc: string) => {
    if (seen.has(path)) return null
    seen.add(path)
    return `- [${title}](${url(path)}): ${desc}`
  }
  const services = translationServices.map((s) => line(s.title, serviceHref(s.slug), s.description))
  const guides = landingPages.filter((p) => p.kind !== 'language').map((p) => line(p.title, `/${p.slug}`, p.description))
  const languages = landingPages.filter((p) => p.kind === 'language').map((p) => line(p.title, `/${p.slug}`, p.description))
  const english = englishPages.map((p) => line(p.title, `/en/${p.slug}`, p.description))

  const body = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## İletişim',
    `- Adres: ${site.address.display}`,
    `- Telefon: ${site.phoneDisplay}`,
    `- WhatsApp: ${site.whatsappDisplay}`,
    `- E-posta: ${site.email}`,
    '- Çalışma saatleri: Pazartesi–Cuma 08:30–19:00',
    `- Hizmet bölgesi: ${site.areaServed.join(', ')}; belgeler WhatsApp veya e-posta ile online da gönderilebilir.`,
    '',
    '## Ana sayfalar',
    `- [Ana sayfa](${url('/')})`,
    `- [Hizmetlerimiz](${url('/hizmetlerimiz')})`,
    `- [Dillerimiz](${url('/dillerimiz')})`,
    `- [Hizmet bölgelerimiz](${url('/hizmet-bolgelerimiz')})`,
    `- [Blog / Haberler](${url('/haberler')})`,
    `- [Hakkımızda](${url('/hakkimizda')})`,
    `- [İletişim](${url('/iletisim')})`,
    '',
    '## Tercüme hizmetleri',
    ...services,
    '',
    '## Rehber, bölge ve yurt dışı sayfaları',
    ...guides,
    '',
    '## Dil sayfaları',
    ...languages,
    '',
    '## English',
    `- [English home](${url('/en')}): ${englishHome.description}`,
    ...english,
    '',
    '## Optional',
    `- [Sitemap](${url('/sitemap.xml')})`,
    '',
  ].filter((l) => l !== null).join('\n')

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
