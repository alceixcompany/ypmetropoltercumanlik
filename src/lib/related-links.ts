/**
 * Mevcut güçlü Türkçe sayfalardan yeni yurt dışı / yabancı odaklı sayfalara iç linkler.
 * LandingPage.related tanımlı değilse [slug] şablonu bunları 'İlgili sayfalar' olarak gösterir.
 */
export const extraRelatedLinks: Record<string, readonly { label: string; href: string }[]> = {
  'noter-onayli-tercume': [
    { label: 'Yurt dışından noter onaylı tercüme', href: '/yurt-disindan-noter-onayli-tercume' },
    { label: 'Almanya’dan noter onaylı tercüme', href: '/almanya-noter-onayli-tercume' },
    { label: 'Tapu tercümanı', href: '/tapu-tercumani' },
    { label: 'İkamet izni belge tercümesi', href: '/ikamet-izni-belge-tercumesi' },
    { label: 'Yatırım yoluyla vatandaşlık belge tercümesi', href: '/yatirim-yoluyla-vatandaslik-tercume' },
    { label: 'Online tercüman', href: '/online-tercuman' },
  ],
  'apostil-onayi': [
    { label: 'Yurt dışından noter onaylı tercüme', href: '/yurt-disindan-noter-onayli-tercume' },
    { label: 'Almanya’dan noter onaylı tercüme', href: '/almanya-noter-onayli-tercume' },
    { label: 'Hollanda’dan noter onaylı tercüme', href: '/hollanda-noter-onayli-tercume' },
    { label: 'İkamet izni belge tercümesi', href: '/ikamet-izni-belge-tercumesi' },
    { label: 'Yatırım yoluyla vatandaşlık belge tercümesi', href: '/yatirim-yoluyla-vatandaslik-tercume' },
  ],
  'yeminli-tercume': [
    { label: 'Yurt dışından noter onaylı tercüme', href: '/yurt-disindan-noter-onayli-tercume' },
    { label: 'Tapu tercümanı', href: '/tapu-tercumani' },
    { label: 'Yatırım yoluyla vatandaşlık belge tercümesi', href: '/yatirim-yoluyla-vatandaslik-tercume' },
    { label: 'İkamet izni belge tercümesi', href: '/ikamet-izni-belge-tercumesi' },
    { label: 'Online tercüman', href: '/online-tercuman' },
  ],
  'pasaport-tercumesi': [
    { label: 'Tapu tercümanı', href: '/tapu-tercumani' },
    { label: 'İkamet izni belge tercümesi', href: '/ikamet-izni-belge-tercumesi' },
    { label: 'Yatırım yoluyla vatandaşlık belge tercümesi', href: '/yatirim-yoluyla-vatandaslik-tercume' },
    { label: 'Yurt dışından noter onaylı tercüme', href: '/yurt-disindan-noter-onayli-tercume' },
  ],
  'sozlu-tercume': [
    { label: 'Online tercüman', href: '/online-tercuman' },
    { label: 'Tapu tercümanı', href: '/tapu-tercumani' },
  ],
  'simultane-tercume': [
    { label: 'Online tercüman', href: '/online-tercuman' },
  ],
  'ardil-tercume': [
    { label: 'Online tercüman', href: '/online-tercuman' },
    { label: 'Tapu tercümanı', href: '/tapu-tercumani' },
  ],
  'almanca-tercume': [
    { label: 'Almanya’dan noter onaylı tercüme', href: '/almanya-noter-onayli-tercume' },
    { label: 'Avusturya’dan noter onaylı tercüme', href: '/avusturya-noter-onayli-tercume' },
    { label: 'İsviçre’den noter onaylı tercüme', href: '/isvicre-noter-onayli-tercume' },
    { label: 'Yurt dışından noter onaylı tercüme', href: '/yurt-disindan-noter-onayli-tercume' },
  ],
  'ingilizce-tercume': [
    { label: 'İngiltere’den noter onaylı tercüme', href: '/ingiltere-noter-onayli-tercume' },
    { label: 'ABD’den noter onaylı tercüme', href: '/abd-noter-onayli-tercume' },
    { label: 'Kanada’dan noter onaylı tercüme', href: '/kanada-noter-onayli-tercume' },
    { label: 'Avustralya’dan noter onaylı tercüme', href: '/avustralya-noter-onayli-tercume' },
    { label: 'Yurt dışından noter onaylı tercüme', href: '/yurt-disindan-noter-onayli-tercume' },
  ],
  'hollandaca-tercume': [
    { label: 'Hollanda’dan noter onaylı tercüme', href: '/hollanda-noter-onayli-tercume' },
    { label: 'Belçika’dan noter onaylı tercüme', href: '/belcika-noter-onayli-tercume' },
    { label: 'Yurt dışından noter onaylı tercüme', href: '/yurt-disindan-noter-onayli-tercume' },
  ],
  'fransizca-tercume': [
    { label: 'Fransa’dan noter onaylı tercüme', href: '/fransa-noter-onayli-tercume' },
    { label: 'Belçika’dan noter onaylı tercüme', href: '/belcika-noter-onayli-tercume' },
    { label: 'Kanada’dan noter onaylı tercüme', href: '/kanada-noter-onayli-tercume' },
    { label: 'Yurt dışından noter onaylı tercüme', href: '/yurt-disindan-noter-onayli-tercume' },
  ],
  'rusca-tercume': [
    { label: 'Tapu tercümanı', href: '/tapu-tercumani' },
    { label: 'İkamet izni belge tercümesi', href: '/ikamet-izni-belge-tercumesi' },
    { label: 'Yatırım yoluyla vatandaşlık belge tercümesi', href: '/yatirim-yoluyla-vatandaslik-tercume' },
    { label: 'Online tercüman', href: '/online-tercuman' },
  ],
  'arapca-tercume': [
    { label: 'Tapu tercümanı', href: '/tapu-tercumani' },
    { label: 'Yatırım yoluyla vatandaşlık belge tercümesi', href: '/yatirim-yoluyla-vatandaslik-tercume' },
    { label: 'İkamet izni belge tercümesi', href: '/ikamet-izni-belge-tercumesi' },
    { label: 'Online tercüman', href: '/online-tercuman' },
  ],
  'yabanci-evlilik': [
    { label: 'İkamet izni belge tercümesi', href: '/ikamet-izni-belge-tercumesi' },
    { label: 'Yurt dışından noter onaylı tercüme', href: '/yurt-disindan-noter-onayli-tercume' },
    { label: 'Yatırım yoluyla vatandaşlık belge tercümesi', href: '/yatirim-yoluyla-vatandaslik-tercume' },
  ],
  'hukuki-tercume': [
    { label: 'Yurt dışından noter onaylı tercüme', href: '/yurt-disindan-noter-onayli-tercume' },
    { label: 'Tapu tercümanı', href: '/tapu-tercumani' },
    { label: 'Online tercüman', href: '/online-tercuman' },
  ],
  'diploma-transkript-tercumesi': [
    { label: 'Yurt dışından noter onaylı tercüme', href: '/yurt-disindan-noter-onayli-tercume' },
    { label: 'İkamet izni belge tercümesi', href: '/ikamet-izni-belge-tercumesi' },
  ],
  'vize-evraklari-tercumesi': [
    { label: 'Yurt dışından noter onaylı tercüme', href: '/yurt-disindan-noter-onayli-tercume' },
    { label: 'İkamet izni belge tercümesi', href: '/ikamet-izni-belge-tercumesi' },
  ],
  'mecidiyekoy-tercume': [
    { label: 'Yurt dışından noter onaylı tercüme', href: '/yurt-disindan-noter-onayli-tercume' },
    { label: 'Online tercüman', href: '/online-tercuman' },
    { label: 'Tapu tercümanı', href: '/tapu-tercumani' },
  ],
  'sisli-tercume-burosu': [
    { label: 'Yurt dışından noter onaylı tercüme', href: '/yurt-disindan-noter-onayli-tercume' },
    { label: 'Online tercüman', href: '/online-tercuman' },
    { label: 'Tapu tercümanı', href: '/tapu-tercumani' },
  ],
};
