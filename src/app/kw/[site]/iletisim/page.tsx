import { notFound } from "next/navigation";
import { getKwSite, telLink, waLink, YP } from "@/lib/kw/sites";
import { kwMeta } from "@/lib/kw/meta";
import { Crumbs, Cta } from "@/components/kw/blocks";

export async function generateMetadata({ params }: { params: Promise<{ site: string }> }) {
  const site = getKwSite((await params).site);
  if (!site) return {};
  return kwMeta(site, "/iletisim", `İletişim: ${site.brand}`, `${site.brand} iletişim: telefon ${YP.phoneDisplay}, WhatsApp ${YP.whatsappDisplay}, Mecidiyeköy ofis adresi ve belge gönderimi.`);
}

export default async function KwContact({ params }: { params: Promise<{ site: string }> }) {
  const site = getKwSite((await params).site);
  if (!site) notFound();
  const map = `https://www.google.com/maps?q=${YP.geo.lat},${YP.geo.lng}&z=16&output=embed`;
  return (
    <div className="kw-wrap kw-page">
      <Crumbs site={site} items={[{ name: "İletişim", href: "/iletisim" }]} />
      <h1>İletişim</h1>
      <p className="kw-lead">Belgenizin fotoğrafını WhatsApp'tan göndermeniz, süreci başlatmanın en hızlı yoludur. Ofisimize de gelebilirsiniz.</p>
      <Cta site={site} where="contact" />
      <div className="kw-contact-grid">
        <ul className="kw-contact-list">
          <li><strong>Telefon</strong><a href={telLink}>{YP.phoneDisplay}</a></li>
          <li><strong>WhatsApp</strong><a href={waLink(site)} target="_blank" rel="noopener noreferrer">{YP.whatsappDisplay}</a></li>
          <li><strong>E-posta</strong><a href={`mailto:${YP.email}`}>{YP.email}</a></li>
          <li><strong>Adres</strong><span>{YP.address}</span></li>
          <li><strong>Hizmeti veren</strong><a href={YP.url}>{YP.name}</a></li>
        </ul>
        <iframe title="Ofis konumu" src={map} loading="lazy" className="kw-map" />
      </div>
    </div>
  );
}
