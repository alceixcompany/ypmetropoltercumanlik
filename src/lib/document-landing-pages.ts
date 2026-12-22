import type { LandingPage } from '@/lib/landing-pages';

/** Hizmet ve belge niyetli yeni sayfalar (ALCEIX, 22.12.2026). Menü, site haritası ve llms.txt otomatik beslenir. */
const link = (label: string, href: string) => ({ label, href });
const notary = link('Noter onaylı tercüme', '/noter-onayli-tercume');
const sworn = link('Yeminli tercüme', '/yeminli-tercume');
const apostille = link('Apostil onayı', '/apostil-onayi');
const legal = link('Hukuki tercüme', '/hukuki-tercume');
const interpreting = link('Sözlü tercüme', '/sozlu-tercume');
const consecutive = link('Ardıl tercüme', '/ardil-tercume');
const online = link('Online tercüman', '/online-tercuman');
const deed = link('Tapu tercümanı', '/tapu-tercumani');
const notaryInterpreter = link('Noter tercümanı', '/noter-tercumani');
const company = link('Şirket evrakları tercümesi', '/sirket-evraklari-tercumesi');

export const documentLandingPages: readonly LandingPage[] = [
  {
    slug: 'noter-tercumani',
    kind: 'service',
    eyebrow: 'NOTERDE SÖZLÜ TERCÜMAN',
    title: 'Noter Tercümanı',
    description: 'Türkçe bilmeyenler için noter işlemlerinde yeminli tercüman: vekâletname, taahhütname, araç satışı ve şirket işlemleri. Mecidiyeköy’den randevulu destek.',
    intro: 'Türkçe bilmeyen biri noterde imza atacaksa, metnin kendi dilinde anlatılması için işlemde yeminli tercüman bulunur. YP Metropol Tercüme, noter randevunuza dilinize uygun tercüman planlar ve gereken pasaport tercümesini önceden hazırlar.',
    image: '/yp-metropol/home/interpreting-meeting-v2.webp',
    imageAlt: 'Noter işleminde yabancı uyruklu kişiye tercüman desteği',
    highlights: ['Noter randevusunda yeminli tercüman', 'Pasaport tercümesinin önceden hazırlanması', 'Vekâletname, taahhütname ve satış işlemleri', 'Şişli, Beşiktaş ve çevresindeki noterler'],
    keywords: ['noter tercümanı', 'noterde tercüman', 'noter yeminli tercüman', 'noter tercümanı istanbul', 'vekaletname tercüman'],
    sections: [
      { title: 'Noterde tercüman ne zaman gerekir?', paragraphs: ['İşlemi yapacak kişi Türkçe okuyup anlayamıyorsa noter, beyanın doğru aktarılması için tercüman ister. Tercüman metni kişiye kendi dilinde anlatır, sorularını iletir ve belgeyi onunla birlikte imzalar.', 'Biraz Türkçe konuşabilmek her zaman yeterli sayılmaz. Hukuki sonuç doğuran bir metinde son kararı noter verir. Randevudan önce noterlikle görüşüp tercüman isteyip istemediğini öğrenmek en güvenli yoldur.'] },
      { title: 'En sık tercüman istenen işlemler', paragraphs: ['Yabancı uyruklu kişilerin noterde en çok yaptığı işlemler şunlardır:'], bullets: ['Avukata veya yakına vekâletname verme', 'Taahhütname ve muvafakatname', 'Araç alım satımı', 'Şirket kuruluşu ve imza beyannamesi', 'Kira ve satış vaadi sözleşmeleri'] },
      { title: 'Tercümanın notere kayıtlı olması', paragraphs: ['Noterler genellikle kendi noterliğinde yemin zaptı bulunan tercümanla çalışır. Bu yüzden “yeminli” olmak tek başına yetmeyebilir. İşlemin hangi noterde yapılacağını bize bildirdiğinizde uygun tercümanı buna göre belirleriz.'] },
      { title: 'Randevuya giderken yanınızda bulunması gerekenler', paragraphs: ['Eksik evrak, işlemin başka güne kalmasının en yaygın nedenidir. Şunları hazırlayın:'], bullets: ['Pasaportun aslı ve noter onaylı tercümesi', 'Varsa ikamet izni kartı ve yabancı kimlik numarası', 'İşleme konu bilgiler: vekilin kimliği, araç ruhsatı veya şirket bilgileri', 'Vekâletnamede fotoğraf istenip istenmediğinin teyidi'] },
      { title: 'Nasıl çalışıyoruz?', paragraphs: ['Dil, noterlik, tarih ve işlem türünü yazmanız yeterli. Tercümanın uygunluğunu ve ücreti randevudan önce bildiririz. Metin önceden hazırsa tercümana göndermeniz noterdeki süreyi kısaltır.'] },
    ],
    faqs: [
      { question: 'Arkadaşım noterde bana tercümanlık yapabilir mi?', answer: 'Çoğu noter, yemin zaptı bulunan bir tercüman ister. Tanıdığınızın kabul edilip edilmeyeceğini işlem yapılacak noterlikten sormanız gerekir.' },
      { question: 'Noter tercümanı ile noter onaylı tercüme aynı şey mi?', answer: 'Hayır. Noter tercümanı işlem sırasında sözlü destek verir. Noter onaylı tercüme ise yazılı bir belgenin çevrilip noterce tasdik edilmesidir. Bazı işlemlerde ikisi birden gerekir.' },
      { question: 'Tercüman ücretine noter harcı dahil mi?', answer: 'Hayır, noter harç ve masrafları noterliğe ödenir. Tercüman ücretini dil, süre ve konuma göre ayrıca bildiririz.' },
    ],
    related: [notary, deed, interpreting, company, link('Pasaport tercümesi', '/pasaport-tercumesi'), online],
  },
  {
    slug: 'sirket-evraklari-tercumesi',
    kind: 'service',
    eyebrow: 'TİCARİ BELGELER',
    title: 'Şirket Evrakları Tercümesi',
    description: 'Ticaret sicil gazetesi, faaliyet belgesi, imza sirküleri, ana sözleşme ve vergi levhası tercümesi. İhale, şube ve yurt dışı şirket kuruluşu için noter onaylı.',
    intro: 'Yurt dışında şube açmak, ihaleye girmek ya da yabancı ortak almak için şirketin kendini belgelerle anlatması gerekir. Sicil kayıtlarından imza sirkülerine kadar şirket evrakını istenen dile çeviriyor, noter ve apostil adımlarını dosyayla birlikte planlıyoruz.',
    image: '/yp-metropol/home/hero-office-v2.webp',
    imageAlt: 'Şirket evrakları ve ticari belge tercümesi',
    highlights: ['Sicil gazetesi, faaliyet belgesi, imza sirküleri', 'Tüm dosyada tek unvan ve terim', 'Noter onayı ve apostil planı', 'Düzenli çalışan şirketlere terim listesi'],
    keywords: ['şirket evrakları tercümesi', 'ticaret sicil gazetesi tercümesi', 'imza sirküleri tercümesi', 'faaliyet belgesi tercümesi', 'ana sözleşme tercümesi', 'vergi levhası tercümesi'],
    sections: [
      { title: 'Hangi şirket belgeleri çevrilir?', paragraphs: ['İstenen liste kuruma ve ülkeye göre değişir. Uluslararası işlemlerde en çok karşılaştığımız belgeler:'], bullets: ['Ticaret sicil gazetesi ve sicil tasdiknamesi', 'Oda faaliyet belgesi', 'İmza sirküleri ve imza beyannamesi', 'Ana sözleşme ve genel kurul kararları', 'Vergi levhası, bilanço ve gelir tablosu', 'Yetki belgesi ve vekâletname'] },
      { title: 'Unvan ve imza yetkisi neden kritik?', paragraphs: ['Aynı şirket adı bir belgede “Ltd. Şti.”, diğerinde “LLC” olarak yazılırsa karşı kurum iki ayrı şirketten söz edildiğini düşünebilir. Unvanı olduğu gibi koruyor, şirket türünü açıklama olarak veriyoruz.', 'İmza sirkülerinde “münferiden” ve “müştereken” ayrımı da önemlidir. Tek başına mı, birlikte mi imza yetkisi verildiği yanlış çevrilirse sözleşmenin geçerliliği tartışılabilir.'] },
      { title: 'Noter, apostil ve oda onayı sırası', paragraphs: ['Belgenin güncel aslı alınır, çevrilir, ardından noter onayı ve gerekiyorsa apostil yapılır. Bazı ülkeler apostil yerine konsolosluk tasdiki ister. Bazı kurumlar da belgenin son birkaç ay içinde düzenlenmiş olmasını şart koşar.', 'Belgeleri odadan ya da e-Devlet’ten almadan önce karşı kurumun tarih ve tasdik şartını öğrenin. Böylece aynı belgeyi iki kez çıkarmanız gerekmez.'] },
      { title: 'Yabancı şirketlerin Türkiye’deki işlemleri', paragraphs: ['Türkiye’de şirket kuran veya şube açan yabancı firmalar için kuruluş belgesi, ortaklık kaydı ve yönetim kurulu kararı Türkçeye çevrilir. Bu belgelerin önce düzenlendiği ülkede apostil alması beklenir.'] },
      { title: 'Gizlilik ve düzenli çalışma', paragraphs: ['Bilanço ve sözleşme gibi dosyalar yalnızca projede görevli kişilerle paylaşılır, istenirse gizlilik sözleşmesi imzalanır. Tekrarlayan işlerde şirketinize özel terim listesi tutar, sonraki belgelerde aynı karşılıkları kullanırız.'] },
    ],
    faqs: [
      { question: 'Ticaret sicil gazetesinin tamamı mı çevrilir?', answer: 'Genellikle yalnızca şirketinize ait ilan bölümü çevrilir. Belgeyi isteyen kurum tam sayfa istiyorsa buna göre hazırlanır.' },
      { question: 'İmza sirküleri tercümesinde noter onayı şart mı?', answer: 'Resmî kurum ve bankalar çoğunlukla noter onaylı tercüme ister. Kesin şartı belgeyi teslim edeceğiniz kurumdan teyit edin.' },
      { question: 'İhale dosyamız çok sayfalı, süre nasıl planlanır?', answer: 'Son teslim tarihini baştan bildirin. Dosyayı öncelik sırasına göre böler, noter ve apostil için gereken günleri de hesaba katarız.' },
    ],
    related: [link('Kurumsal tercüme', '/kurumsal-tercume'), link('Ekonomi ve finans tercümesi', '/ekonomi-ve-finans-tercume'), legal, notary, apostille, link('Fuar tercümanı', '/fuar-tercumani')],
  },
  {
    slug: 'mahkeme-karari-tercumesi',
    kind: 'service',
    eyebrow: 'HUKUKİ BELGELER',
    title: 'Mahkeme Kararı Tercümesi',
    description: 'Boşanma, velayet, miras ve ticari mahkeme kararlarının yeminli ve noter onaylı tercümesi. Tanıma ve tenfiz dosyaları için avukatlarla birlikte çalışıyoruz.',
    intro: 'Bir ülkede verilen mahkeme kararı başka bir ülkede kendiliğinden geçerli olmaz. Tanıma, tenfiz veya nüfus kaydına işleme için kararın ve kesinleşme şerhinin eksiksiz çevrilmesi gerekir. Kararı, ekleriyle birlikte hukuk terminolojisine uygun biçimde hazırlıyoruz.',
    image: '/yp-metropol/document.webp',
    imageAlt: 'Mahkeme kararı ve hukuki belge tercümesi',
    highlights: ['Boşanma, velayet ve miras kararları', 'Kesinleşme şerhiyle birlikte tam çeviri', 'Tanıma ve tenfiz dosyasına uygun format', 'Avukatlarla doğrudan çalışma'],
    keywords: ['mahkeme kararı tercümesi', 'boşanma kararı tercümesi', 'velayet kararı tercümesi', 'tanıma tenfiz tercüme', 'kesinleşme şerhi tercümesi'],
    sections: [
      { title: 'Hangi mahkeme belgeleri çevrilir?', paragraphs: ['Dosyaya göre değişmekle birlikte en sık çevirdiğimiz belgeler şunlardır:'], bullets: ['Boşanma kararı ve protokolü', 'Velayet ve nafaka kararı', 'Mirasçılık belgesi ve vasiyetname', 'Alacak ve ticari dava kararları', 'Dava dilekçesi, tebligat ve bilirkişi raporu'] },
      { title: 'Kesinleşme şerhi olmadan çeviri eksik kalır', paragraphs: ['Kararın temyiz veya itiraz süresinin dolduğunu gösteren kesinleşme şerhi, çoğu başvuruda kararın kendisi kadar önemlidir. Şerh bazen son sayfada bir kaşe, bazen ayrı bir belgedir. Çeviriye başlamadan önce dosyada bulunup bulunmadığını kontrol eder, eksikse size bildiririz.'] },
      { title: 'Tanıma ile tenfiz arasındaki fark', paragraphs: ['Tanıma, yabancı kararın Türkiye’de geçerli sayılmasıdır. Tenfiz ise nafaka veya alacak gibi icra gerektiren hükümlerin uygulanabilmesidir. Hangisine ihtiyacınız olduğunu avukatınız belirler. Biz çeviriyi mahkemenin beklediği bütünlükte hazırlarız.'] },
      { title: 'Apostil ve çeviri hangi sırayla yapılır?', paragraphs: ['Yabancı bir karar Türkiye’de kullanılacaksa genellikle önce kararın verildiği ülkede apostil alınır, sonra apostil şerhiyle birlikte Türkçeye çevrilip noter onayına sunulur. Türk mahkemesi kararı yurt dışında kullanılacaksa hedef ülkenin istediği sıra ayrıca sorulmalıdır.'] },
      { title: 'Uzun kararlar nasıl ele alınır?', paragraphs: ['Onlarca sayfalık bir kararda taraf adları, dosya numaraları ve kanun maddeleri baştan sona aynı yazılmalıdır. Çeviriden sonra bu bilgileri kaynak metinle tek tek karşılaştırırız. Özet çeviri isterseniz bunu yalnızca bilgi amaçlı hazırlar, resmî başvuruda kullanılmayacağını belirtiriz.'] },
    ],
    faqs: [
      { question: 'Boşanma kararımı Türkiye’de tanıtmak için hangi belgeler çevrilmeli?', answer: 'Genellikle apostilli karar, kesinleşme şerhi ve tarafların kimlik veya pasaport belgeleri istenir. Kesin listeyi avukatınızdan ya da başvuracağınız makamdan alın.' },
      { question: 'Kararın yalnızca sonuç bölümü çevrilebilir mi?', answer: 'Bilgi amaçlı evet. Resmî başvurularda çoğunlukla kararın tamamı istenir.' },
      { question: 'Belgelerim gizli kalır mı?', answer: 'Evet. Dosyanız yalnızca çeviride görevli kişilerle paylaşılır. İsterseniz gizlilik sözleşmesi yapılabilir.' },
    ],
    related: [legal, notary, apostille, sworn, notaryInterpreter, link('Yurt dışından noter onaylı tercüme', '/yurt-disindan-noter-onayli-tercume')],
  },
  {
    slug: 'fuar-tercumani',
    kind: 'service',
    eyebrow: 'FUAR VE İŞ GÖRÜŞMESİ',
    title: 'Fuar Tercümanı',
    description: 'İstanbul’daki fuarlarda stant tercümanı ve iş görüşmesi tercümanı: Tüyap, İstanbul Fuar Merkezi ve otel toplantıları. Günlük veya tüm fuar boyunca.',
    intro: 'Fuarda bir ziyaretçiyle konuşmak için genellikle birkaç dakikanız vardır. Ürününüzü önceden öğrenmiş bir tercüman bu süreyi satışa çevirmenize yardım eder. İstanbul’daki fuarlar ve sonrasındaki iş görüşmeleri için dilinize ve sektörünüze uygun tercüman planlıyoruz.',
    image: '/yp-metropol/home/interpreting-meeting-v2.webp',
    imageAlt: 'İstanbul’da fuar ve iş görüşmesi tercümanı',
    highlights: ['Stantta tam gün tercüman', 'Fuar öncesi ürün ve terim hazırlığı', 'Alıcı toplantısı ve fabrika ziyareti', 'Katalog ve sunum çevirisiyle birlikte'],
    keywords: ['fuar tercümanı', 'fuar tercümanı istanbul', 'stant tercümanı', 'iş görüşmesi tercümanı', 'tüyap tercüman'],
    sections: [
      { title: 'Fuar tercümanı ne yapar?', paragraphs: ['Stanttaki görüşmeleri iki yönlü aktarır, ziyaretçinin sorusunu satış ekibine, ekibin yanıtını ziyaretçiye taşır. Görüşme sonrası iletişim bilgisi ve talep notlarını almanıza da yardım edebilir. Fiyat ve teslim şartı konusunda söz vermez, bu karar her zaman firmanızındır.'] },
      { title: 'Fuardan önce hazırlık', paragraphs: ['Tercümanın ürününüzü ilk kez stantta görmesi zaman kaybettirir. Fuardan en az birkaç gün önce şu bilgileri paylaşın:'], bullets: ['Ürün kataloğu ve teknik özellikler', 'Sık gelen sorular ve kısa yanıtları', 'Söylenmemesi gereken fiyat ve müşteri bilgileri', 'Stant numarası, çalışma saatleri ve giriş kartı'] },
      { title: 'Hangi mekânlarda çalışıyoruz?', paragraphs: ['Beylikdüzü’ndeki Tüyap, Yeşilköy’deki İstanbul Fuar Merkezi ve Harbiye çevresindeki kongre merkezleri dahil İstanbul genelinde tercüman planlanabilir. Fuardan sonra yapılacak otel toplantısı veya fabrika ziyareti için aynı tercümanla devam etmek konuyu baştan anlatma ihtiyacını ortadan kaldırır.'] },
      { title: 'Ardıl mı, simultane mi?', paragraphs: ['Stant ve ikili görüşmelerde ardıl tercüme kullanılır: konuşmacı durur, tercüman aktarır. Fuar kapsamındaki seminer ve lansmanlarda dinleyici kalabalıksa simultane tercüme ve ekipman gerekir. Programınızı gönderdiğinizde hangisinin uygun olduğunu söyleriz.'] },
      { title: 'Katalog ve kartvizitleri unutmayın', paragraphs: ['Ziyaretçi stanttan ayrıldıktan sonra elinde kalan tek şey broşürünüzdür. Fuar tarihine yetişmesi için katalog, sunum ve web sayfası çevirisini baskı tarihinden önce planlayın.'] },
    ],
    faqs: [
      { question: 'Fuar tercümanı ücreti nasıl belirlenir?', answer: 'Dil, gün sayısı, günlük çalışma süresi ve mekâna göre belirlenir. Bu bilgileri ilettiğinizde yazılı teklif veririz.' },
      { question: 'Ne kadar önceden rezervasyon yapmalıyım?', answer: 'Fuar dönemlerinde tercümanların takvimi erken dolar. Tarih netleştiğinde haber vermeniz özellikle nadir dillerde seçenekleri artırır.' },
      { question: 'Tercüman teknik ürünümüzü anlatabilir mi?', answer: 'Katalog ve teknik bilgiyi önceden paylaşırsanız temel sorulara hazırlanır. Derin teknik sorularda ekibinizden birinin de stantta olması gerekir.' },
    ],
    related: [interpreting, consecutive, link('Simultane tercüme', '/simultane-tercume'), link('Kurumsal tercüme', '/kurumsal-tercume'), company, online],
  },
  {
    slug: 'hastane-tercumani',
    kind: 'service',
    eyebrow: 'SAĞLIK GÖRÜŞMELERİ',
    title: 'Hastane Tercümanı',
    description: 'İstanbul’da hastane ve klinik randevularında tercüman: muayene, ameliyat öncesi görüşme ve onam formu. Sağlık raporu tercümesiyle birlikte planlanır.',
    intro: 'Muayenede yanlış anlaşılan tek bir cümle, tedaviyi ve hastanın kararını etkileyebilir. İstanbul’da tedavi gören yabancı hastalar ve yakınları için randevuda sözlü tercüman, dosya için de yazılı tıbbi tercüme sağlıyoruz.',
    image: '/yp-metropol/home/interpreting-meeting-v2.webp',
    imageAlt: 'Hastane randevusunda yabancı hastaya tercüman desteği',
    highlights: ['Muayene ve kontrol randevuları', 'Ameliyat öncesi bilgilendirme', 'Onam formu ve epikriz tercümesi', 'Yerinde veya online görüşme'],
    keywords: ['hastane tercümanı', 'hastane tercümanı istanbul', 'sağlık turizmi tercüman', 'medikal tercüman', 'doktor randevusu tercüman'],
    sections: [
      { title: 'Hastane tercümanı hangi aşamalarda destek olur?', paragraphs: ['Bazı hastanelerin kendi tercümanı vardır, ancak her dil ve her saat için bulunmayabilir. Hasta ayrıca kendi seçtiği bir tercümanla görüşmek isteyebilir. Destek istenen başlıca aşamalar:'], bullets: ['İlk muayene ve ikinci görüş', 'Ameliyat öncesi bilgilendirme', 'Taburculuk ve ilaç kullanım anlatımı', 'Kontrol randevuları', 'Sigorta ve hasta kabul görüşmeleri'] },
      { title: 'Tercüman doktorun yerine konuşmaz', paragraphs: ['Tercümanın görevi söyleneni eksiksiz ve yorumsuz aktarmaktır. Tedavi önermez, sonucu değerlendirmez, hastanın sorusunu kendi yanıtlamaz. Anlaşılmayan bir terim olduğunda doktordan açıklama ister.'] },
      { title: 'Onam formunu anlamadan imzalamayın', paragraphs: ['Aydınlatılmış onam formu işlemin risklerini ve alternatiflerini anlatır. Form dilinizde değilse imzadan önce sözlü olarak aktarılmasını veya yazılı çevrilmesini isteyin. Formu randevudan önce gönderirseniz tercüman terimlere hazırlanarak gelir.'] },
      { title: 'Dosyanızı önceden çevirtin', paragraphs: ['Epikriz, tahlil sonucu, patoloji ve görüntüleme raporları randevudan önce çevrilirse doktor görüşmeye geçmişinizi bilerek başlar. Ülkenize döndüğünüzde de Türkçe raporların kendi doktorunuz için çevrilmesi gerekir.'] },
      { title: 'Gizlilik', paragraphs: ['Sağlık bilgisi özel nitelikli kişisel veridir. Tercümanla yalnızca görüşme için gereken bilgiyi paylaşır, belgeleri iş bittikten sonra isteğiniz doğrultusunda sileriz.'] },
    ],
    faqs: [
      { question: 'Acil durumda tercüman gelebilir mi?', answer: 'Acil durumda önce 112’yi arayın veya en yakın acil servise gidin, tercüman beklemeyin. Durum kontrol altına alındıktan sonra uygunluğa göre telefonla ya da yerinde destek planlanabilir.' },
      { question: 'Tercüman ameliyathaneye girebilir mi?', answer: 'Buna hastane karar verir. Çoğu zaman tercüman ameliyat öncesi ve sonrası görüşmelerde bulunur.' },
      { question: 'Kadın veya erkek tercüman isteyebilir miyim?', answer: 'Evet, tercihinizi baştan belirtin. Dil ve tarih uygunluğuna göre planlamaya çalışırız.' },
    ],
    related: [link('Tıbbi tercüme', '/tibbi-tercume'), interpreting, consecutive, online, link('Arapça tercüme', '/arapca-tercume'), link('Farsça tercüme', '/farsca-tercume')],
  },
  {
    slug: 'farsca-tercume',
    kind: 'language',
    eyebrow: 'TERCÜME DİLİ',
    title: 'Farsça Tercüme',
    description: 'Farsça yeminli ve noter onaylı tercüme: İran kimlik belgesi, doğum, evlilik, diploma ve şirket evrakı. Tapu, ikamet ve vatandaşlık dosyaları için.',
    intro: 'İran’dan gelen belgelerde takvim, isim yazımı ve tasdik sırası diğer dillerden farklıdır. Farsça–Türkçe ve Türkçe–Farsça belgelerinizi bu ayrıntıları bilerek çeviriyor, noter onayı ve konsolosluk adımlarını baştan planlıyoruz.',
    image: '/yp-metropol/document.webp',
    imageAlt: 'Farsça yeminli ve noter onaylı belge tercümesi',
    highlights: ['İran nüfus cüzdanı (şenasname) tercümesi', 'Şemsi tarihlerin miladi karşılığı', 'Tapu, ikamet ve vatandaşlık dosyaları', 'Farsça sözlü tercüman'],
    keywords: ['farsça tercüme', 'farsça yeminli tercüme', 'farsça tercüman istanbul', 'farsça noter onaylı tercüme', 'şenasname tercümesi', 'iran belge tercümesi'],
    sections: [
      { title: 'Farsça belgelerde tarih sorunu', paragraphs: ['İran’da resmî belgeler Hicri Şemsi takvimle düzenlenir. Belgede 1370 yazan bir doğum yılı, miladi takvimde 1991 veya 1992’ye denk gelir. Gün ve ay da dikkate alınmadan yapılan çevirme bir yıl hataya yol açabilir. Tercümede iki tarihi birlikte gösterir, pasaporttaki miladi tarihle karşılaştırırız.'] },
      { title: 'İsimler pasaporttaki gibi yazılır', paragraphs: ['Farsçada kısa ünlüler çoğunlukla yazılmaz. Aynı isim Latin harflerine birkaç farklı biçimde aktarılabilir. Dosyada tek yazım kullanmak için pasaporttaki Latin harfli ismi esas alırız. Çeviri istediğinizde pasaport görüntüsünü de göndermenizin nedeni budur.'] },
      { title: 'En çok çevrilen İran belgeleri', paragraphs: ['Tapu, ikamet, evlilik ve vatandaşlık dosyalarında en sık şu belgelerle karşılaşıyoruz:'], bullets: ['Nüfus cüzdanı (şenasname) ve milli kimlik kartı', 'Evlilik ve boşanma belgesi', 'Diploma ve transkript', 'Sabıka kaydı', 'Vekâletname', 'Şirket kuruluş belgeleri ve banka yazıları'] },
      { title: 'İran belgelerinde tasdik', paragraphs: ['Türkiye’de kullanılacak İran belgelerinde apostil yerine İran makamlarının ve konsolosluğun tasdiki istenebilir. Uygulanacak yol belgenin türüne ve kabul edecek kuruma bağlıdır. Belgeyi İran’dan getirtmeden önce kurumun güncel şartını öğrenmeniz zaman kazandırır.'] },
      { title: 'Farsça sözlü tercüman', paragraphs: ['Noter, tapu, hastane ve iş görüşmelerinde Farsça sözlü tercüman planlanabilir. Farsça, Afganistan’da konuşulan Dari ile yakındır, ancak terim ve telaffuz farkları vardır. Görüşmecinin hangi ülkeden olduğunu belirtin, tercümanı buna göre seçelim.'] },
    ],
    faqs: [
      { question: 'Farsça yeminli tercüme ücreti nasıl hesaplanır?', answer: 'Metnin uzunluğu, belge türü, teslim süresi ve noter onayı ihtiyacına göre belirlenir. Okunaklı fotoğrafını gönderdiğinizde fiyat ve süreyi bildiririz.' },
      { question: 'Şenasnamenin bütün sayfaları çevrilmeli mi?', answer: 'Evlilik, çocuk ve değişiklik sayfaları dolu olabileceği için genellikle tamamı çevrilir. Başvuracağınız kurumun isteğine göre netleştirilir.' },
      { question: 'Türkçeden Farsçaya tercüme yapıyor musunuz?', answer: 'Evet. Türkiye’de alınan diploma, evlilik belgesi ve şirket evrakı gibi belgeler Farsçaya da çevrilir.' },
    ],
    related: [notary, deed, link('İkamet izni belge tercümesi', '/ikamet-izni-belge-tercumesi'), link('Yatırım yoluyla vatandaşlık belge tercümesi', '/yatirim-yoluyla-vatandaslik-tercume'), notaryInterpreter, link('Hastane tercümanı', '/hastane-tercumani')],
  },
];

export const documentSeoTitles: Record<string, string> = {
  'noter-tercumani': 'Noter Tercümanı İstanbul – Noterde Yeminli Tercüman',
  'sirket-evraklari-tercumesi': 'Şirket Evrakları Tercümesi – Sicil, İmza Sirküleri, Noter',
  'mahkeme-karari-tercumesi': 'Mahkeme Kararı Tercümesi – Boşanma, Tanıma ve Tenfiz',
  'fuar-tercumani': 'Fuar Tercümanı İstanbul – Stant ve İş Görüşmesi',
  'hastane-tercumani': 'Hastane Tercümanı İstanbul – Muayene ve Rapor Tercümesi',
  'farsca-tercume': 'Farsça Yeminli Tercüme – Noter Onaylı İran Belgeleri',
};
