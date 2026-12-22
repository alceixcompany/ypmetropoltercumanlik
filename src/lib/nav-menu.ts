import { translationLanguages } from '@/lib/translation-languages';

export type MenuLink = { href: string; label: string };
export type MenuColumn = { title: string; links: readonly MenuLink[] };
export type MegaMenu = {
  key: string;
  label: string;
  href: string;
  intro: string;
  columns: readonly MenuColumn[];
  footer: MenuLink;
};

const l = (slug: string, label: string): MenuLink => ({ href: `/${slug}`, label });

const serviceMenu: MegaMenu = {
  key: 'hizmetler',
  label: 'Hizmetlerimiz',
  href: '/hizmetlerimiz',
  intro: 'Resmî, uzmanlık gerektiren ve sözlü tercüme hizmetlerimiz.',
  columns: [
    {
      title: 'Resmî & Onaylı',
      links: [
        l('yeminli-tercume', 'Yeminli Tercüme'),
        l('noter-onayli-tercume', 'Noter Onaylı Tercüme'),
        l('apostil-onayi', 'Apostil Onayı'),
        l('yurt-disindan-noter-onayli-tercume', 'Yurt Dışından Noter Onaylı'),
        l('noter-tercumani', 'Noter Tercümanı'),
        l('tapu-tercumani', 'Tapu Tercümanı'),
        l('pasaport-tercumesi', 'Pasaport Tercümesi'),
        l('diploma-transkript-tercumesi', 'Diploma ve Transkript'),
        l('vize-evraklari-tercumesi', 'Vize Evrakları Tercümesi'),
        l('yabanci-evlilik', 'Yabancı Evlilik İşlemleri'),
      ],
    },
    {
      title: 'Uzmanlık Alanları',
      links: [
        l('hukuki-tercume', 'Hukuki Tercüme'),
        l('mahkeme-karari-tercumesi', 'Mahkeme Kararı Tercümesi'),
        l('sirket-evraklari-tercumesi', 'Şirket Evrakları Tercümesi'),
        l('tibbi-tercume', 'Tıbbi Tercüme'),
        l('teknik-tercume', 'Teknik Tercüme'),
        l('akademik-tercume', 'Akademik Tercüme'),
        l('ekonomi-ve-finans-tercume', 'Ekonomi ve Finans'),
        l('patent-tercume', 'Patent Tercümesi'),
        l('web-site-tercume', 'Web Sitesi Tercümesi'),
      ],
    },
    {
      title: 'Sözlü & Diğer',
      links: [
        l('sozlu-tercume', 'Sözlü Tercüme'),
        l('ardil-tercume', 'Ardıl Tercüme'),
        l('simultane-tercume', 'Simultane Tercüme'),
        l('online-tercuman', 'Online Tercüman'),
        l('fuar-tercumani', 'Fuar Tercümanı'),
        l('hastane-tercumani', 'Hastane Tercümanı'),
        l('isaret-dili-tercumesi', 'İşaret Dili Tercümesi'),
        l('acil-tercume', 'Acil Tercüme'),
        l('kurumsal-tercume', 'Kurumsal Tercüme'),
        l('yazili-tercume', 'Yazılı Tercüme'),
        l('redaksiyon', 'Redaksiyon'),
        l('desifre', 'Deşifre'),
      ],
    },
  ],
  footer: { href: '/hizmetlerimiz', label: 'Tüm hizmetleri gör' },
};

const half = Math.ceil(translationLanguages.length / 2);
const languageLinks = translationLanguages.map((language) => l(language.slug, `${language.name} Tercüme`));

const languageMenu: MegaMenu = {
  key: 'diller',
  label: 'Dillerimiz',
  href: '/dillerimiz',
  intro: 'Yeminli tercüman kadromuzla çalıştığımız başlıca diller.',
  columns: [
    { title: 'Diller', links: languageLinks.slice(0, half) },
    { title: ' ', links: languageLinks.slice(half) },
  ],
  footer: { href: '/hizmet-dillerimiz', label: 'Tüm tercüme dillerimiz' },
};

const areaMenu: MegaMenu = {
  key: 'bolgeler',
  label: 'Hizmet Bölgeleri',
  href: '/hizmet-bolgelerimiz',
  intro: 'Ofisimiz Mecidiyeköy’de; Şişli, Beşiktaş ve çevresine hızlı hizmet.',
  columns: [
    {
      title: 'Şişli',
      links: [
        l('mecidiyekoy-tercume', 'Mecidiyeköy Tercüme'),
        l('sisli-tercume-burosu', 'Şişli Tercüme Bürosu'),
        l('fulya-tercume', 'Fulya Tercüme'),
        l('gayrettepe-tercume', 'Gayrettepe Tercüme'),
        l('nisantasi-tercume', 'Nişantaşı Tercüme'),
        l('osmanbey-tercume', 'Osmanbey Tercüme'),
        l('pangalti-tercume', 'Pangaltı Tercüme'),
        l('harbiye-tercume', 'Harbiye Tercüme'),
        l('bomonti-tercume', 'Bomonti Tercüme'),
        l('caglayan-tercume', 'Çağlayan Tercüme'),
        l('okmeydani-tercume', 'Okmeydanı Tercüme'),
      ],
    },
    {
      title: 'Beşiktaş & Çevresi',
      links: [
        l('besiktas-tercume', 'Beşiktaş Tercüme'),
        l('levent-tercume', 'Levent Tercüme'),
        l('etiler-tercume', 'Etiler Tercüme'),
        l('bebek-tercume', 'Bebek Tercüme'),
        l('ortakoy-tercume', 'Ortaköy Tercüme'),
        l('maslak-tercume', 'Maslak Tercüme'),
        l('kagithane-tercume', 'Kağıthane Tercüme'),
        l('taksim-tercume', 'Taksim Tercüme'),
      ],
    },
  ],
  footer: { href: '/hizmet-bolgelerimiz', label: 'Tüm hizmet bölgeleri' },
};

export const megaMenus: readonly MegaMenu[] = [serviceMenu, languageMenu, areaMenu];
