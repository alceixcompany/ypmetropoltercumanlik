/**
 * Şablondan üretilen dil, semt ve hizmet sayfalarına sayfaya özgü içerik.
 * Google bu sayfaları kardeşlerine çok benzer bulduğu için dizine almıyordu
 * (Search Console: "Tarandı / Keşfedildi – şu anda dizine eklenmiş değil").
 */
import type { LandingFaq, LandingPage, LandingSection } from '@/lib/landing-pages';

type Link = { label: string; href: string };
type Extra = { sections: readonly LandingSection[]; faqs?: readonly LandingFaq[]; related?: readonly Link[] };

const l = (label: string, slug: string): Link => ({ label, href: '/' + slug });
const hubLink = l('Mecidiyeköy tercüme bürosu', 'mecidiyekoy-tercume');
const abroad = l('Yurt dışından noter onaylı tercüme', 'yurt-disindan-noter-onayli-tercume');
const notary = l('Noter onaylı tercüme', 'noter-onayli-tercume');
const sworn = l('Yeminli tercüme', 'yeminli-tercume');
const online = l('Online tercüman', 'online-tercuman');

function lang(title: string, paragraphs: string[], bullets: string[], faq: LandingFaq, related: Link[]): Extra {
  return { sections: [{ title, paragraphs, bullets }], faqs: [faq], related: [...related, sworn, notary] };
}

function area(title: string, paragraphs: string[], bullets: string[], faq: LandingFaq, neighbours: Link[]): Extra {
  return { sections: [{ title, paragraphs, bullets }], faqs: [faq], related: [hubLink, ...neighbours, online] };
}

export const pageExtras: Record<string, Extra> = {
  // ---------- Diller ----------
  'azerice-tercume': lang(
    'Azerice belgelerde isim ve alfabe uyumu',
    ['Azerbaycan’da düzenlenen belgeler Latin alfabesiyle yazılır, ancak eski tarihli belgelerde Kiril alfabesi görülebilir. İsimlerdeki ə, x ve q gibi harflerin Türkçe karşılıkları, pasaport ve nüfus kayıtlarındaki yazımla birlikte kontrol edilir.', 'Türkiye’de öğrenim, evlilik ve ikamet işlemleri için en sık doğum belgesi, evlilik şahadetnamesi ve diploma çevrilir.'],
    ['Doğum ve evlilik şahadetnamesi', 'Diploma ve transkript', 'Kiril alfabeli eski belgeler', 'Ticari sicil ve vergi belgeleri'],
    { question: 'Azerice ile Türkçe çok benzer, yine de yeminli tercüme gerekir mi?', answer: 'Evet. Resmî kurumlar Azerice belgelerin yeminli tercüman tarafından Türkçeye çevrilmesini ister; benzer görünen kelimeler hukuki metinlerde farklı anlam taşıyabilir.' },
    [l('Özbekçe tercüme', 'ozbekce-tercume'), l('Rusça tercüme', 'rusca-tercume')],
  ),
  'cince-tercume': lang(
    'Çince belgelerde karakter ve isim yazımı',
    ['Çin ana karası basitleştirilmiş, Tayvan ve Hong Kong ise geleneksel karakter kullanır. Belgenin hangi bölgeden geldiği ve çevirinin nerede kullanılacağı başta belirlenir.', 'Çince isimler Türkçe metinde pinyin ile yazılır; pasaporttaki Latin harfli yazım varsa o esas alınır. Ticari belgelerde şirket unvanı ve kaşe metni ayrıca çevrilir.'],
    ['Ticari sözleşme ve proforma fatura', 'Şirket sicil (iş lisansı) belgeleri', 'Diploma ve noter belgeleri', 'Ürün ve teknik dokümanlar'],
    { question: 'Çin’den gelen noter belgeleri Türkiye’de nasıl kullanılır?', answer: 'Çin 2023’te Apostil Sözleşmesi’ne katıldı; yeni belgelerde apostil, eski belgelerde konsolosluk tasdiki görülebilir. Tasdik kontrol edildikten sonra belge Türkçeye çevrilir ve gerekiyorsa noter onayına sunulur.' },
    [l('Japonca tercüme', 'japonca-tercume'), l('Korece tercüme', 'korece-tercume')],
  ),
  'ispanyolca-tercume': lang(
    'İspanya ve Latin Amerika belgeleri',
    ['İspanyolca belgeler İspanya’dan ya da Meksika, Arjantin, Kolombiya gibi Latin Amerika ülkelerinden gelebilir. Resmî terimler ve tarih biçimleri ülkeye göre değiştiği için belgenin kaynağı dikkate alınır.', 'İspanyolca isimlerde iki soyadı kullanılır; Türkçe tercümede her iki soyadı pasaporttaki sırayla korunur.'],
    ['Doğum ve evlilik belgeleri (acta / partida)', 'Sabıka kaydı (certificado de antecedentes)', 'Diploma ve not dökümü', 'Ticari ve hukuki sözleşmeler'],
    { question: 'İki soyadı olan isimler nasıl çevrilir?', answer: 'Her iki soyadı da pasaporttaki yazım ve sırayla korunur; Türk kayıtlarında farklı bir yazım varsa bunu bize iletmeniz önerilir.' },
    [l('Portekizce tercüme', 'portekizce-tercume'), l('İtalyanca tercüme', 'italyanca-tercume')],
  ),
  'hollandaca-tercume': lang(
    'Hollanda ve Belçika belgeleri',
    ['Hollandaca belgeler Hollanda’dan ve Belçika’nın Flaman bölgesinden gelir. Belediye (gemeente) kayıtları, uittreksel BRP ve mahkeme kararları en sık çevrilen belgelerdir.', 'Hollanda’da yaşayan Türk vatandaşlarının Türkiye’deki tapu, miras ve nüfus işlemleri için gereken tercümeler online olarak başlatılabilir.'],
    ['Geboorteakte ve huwelijksakte', 'Uittreksel BRP', 'Echtscheidingsvonnis', 'Rijbewijs ve diploma'],
    { question: 'Hollanda’dan belgemi gönderip Türkiye’de noter onaylı tercüme yaptırabilir miyim?', answer: 'Evet. Apostilli belgenizin taramasını gönderebilirsiniz; tercüme ve noter onayı İstanbul’da yapılır.' },
    [l('Hollanda’dan noter onaylı tercüme', 'hollanda-noter-onayli-tercume'), l('Belçika’dan noter onaylı tercüme', 'belcika-noter-onayli-tercume'), abroad],
  ),
  'italyanca-tercume': lang(
    'İtalyanca resmî ve ticari belgeler',
    ['İtalya’dan gelen belgelerde belediye nüfus kayıtları (certificato / estratto) ve noter belgeleri sık görülür. Türkiye ile İtalya arasındaki ticari ilişkiler nedeniyle sözleşme, katalog ve teknik doküman çevirileri de yoğundur.', 'İtalyanca tarih, adres ve unvan kısaltmaları Türkçe tercümede açık biçimde verilir.'],
    ['Estratto di nascita / di matrimonio', 'Certificato del casellario giudiziale', 'Ticari sözleşmeler ve faturalar', 'Makine ve tekstil teknik dokümanları'],
    { question: 'İtalyan belgeleri için apostil gerekir mi?', answer: 'İtalya Apostil Sözleşmesi’ne taraftır; Türkiye’de resmî kurumda kullanılacak İtalyan belgeleri için genellikle apostil istenir. Kesin şartı kurumdan teyit edin.' },
    [l('İspanyolca tercüme', 'ispanyolca-tercume'), l('Fransızca tercüme', 'fransizca-tercume')],
  ),
  'arapca-tercume': lang(
    'Arapça belgelerde ülke ve isim farklılıkları',
    ['Arapça belgeler Suudi Arabistan, BAE, Irak, Suriye, Mısır, Ürdün ve Fas gibi farklı ülkelerden gelir; resmî terimler ve tarih sistemleri (miladi / hicri) ülkeye göre değişir. Hicri tarihler tercümede miladi karşılıklarıyla birlikte verilebilir.', 'Arapça isimlerin Latin harfli yazımı belgeler arasında farklılık gösterebilir; pasaporttaki yazım esas alınır.'],
    ['Doğum ve evlilik belgeleri', 'Diploma ve denklik belgeleri', 'Tapu, vekâletname ve vatandaşlık başvurusu belgeleri', 'Ticari sözleşmeler'],
    { question: 'Hicri tarihli belgeler nasıl çevrilir?', answer: 'Hicri tarih korunur ve gerektiğinde miladi karşılığı eklenir; kurumun beklentisine göre yazım netleştirilir.' },
    [l('Tapu tercümanı', 'tapu-tercumani'), l('Yatırım yoluyla vatandaşlık belge tercümesi', 'yatirim-yoluyla-vatandaslik-tercume'), l('İbranice tercüme', 'ibranice-tercume')],
  ),
  'japonca-tercume': lang(
    'Japonca belgelerde yazı sistemleri',
    ['Japonca metinler kanji, hiragana ve katakana birlikte kullanılarak yazılır. Resmî belgelerde koseki (aile kaydı) ve juminhyo (ikamet kaydı) gibi Türk sisteminde birebir karşılığı olmayan belgeler açıklayıcı biçimde çevrilir.', 'Japon şirketleriyle yapılan teknik ve ticari yazışmalarda terminoloji listesi oluşturulması önerilir.'],
    ['Koseki ve juminhyo', 'Diploma ve transkript', 'Teknik dokümanlar ve kılavuzlar', 'Ticari sözleşmeler'],
    { question: 'Koseki belgesi Türkiye’de nerede istenir?', answer: 'Evlilik ve nüfus işlemlerinde aile durumunu göstermek için istenebilir. Apostil ve tercüme sonrası ilgili kuruma sunulur; şartı kurumdan teyit edin.' },
    [l('Çince tercüme', 'cince-tercume'), l('Korece tercüme', 'korece-tercume')],
  ),
  'portekizce-tercume': lang(
    'Portekiz ve Brezilya Portekizcesi',
    ['Portekizce belgeler Portekiz’den, Brezilya’dan ya da Angola, Mozambik gibi ülkelerden gelebilir. Brezilya ve Portekiz kullanımı arasında yazım ve terim farkları vardır; belgenin kaynağı ve hedefi buna göre belirlenir.', 'Portekizce isimlerde birden çok soyadı bulunabilir; pasaporttaki sıra korunur.'],
    ['Certidão de nascimento / casamento', 'Sabıka kaydı (certidão de antecedentes)', 'Diploma ve histórico escolar', 'Ticari belgeler'],
    { question: 'Brezilya belgelerinde apostil var mı?', answer: 'Brezilya Apostil Sözleşmesi’ne taraftır; Türkiye’de kullanılacak Brezilya belgeleri için genellikle apostil istenir.' },
    [l('İspanyolca tercüme', 'ispanyolca-tercume'), abroad],
  ),
  'ozbekce-tercume': lang(
    'Özbekçe belgelerde Kiril ve Latin alfabe',
    ['Özbekistan’da Latin alfabesine geçilmiş olsa da birçok resmî belge hâlâ Kiril alfabesiyle ya da Rusça-Özbekçe iki dilli düzenlenir. Tercümede belgenin hangi dil ve alfabeyle yazıldığı ayrıca belirtilir.', 'İsimlerin Türkçe yazımı pasaport ve Türkiye’deki ikamet kayıtlarıyla uyumlu hale getirilir.'],
    ['Doğum ve evlilik belgeleri', 'Diploma ve transkript', 'Sabıka kaydı', 'Çalışma ve ikamet izni belgeleri'],
    { question: 'Rusça-Özbekçe iki dilli belge nasıl çevrilir?', answer: 'Belgenin her iki dildeki bilgileri karşılaştırılır; farklılık varsa tercümede not edilir ve isimler pasaporttaki yazımla eşleştirilir.' },
    [l('Rusça tercüme', 'rusca-tercume'), l('Azerice tercüme', 'azerice-tercume'), l('İkamet izni belge tercümesi', 'ikamet-izni-belge-tercumesi')],
  ),
  'sirpca-tercume': lang(
    'Sırpça belgelerde Kiril ve Latin yazım',
    ['Sırpça hem Kiril hem Latin alfabesiyle yazılır; resmî belgelerde genellikle Kiril kullanılır. Bosna-Hersek, Karadağ ve Hırvatistan kaynaklı belgelerde dil ve terim farklılıkları dikkate alınır.', 'İsimlerdeki ć, č, đ, š, ž gibi harfler pasaporttaki yazımla korunur.'],
    ['İzvod iz matične knjige (doğum / evlilik kaydı)', 'Diploma ve not belgeleri', 'Mahkeme kararları', 'Ticari belgeler'],
    { question: 'Kiril alfabeli Sırpça belgeler çevrilebilir mi?', answer: 'Evet. Kiril ya da Latin alfabeli Sırpça belgeler yeminli tercümanla Türkçeye çevrilir.' },
    [l('Rusça tercüme', 'rusca-tercume'), l('Yunanca tercüme', 'yunanca-tercume')],
  ),
  'rusca-tercume': lang(
    'Rusça belgeler ve BDT ülkeleri',
    ['Rusça belgeler Rusya’nın yanında Ukrayna, Belarus, Kazakistan, Kırgızistan ve diğer BDT ülkelerinden gelir. Kiril harfli isimler Türkçe metinde pasaporttaki Latin yazımla verilir; baba adı (otçestvo) ayrıca korunur.', 'İstanbul’da yaşayan Rusça konuşanların en sık ihtiyaç duyduğu tercümeler ikamet izni, evlilik, tapu ve banka işlemleri içindir.'],
    ['Pasaport ve iç pasaport', 'Doğum, evlilik ve boşanma belgeleri', 'Справка о несудимости (sabıka kaydı)', 'Diploma ve приложение'],
    { question: 'Baba adı (otçestvo) tercümede nasıl yazılır?', answer: 'Belgede yer alıyorsa korunur ve pasaporttaki Latin yazımla uyumlu şekilde Türkçe metne aktarılır.' },
    [l('Rusça sayfa: перевод документов в Стамбуле', 'ru/perevod-dokumentov-stambul'), l('Tapu tercümanı', 'tapu-tercumani'), l('İkamet izni belge tercümesi', 'ikamet-izni-belge-tercumesi')],
  ),
  'korece-tercume': lang(
    'Korece belgeler ve Hangıl yazımı',
    ['Korece belgeler Hangıl alfabesiyle yazılır; bazı resmî belgelerde Çince karakterli (hanja) isimler de bulunur. Aile ilişkileri belgesi gibi Türk sisteminde birebir karşılığı olmayan belgeler açıklayıcı biçimde çevrilir.', 'Kore ile ticari ve akademik iş birliklerinde sözleşme ve teknik doküman çevirileri öne çıkar.'],
    ['Aile ilişkileri belgesi', 'Diploma ve transkript', 'Teknik ve ticari belgeler', 'Sabıka kaydı'],
    { question: 'Kore belgeleri için apostil gerekir mi?', answer: 'Güney Kore Apostil Sözleşmesi’ne taraftır; Türkiye’de kullanılacak belgeler için genellikle apostil istenir.' },
    [l('Japonca tercüme', 'japonca-tercume'), l('Çince tercüme', 'cince-tercume')],
  ),
  'almanca-tercume': lang(
    'Almanya, Avusturya ve İsviçre belgeleri',
    ['Almanca belgeler Almanya’nın yanında Avusturya ve İsviçre’den de gelir; Meldezettel ya da Personenstandsausweis gibi ülkeye özgü belgeler doğru karşılıklarıyla çevrilir. Umlaut’lu isimler (ä, ö, ü, ß) pasaport ve nüfus kaydındaki yazımla eşleştirilir.', 'Almanya’da yaşayan Türk vatandaşları Türkiye’deki tapu, miras ve nüfus işlemleri için tercümeyi online başlatabilir.'],
    ['Geburtsurkunde ve Heiratsurkunde', 'Scheidungsurteil', 'Führungszeugnis', 'Zeugnis ve diploma'],
    { question: 'Almanya’da yaşıyorum, Türkiye’ye gelmeden tercüme yaptırabilir miyim?', answer: 'Evet. Apostilli belgenizin taramasını gönderebilirsiniz; tercüme ve noter onayı İstanbul’da yapılır.' },
    [l('Almanya’dan noter onaylı tercüme', 'almanya-noter-onayli-tercume'), l('Avusturya’dan noter onaylı tercüme', 'avusturya-noter-onayli-tercume'), l('İsviçre’den noter onaylı tercüme', 'isvicre-noter-onayli-tercume'), l('Beglaubigte Übersetzung Türkisch', 'de/beglaubigte-uebersetzung-tuerkisch')],
  ),
  'hintce-tercume': lang(
    'Hintçe ve Hindistan kaynaklı belgeler',
    ['Hindistan’da resmî belgeler çoğunlukla İngilizce düzenlenir; Hintçe (Devanagari alfabesi) ya da bölgesel dillerde düzenlenen belgeler de görülebilir. Belgenin dili belirlendikten sonra uygun tercüman seçilir.', 'Hindistan ile ticaret, sağlık turizmi ve eğitim alanında belge ve sözleşme çevirileri öne çıkar.'],
    ['Doğum ve evlilik sertifikaları', 'Diploma ve transkript', 'Tıbbi raporlar', 'Ticari sözleşmeler'],
    { question: 'Hindistan belgem İngilizce, Hintçe tercümana gerek var mı?', answer: 'İngilizce düzenlenmiş belgeler İngilizce-Türkçe yeminli tercümeyle çevrilir; Hintçe metin içeren bölümler varsa ayrıca değerlendirilir.' },
    [l('İngilizce tercüme', 'ingilizce-tercume'), l('Tıbbi tercüme', 'tibbi-tercume')],
  ),
  'ingilizce-tercume': lang(
    'İngiltere, ABD, Kanada ve Avustralya belgeleri',
    ['İngilizce belgeler farklı ülkelerin resmî sistemlerinden gelir: İngiltere’de kısa ve tam doğum belgesi, ABD’de eyalet bazlı kayıtlar, Kanada’da İngilizce-Fransızca belgeler görülür. Tercümede belgenin hangi ülkeye ait olduğu dikkate alınır.', 'Türk belgelerinin İngilizce tercümesi vize, yurt dışı eğitim ve iş başvuruları için en sık istenen hizmetlerdendir.'],
    ['Birth / marriage certificate', 'Police certificate (ACRO, FBI, RCMP)', 'Diploma ve transcript', 'Vize ve başvuru belgeleri'],
    { question: 'İngiltere’deki bir kurum Türkiye’de yapılan tercümeyi kabul eder mi?', answer: 'Kuruma göre değişir; bazı kurumlar tercümanın doğruluk beyanını, bazıları apostil ister. Başvuru öncesinde kurumdan teyit etmeniz önerilir.' },
    [l('İngiltere’den noter onaylı tercüme', 'ingiltere-noter-onayli-tercume'), l('ABD’den noter onaylı tercüme', 'abd-noter-onayli-tercume'), l('Kanada’dan noter onaylı tercüme', 'kanada-noter-onayli-tercume'), l('Avustralya’dan noter onaylı tercüme', 'avustralya-noter-onayli-tercume')],
  ),
  'ibranice-tercume': lang(
    'İbranice belgeler ve sağdan sola yazım',
    ['İbranice sağdan sola yazılır ve belgelerde İbrani takvimine göre tarihler bulunabilir. Tercümede tarihler miladi karşılıklarıyla verilir, isimler pasaporttaki Latin yazımla eşleştirilir.', 'İsrail kaynaklı nüfus, eğitim ve ticari belgeler yeminli tercümanla Türkçeye çevrilir.'],
    ['Doğum ve evlilik belgeleri', 'Diploma ve not belgeleri', 'Noter belgeleri', 'Ticari sözleşmeler'],
    { question: 'İbrani takvimli tarihler nasıl çevrilir?', answer: 'Belgedeki tarih korunur, gerektiğinde miladi karşılığı eklenir.' },
    [l('Arapça tercüme', 'arapca-tercume'), abroad],
  ),
  'fransizca-tercume': lang(
    'Fransa, Belçika, İsviçre ve Kanada belgeleri',
    ['Fransızca belgeler Fransa’nın yanında Belçika, İsviçre, Kanada (Québec) ve Kuzey Afrika ülkelerinden gelir. Fransız nüfus belgelerindeki kenar şerhleri (mentions marginales) hukuki anlam taşıdığı için atlanmadan çevrilir.', 'Tam suret (copie intégrale) ve özet (extrait) belgeler arasındaki fark tercümede korunur.'],
    ['Acte de naissance / de mariage', 'Livret de famille', 'Jugement de divorce', 'Extrait de casier judiciaire'],
    { question: 'Fransız doğum belgesinin tam sureti mi gerekir?', answer: 'Türk kurumları çoğu işlemde anne-baba bilgilerini içeren tam sureti ister; kesin şartı kurumdan teyit edin.' },
    [l('Fransa’dan noter onaylı tercüme', 'fransa-noter-onayli-tercume'), l('Belçika’dan noter onaylı tercüme', 'belcika-noter-onayli-tercume'), l('Kanada’dan noter onaylı tercüme', 'kanada-noter-onayli-tercume')],
  ),
  'lehce-tercume': lang(
    'Lehçe belgelerde özel harfler ve isimler',
    ['Lehçede ą, ć, ę, ł, ń, ó, ś, ź, ż gibi özel harfler bulunur ve isimler cinsiyete göre farklı ek alabilir (Kowalski / Kowalska). Tercümede isimler pasaporttaki yazımla birebir korunur.', 'Polonya ile ticaret, lojistik ve üretim alanındaki iş birlikleri nedeniyle sözleşme ve teknik doküman çevirileri de sık istenir.'],
    ['Akt urodzenia / akt małżeństwa', 'Zaświadczenie o niekaralności (sabıka kaydı)', 'Dyplom ve suplement', 'Lojistik ve ticari belgeler'],
    { question: 'Lehçe soyadları kadın ve erkek için farklı yazılıyor, tercümede ne olur?', answer: 'Belgedeki yazım korunur; aile üyelerinin soyadlarındaki farklılık açıklamaya gerek kalmadan pasaporttaki haliyle aktarılır.' },
    [l('Çekçe tercüme', 'cekce-tercume'), l('Almanca tercüme', 'almanca-tercume')],
  ),
  'yunanca-tercume': lang(
    'Yunanca belgelerde alfabe ve isim yazımı',
    ['Yunanca belgeler Yunan alfabesiyle yazılır; isimlerin Latin harfli karşılıkları pasaporta göre belirlenir. Yunanistan ve Kıbrıs kaynaklı belgelerde kurum adları ve unvanlar resmî karşılıklarıyla çevrilir.', 'Miras, tapu ve aile kayıtlarıyla ilgili eski tarihli belgelerde el yazısı bölümler ayrıca incelenir.'],
    ['Ληξιαρχική πράξη (doğum / evlilik kaydı)', 'Miras ve tapu belgeleri', 'Diploma', 'Ticari belgeler'],
    { question: 'Eski el yazısı Yunanca belgeler çevrilebilir mi?', answer: 'Okunaklı olduğu sürece çevrilebilir; okunamayan bölümler tercümede belirtilir.' },
    [l('Sırpça tercüme', 'sirpca-tercume'), abroad],
  ),
  'cekce-tercume': lang(
    'Çekçe belgeler ve Orta Avrupa iş birlikleri',
    ['Çekçede č, ř, š, ž, ě gibi özel harfler bulunur ve kadın soyadları -ová ekiyle yazılır. Tercümede isimler pasaporttaki yazımla korunur.', 'Çekya ile otomotiv, makine ve turizm alanındaki iş birlikleri nedeniyle teknik doküman, sözleşme ve sertifika çevirileri öne çıkar.'],
    ['Rodný list / oddací list', 'Výpis z rejstříku trestů (sabıka kaydı)', 'Diploma ve not belgeleri', 'Teknik ve ticari belgeler'],
    { question: 'Çek belgeleri için apostil gerekir mi?', answer: 'Çekya Apostil Sözleşmesi’ne taraftır; Türkiye’de resmî kurumda kullanılacak belgeler için genellikle apostil istenir.' },
    [l('Lehçe tercüme', 'lehce-tercume'), l('Teknik tercüme', 'teknik-tercume')],
  ),

  // ---------- Hizmetler ----------
  'acil-tercume': {
    sections: [{
      title: 'Acil tercümede süreyi ne belirler?',
      paragraphs: ['Acil teslimin mümkün olup olmadığı belgenin sayfa sayısına, dile, el yazısı ya da okunması zor bölümlere ve noter onayı gerekip gerekmediğine bağlıdır. Noter onayı gereken işlerde noterin çalışma saatleri de teslim planını etkiler.', 'Randevu tarihinizi ve belgeyi kabul edecek kurumu en başta bildirmeniz, en uygun teslim planının çıkarılmasını sağlar.'],
      bullets: ['Belgeyi okunaklı tarayın veya fotoğraflayın', 'Randevu tarih ve saatini yazın', 'Noter onayı ya da apostil gerekip gerekmediğini belirtin', 'Teslim şeklini (dijital / basılı) seçin'],
    }],
    faqs: [{ question: 'Akşam veya hafta sonu acil tercüme yapılıyor mu?', answer: 'Belgenin dili ve uzunluğuna göre değerlendirilir. Noter onayı gereken işlerde noterlerin çalışma saatleri dikkate alınır.' }],
    related: [l('Vize evrakları tercümesi', 'vize-evraklari-tercumesi'), l('Pasaport tercümesi', 'pasaport-tercumesi'), notary, online],
  },
  'ardil-tercume': {
    sections: [{
      title: 'Ardıl tercüme hangi toplantılara uygun?',
      paragraphs: ['Ardıl tercümede konuşmacı kısa bölümler hâlinde konuşur, tercüman bu bölümleri diğer dile aktarır. Ekipman gerektirmediği için noter işlemleri, tapu randevuları, birebir iş görüşmeleri ve fabrika ziyaretleri için uygundur.', 'Görüşme süresi tercüme nedeniyle yaklaşık iki katına çıkabilir; toplantı planı buna göre yapılmalıdır.'],
      bullets: ['Noter ve tapu işlemleri', 'Birebir iş görüşmeleri', 'Fabrika ve saha ziyaretleri', 'Online görüşmeler'],
    }],
    faqs: [{ question: 'Ardıl tercüme online toplantıda yapılabilir mi?', answer: 'Evet. Tercüman Zoom, Teams veya Google Meet toplantısına çevrim içi katılarak ardıl tercüme yapabilir.' }],
    related: [online, l('Simultane tercüme', 'simultane-tercume'), l('Tapu tercümanı', 'tapu-tercumani'), l('Sözlü tercüme', 'sozlu-tercume')],
  },
  'isaret-dili-tercumesi': {
    sections: [{
      title: 'İşaret dili tercümesinde planlama',
      paragraphs: ['Türk İşaret Dili (TİD) tercümesi; noter işlemleri, toplantılar, eğitimler, sağlık görüşmeleri ve etkinliklerde işitme engelli katılımcıların iletişimini sağlar. Etkinliğin süresi ve yapısına göre bir ya da birden fazla tercüman planlanabilir.', 'Tercümanın konuşmacıyı ve katılımcıları rahat görebileceği bir konum ve iyi aydınlatma önceden ayarlanmalıdır.'],
      bullets: ['Noter ve resmî işlemler', 'Toplantı ve eğitimler', 'Sağlık görüşmeleri', 'Konferans ve etkinlikler'],
    }],
    faqs: [{ question: 'Uzun etkinliklerde kaç işaret dili tercümanı gerekir?', answer: 'Etkinliğin süresine göre değişir; uzun oturumlarda tercümanların dönüşümlü çalışması planlanabilir.' }],
    related: [l('Sözlü tercüme', 'sozlu-tercume'), l('Ardıl tercüme', 'ardil-tercume'), online],
  },

  // ---------- Semtler ----------
  'besiktas-tercume': area(
    'Beşiktaş’tan ofisimize ve online belge akışı',
    ['Beşiktaş merkezi, Mecidiyeköy’deki ofisimize kısa bir mesafededir. Beşiktaş’taki şirketler, üniversite öğrencileri ve yabancı uyruklu sakinler belgelerini ofise getirebilir ya da online gönderebilir.', 'Boğaziçi kıyısındaki semtler ve Levent-Zincirlikuyu iş bölgesi için de aynı hizmet akışı geçerlidir.'],
    ['Öğrenci ve akademik belgeler', 'Şirket ve sözleşme tercümeleri', 'Yabancı uyruklular için ikamet ve tapu belgeleri'],
    { question: 'Beşiktaş’tan belge teslim almak için ofise gelmem gerekir mi?', answer: 'Gerekmez; belgeyi online gönderebilir, tamamlanan tercümeyi dijital olarak alabilirsiniz. Basılı nüsha için ofisten teslim planlanabilir.' },
    [l('Ortaköy tercüme', 'ortakoy-tercume'), l('Bebek tercüme', 'bebek-tercume'), l('Etiler tercüme', 'etiler-tercume')],
  ),
  'taksim-tercume': area(
    'Taksim ve konsolosluklar çevresi',
    ['Taksim ve İstiklal Caddesi çevresinde birçok başkonsolosluk bulunur. Vize, konsolosluk tasdiki ve yurt dışı başvuruları için gereken tercümeler Mecidiyeköy’deki ofisimizde hazırlanır; Taksim’den M2 metro hattıyla ofisimize kolayca ulaşabilirsiniz.', 'Konsolosluğa sunulacak belgelerde tercümenin formatı ve onay türü konsolosluğun güncel şartlarına göre belirlenir.'],
    ['Vize başvuru belgeleri', 'Konsolosluk işlemleri için tercüme', 'Otel ve turizm sektörü belgeleri'],
    { question: 'Konsolosluk randevusu için tercüme ne kadar önce hazırlanmalı?', answer: 'Randevu tarihinizi bildirdiğinizde teslim planı buna göre yapılır; noter onayı gerekiyorsa birkaç iş günü pay bırakmanız önerilir.' },
    [l('Harbiye tercüme', 'harbiye-tercume'), l('Pangaltı tercüme', 'pangalti-tercume'), l('Vize evrakları tercümesi', 'vize-evraklari-tercumesi')],
  ),
  'etiler-tercume': area(
    'Etiler ve çevresindeki şirketler için',
    ['Etiler, Akatlar ve Levent çevresindeki şirketler, hukuk büroları ve sağlık kuruluşları için sözleşme, kurumsal yazışma ve tıbbi rapor tercümeleri düzenli olarak hazırlanır. Üniversite çevresindeki öğrenciler için akademik belge tercümeleri de sık istenir.', 'Belgeler online gönderilebilir; tamamlanan tercümeler dijital olarak ya da ofisten teslim alınabilir.'],
    ['Kurumsal ve hukuki tercüme', 'Akademik belgeler', 'Tıbbi raporlar'],
    { question: 'Etiler’deki şirketimiz için düzenli tercüme desteği alabilir miyiz?', answer: 'Evet. Tekrarlayan işler için terminoloji listesi ve teslim takvimi oluşturulabilir.' },
    [l('Levent tercüme', 'levent-tercume'), l('Bebek tercüme', 'bebek-tercume'), l('Kurumsal tercüme', 'kurumsal-tercume')],
  ),
  'caglayan-tercume': area(
    'Çağlayan Adliyesi ve hukuki tercüme',
    ['Çağlayan’daki İstanbul Adalet Sarayı’na sunulacak dilekçe, mahkeme kararı, vekâletname ve ekleri için hukuki tercüme hazırlanır. Çağlayan, M7 metro hattıyla Mecidiyeköy’e bağlıdır.', 'Yabancı mahkeme kararlarının tanınması ve tenfizi davalarında kararın apostilli aslı ve yeminli Türkçe tercümesi genellikle dosyaya eklenir.'],
    ['Mahkeme kararları ve dilekçeler', 'Vekâletnameler', 'Tanıma-tenfiz dosyaları', 'Bilirkişi raporları'],
    { question: 'Adliyeye sunulacak tercümenin noter onaylı olması gerekir mi?', answer: 'Dosyanın türüne ve mahkemenin talebine göre değişir; avukatınızın yönlendirmesiyle yeminli veya noter onaylı tercüme hazırlanır.' },
    [l('Kağıthane tercüme', 'kagithane-tercume'), l('Hukuki tercüme', 'hukuki-tercume'), abroad],
  ),
  'okmeydani-tercume': area(
    'Okmeydanı ve sağlık belgeleri',
    ['Okmeydanı ve çevresindeki hastanelere başvuran yabancı hastalar ve yakınları için tıbbi rapor, epikriz ve tahlil sonucu tercümeleri hazırlanır. Tıbbi terminolojiye hâkim tercümanlarla çalışılır ve hasta bilgilerinin gizliliğine özen gösterilir.', 'Okmeydanı’ndan Mecidiyeköy’deki ofisimize kısa sürede ulaşabilir ya da belgelerinizi online gönderebilirsiniz.'],
    ['Epikriz ve tıbbi raporlar', 'Tahlil ve görüntüleme sonuçları', 'Sağlık sigortası belgeleri'],
    { question: 'Tıbbi rapor tercümesi ne kadar sürede hazırlanır?', answer: 'Raporun uzunluğu ve diline göre değişir; acil durumlarda öncelikli teslim planlanabilir.' },
    [l('Kağıthane tercüme', 'kagithane-tercume'), l('Tıbbi tercüme', 'tibbi-tercume'), l('Çağlayan tercüme', 'caglayan-tercume')],
  ),
  'bomonti-tercume': area(
    'Bomonti’de kongre ve etkinlik tercümesi',
    ['Bomonti’deki oteller ve kongre alanlarında düzenlenen toplantı, seminer ve lansmanlar için simultane ve ardıl tercüme planlanabilir. Etkinlik öncesi sunum ve programın paylaşılması tercümanın hazırlığını kolaylaştırır.', 'Bomonti, Mecidiyeköy’e yakındır; belge tercümeleri için ofisimize kolayca ulaşabilirsiniz.'],
    ['Kongre ve seminer tercümesi', 'Lansman ve basın toplantıları', 'Kurumsal belge tercümesi'],
    { question: 'Otel toplantısında simultane tercüme için ne gerekir?', answer: 'Simultane tercüme genellikle kabin ve kulaklık sistemi gerektirir; etkinlik yapısına göre ihtiyaç birlikte belirlenir.' },
    [l('Osmanbey tercüme', 'osmanbey-tercume'), l('Simultane tercüme', 'simultane-tercume'), l('Pangaltı tercüme', 'pangalti-tercume')],
  ),
  'maslak-tercume': area(
    'Maslak plazaları ve kurumsal projeler',
    ['Maslak’taki şirket merkezleri ve plazalar için finans raporu, sözleşme, teknik şartname ve ihale dosyası tercümeleri hazırlanır. Maslak, M2 metro hattıyla Mecidiyeköy’e doğrudan bağlıdır.', 'Üniversite kampüsleri çevresindeki öğrenci ve akademisyenler için makale, tez ve başvuru belgeleri de çevrilir.'],
    ['Finans ve denetim raporları', 'İhale ve teknik şartnameler', 'Akademik makale ve tezler'],
    { question: 'Büyük kurumsal projelerde gizlilik sözleşmesi imzalanıyor mu?', answer: 'Talep edilmesi halinde gizlilik sözleşmesi değerlendirilebilir; dosyalar yalnızca görevli ekiple paylaşılır.' },
    [l('Levent tercüme', 'levent-tercume'), l('Ekonomi ve finans tercümesi', 'ekonomi-ve-finans-tercume'), l('Akademik tercüme', 'akademik-tercume')],
  ),
  'osmanbey-tercume': area(
    'Osmanbey’de tekstil ve ticaret belgeleri',
    ['Osmanbey’deki tekstil ve hazır giyim firmaları için proforma fatura, ihracat belgeleri, katalog ve sözleşme tercümeleri hazırlanır. Osmanbey, M2 metro hattında Mecidiyeköy’e bir durak uzaklıktadır.', 'Yabancı müşterilerle yapılan yazışmalar ve ürün açıklamaları hedef pazarın diline uygun şekilde çevrilir.'],
    ['Proforma fatura ve ihracat belgeleri', 'Ürün katalogları', 'Ticari sözleşmeler'],
    { question: 'İhracat belgeleri hangi dillere çevriliyor?', answer: 'İngilizce, Arapça, Rusça, Almanca ve Fransızca başta olmak üzere 20’den fazla dilde çeviri yapılır.' },
    [l('Nişantaşı tercüme', 'nisantasi-tercume'), l('Bomonti tercüme', 'bomonti-tercume'), l('Harbiye tercüme', 'harbiye-tercume')],
  ),
  'harbiye-tercume': area(
    'Harbiye’de kongre ve kültür etkinlikleri',
    ['Harbiye’deki kongre merkezi ve kültür mekânlarında yapılan uluslararası etkinlikler için sözlü tercüme planlanabilir. Etkinlik broşürü, sunum ve basın bülteni çevirileri de hazırlanır.', 'Harbiye’den Mecidiyeköy’deki ofisimize Osmanbey üzerinden kısa sürede ulaşılır.'],
    ['Kongre ve konferans tercümesi', 'Basın bülteni ve sunum çevirisi', 'Kültür ve sanat metinleri'],
    { question: 'Kongre için kaç tercüman gerekir?', answer: 'Dil sayısı, oturum süresi ve tercüme türüne göre belirlenir; programı paylaştığınızda planlama yapılır.' },
    [l('Taksim tercüme', 'taksim-tercume'), l('Pangaltı tercüme', 'pangalti-tercume'), l('Simultane tercüme', 'simultane-tercume')],
  ),
  'fulya-tercume': area(
    'Fulya’daki ofisler ve sakinler için',
    ['Fulya, Mecidiyeköy’e komşu bir semttir; buradaki ofisler ve sakinler belgelerini kısa sürede ofisimize ulaştırabilir. Kurumsal yazışma, sözleşme ve kişisel belge tercümeleri hazırlanır.', 'Yabancı uyruklu sakinlerin ikamet izni, evlilik ve tapu işlemleri için gereken tercümeler de yapılır.'],
    ['Kurumsal belgeler', 'İkamet izni ve evlilik belgeleri', 'Pasaport ve kimlik tercümesi'],
    { question: 'Fulya’dan ofisinize ne kadar sürede ulaşılır?', answer: 'Fulya, Mecidiyeköy’e komşu olduğu için ofisimize kısa sürede ulaşabilirsiniz; belgeleri online da gönderebilirsiniz.' },
    [l('Gayrettepe tercüme', 'gayrettepe-tercume'), l('Nişantaşı tercüme', 'nisantasi-tercume'), l('İkamet izni belge tercümesi', 'ikamet-izni-belge-tercumesi')],
  ),
  'levent-tercume': area(
    'Levent iş merkezleri için kurumsal tercüme',
    ['Levent’teki şirketler için yönetim kurulu kararları, imza sirküleri, finansal tablolar ve sözleşme tercümeleri hazırlanır. Levent, M2 metro hattıyla Mecidiyeköy’e birkaç durak mesafededir.', 'Yurt dışına gönderilecek şirket evraklarında noter onayı ve apostil sırası önceden planlanır.'],
    ['İmza sirküleri ve yönetim kurulu kararları', 'Finansal tablolar', 'Sözleşmeler ve ihale belgeleri'],
    { question: 'Şirket evrakları yurt dışında kullanılacaksa ne gerekir?', answer: 'Genellikle yeminli tercüme, noter onayı ve gerektiğinde apostil gerekir; hedef ülkenin şartı kontrol edilir.' },
    [l('Maslak tercüme', 'maslak-tercume'), l('Gayrettepe tercüme', 'gayrettepe-tercume'), l('Kurumsal tercüme', 'kurumsal-tercume')],
  ),
  'bebek-tercume': area(
    'Bebek ve Boğaz kıyısı sakinleri için',
    ['Bebek ve Rumelihisarı çevresinde yaşayan yabancı uyruklu aileler, akademisyenler ve öğrenciler için ikamet, eğitim ve tapu belgeleri tercüme edilir. Belgeler online gönderilebilir; ofise gelmeden süreç başlatılabilir.', 'Boğaz kıyısındaki mülk alım-satımlarında yabancı alıcılar için tapu tercümanı da planlanabilir.'],
    ['İkamet izni ve aile belgeleri', 'Akademik belgeler', 'Tapu işlemleri için tercüman'],
    { question: 'Bebek’ten ofise gelmeden tercüme yaptırabilir miyim?', answer: 'Evet. Belgenizi WhatsApp veya e-posta ile gönderebilir, tamamlanan tercümeyi dijital olarak alabilirsiniz.' },
    [l('Ortaköy tercüme', 'ortakoy-tercume'), l('Etiler tercüme', 'etiler-tercume'), l('Tapu tercümanı', 'tapu-tercumani')],
  ),
  'ortakoy-tercume': area(
    'Ortaköy’de turizm ve etkinlik tercümesi',
    ['Ortaköy ve Boğaz kıyısındaki otel, restoran ve etkinlik mekânları için menü, tanıtım metni ve sözleşme çevirileri hazırlanır. Düğün, davet ve kurumsal etkinliklerde sözlü tercüman da planlanabilir.', 'Yabancı uyruklu sakinler için resmî belge tercümeleri online olarak başlatılabilir.'],
    ['Menü ve tanıtım metinleri', 'Etkinlik ve davet tercümesi', 'Resmî belge tercümesi'],
    { question: 'Yabancı bir çiftin nikâhında tercüman gerekir mi?', answer: 'Türkçe bilmeyen taraflar için nikâh sırasında yeminli tercüman bulunması istenir; ayrıntılar evlendirme dairesinden teyit edilir.' },
    [l('Beşiktaş tercüme', 'besiktas-tercume'), l('Bebek tercüme', 'bebek-tercume'), l('Yabancı evlilik işlemleri', 'yabanci-evlilik')],
  ),
  'pangalti-tercume': area(
    'Pangaltı’dan ofisimize yakın hizmet',
    ['Pangaltı, Harbiye ve Osmanbey arasında yer alır ve Mecidiyeköy’e kısa mesafededir. Buradaki sakinler ve işletmeler için pasaport, diploma, vekâletname ve ticari belge tercümeleri hazırlanır.', 'Belgeler ofise getirilebilir ya da online gönderilebilir.'],
    ['Pasaport ve kimlik belgeleri', 'Diploma ve transkript', 'Vekâletname ve ticari belgeler'],
    { question: 'Pangaltı’dan belgemi elden teslim edebilir miyim?', answer: 'Evet, Mecidiyeköy’deki ofisimize elden teslim edebilir ya da online gönderebilirsiniz.' },
    [l('Harbiye tercüme', 'harbiye-tercume'), l('Osmanbey tercüme', 'osmanbey-tercume'), l('Taksim tercüme', 'taksim-tercume')],
  ),
  'gayrettepe-tercume': area(
    'Gayrettepe’deki şirketler için',
    ['Gayrettepe, M2 metro hattında Mecidiyeköy’ün bir sonraki durağıdır. Buradaki şirketler için insan kaynakları belgeleri, sözleşmeler ve kurumsal yazışma tercümeleri hazırlanır.', 'Yabancı çalışanların çalışma ve ikamet izni süreçleri için gereken belge tercümeleri de yapılır.'],
    ['Çalışma izni belgeleri', 'İş sözleşmeleri', 'Kurumsal yazışmalar'],
    { question: 'Yabancı çalışanlarımızın belgelerini toplu çevirebilir misiniz?', answer: 'Evet. Toplu işlerde terim ve isim yazımı tüm dosyalarda tutarlı tutulur.' },
    [l('Levent tercüme', 'levent-tercume'), l('Fulya tercüme', 'fulya-tercume'), l('İkamet izni belge tercümesi', 'ikamet-izni-belge-tercumesi')],
  ),
  'kagithane-tercume': area(
    'Kağıthane’de iş ve konut projeleri',
    ['Kağıthane, M7 metro hattıyla Mecidiyeköy’e bağlıdır. Bölgedeki yeni konut ve ofis projelerinde yabancı alıcılar için tapu tercümanı ve belge tercümeleri, şirketler için ticari belge çevirileri hazırlanır.', 'Belgeler online gönderilebilir veya ofisimize kısa sürede ulaştırılabilir.'],
    ['Tapu işlemleri için tercüman', 'Konut satış sözleşmeleri', 'Ticari belgeler'],
    { question: 'Kağıthane’de daire alan yabancı müşterimiz için tercüman ayarlayabilir misiniz?', answer: 'Evet. Tapu randevu tarihini ve dili bildirdiğinizde tercüman planlanır.' },
    [l('Çağlayan tercüme', 'caglayan-tercume'), l('Tapu tercümanı', 'tapu-tercumani'), l('Okmeydanı tercüme', 'okmeydani-tercume')],
  ),
  'nisantasi-tercume': area(
    'Nişantaşı’nda moda, sağlık ve hukuk',
    ['Nişantaşı’ndaki moda markaları, klinikler ve hukuk büroları için katalog, hasta bilgilendirme metni, sözleşme ve vekâletname tercümeleri hazırlanır. Sağlık turizmi kapsamında gelen yabancı hastalar için tıbbi belge çevirileri de yapılır.', 'Nişantaşı, Osmanbey üzerinden Mecidiyeköy’e kısa mesafededir.'],
    ['Katalog ve marka metinleri', 'Tıbbi ve klinik belgeler', 'Sözleşme ve vekâletnameler'],
    { question: 'Klinikler için hasta bilgilendirme formları çevrilebilir mi?', answer: 'Evet. Tıbbi terminolojiye hâkim tercümanlarla hedef dile uygun şekilde çevrilir.' },
    [l('Osmanbey tercüme', 'osmanbey-tercume'), l('Tıbbi tercüme', 'tibbi-tercume'), l('Fulya tercüme', 'fulya-tercume')],
  ),
};

/** Sayfaya özgü bölüm, soru ve iç linkleri ekler. */
export function applyPageExtras(page: LandingPage): LandingPage {
  const extra = pageExtras[page.slug];
  if (!extra) return page;
  return {
    ...page,
    sections: [...page.sections, ...extra.sections],
    faqs: [...page.faqs, ...(extra.faqs ?? [])],
    related: page.related ?? extra.related,
  };
}
