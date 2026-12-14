import type { KwSite } from "../types";

export const apostil: KwSite = {
  id: "apostil",
  host: "www.apostilislemleri.net",
  aliases: ["apostilislemleri.net"],
  brand: "Apostil İşlemleri",
  brandShort: "Apostil",
  tagline: "Belge, tercüme ve apostil tek dosyada",
  keyword: "apostil işlemleri",
  theme: {
    primary: "#0f5c6e",
    primaryDark: "#0a3f4c",
    accent: "#f2b134",
    bg: "#f4f8f9",
    surface: "#ffffff",
    text: "#17262b",
    heading: "sans",
    hero: "split",
    radius: 14,
  },
  home: {
    title: "Apostil İşlemleri: Apostil Nereden, Nasıl Alınır? Rehber",
    description:
      "Apostil işlemleri adım adım: hangi belge nereden apostil alır, tercüme apostilden önce mi sonra mı yapılır, yurt dışından gelen apostilli belge nasıl kullanılır.",
    h1: "Apostil İşlemleri: Belgenizi Yurt Dışında Geçerli Hâle Getirin",
    lead:
      "Diploma, nüfus kaydı, vekâletname ya da mahkeme kararı… Belgeniz başka bir ülkede kullanılacaksa çoğu zaman apostil şerhi gerekir. Hangi makamın apostil vereceğini, tercümenin hangi aşamada yapılacağını ve dosyanızın eksiksiz nasıl hazırlanacağını birlikte planlıyoruz.",
    highlights: [
      "Belgeye göre doğru makam yönlendirmesi",
      "Apostil öncesi ve sonrası yeminli tercüme",
      "Noter onayı ile tek dosya",
      "Türkiye geneline online başvuru",
    ],
    intro: [
      {
        h2: "Apostil nedir, ne işe yarar?",
        p: [
          "Apostil, 5 Ekim 1961 tarihli Lahey Sözleşmesi'ne taraf ülkeler arasında resmî belgelerin karşılıklı tanınmasını kolaylaştıran bir onay şerhidir. Belgenin üzerindeki imzanın, imzalayan kişinin sıfatının ve mührün gerçek olduğunu doğrular; belgenin içeriğini onaylamaz.",
          "Türkiye bu sözleşmeye taraftır. Bu nedenle Türkiye'de düzenlenmiş bir belge, sözleşmeye taraf başka bir ülkede kullanılacaksa genellikle apostil şerhi ile birlikte sunulur. Sözleşmeye taraf olmayan ülkelerde ise apostil yerine konsolosluk tasdiki zinciri uygulanır.",
        ],
      },
      {
        h2: "Hangi belge nereden apostil alır?",
        p: [
          "Apostil yetkisi belgenin türüne göre değişir. İdari belgelerde (nüfus kayıt örneği, diploma, noter onaylı tercüme gibi) yetki genel olarak valilik ve kaymakamlıklardadır. Adli belgelerde (mahkeme kararı, sabıka kaydı gibi) ise adli makamlar yetkilidir.",
          "Uygulamada en sık karşılaşılan durum şudur: belge önce yeminli tercüman tarafından hedef dile çevrilir, tercüme notere onaylatılır, ardından noter onaylı tercümeye apostil şerhi alınır. Bazı ülkeler ise önce asıl belgeye apostil, sonra tercüme ister. Sıra, belgeyi kabul edecek kurumun şartına göre belirlenmelidir.",
        ],
        bullets: [
          "İdari belgeler: valilik / kaymakamlık",
          "Adli belgeler: yetkili adli makam",
          "Noter onaylı tercümeler: valilik / kaymakamlık",
          "Güncel yetki ve randevu bilgisini ilgili kurumdan teyit edin",
        ],
      },
      {
        h2: "Yurt dışından gelen apostilli belgeler",
        p: [
          "Almanya'dan doğum belgesi, Hollanda'dan boşanma kararı, ABD'den vekâletname… Yurt dışında düzenlenip apostil alan belgenin Türkiye'de kullanılabilmesi için genellikle apostil şerhiyle birlikte Türkçeye yeminli tercümesi yapılır ve tercüme noter onayına sunulur.",
          "Apostil şerhinin de tercümeye dahil edilmesi önemlidir; şerhin çevrilmediği dosyalar kurum tarafından iade edilebilir. Belgenizin fotoğrafını göndererek şerhin ve tüm sayfaların eksiksiz olup olmadığını önceden kontrol ettirebilirsiniz.",
        ],
      },
    ],
    steps: [
      { title: "Belgeyi gönderin", text: "Belgenin net fotoğrafını veya PDF'ini WhatsApp'tan iletin; hangi ülkede, hangi kurumda kullanılacağını yazın." },
      { title: "Yol haritası", text: "Belgeye apostil mi, konsolosluk tasdiki mi gerektiğini ve tercümenin hangi aşamada yapılacağını netleştiririz." },
      { title: "Yeminli tercüme ve noter", text: "Belge yeminli tercüman tarafından çevrilir, kontrol edilir ve noter onayına hazırlanır." },
      { title: "Apostil ve teslim", text: "Apostil başvurusu için doğru makama yönlendirme yapılır; dosya elden ya da kargoyla teslim edilir." },
    ],
    faq: [
      { q: "Apostil ücretli mi?", a: "Apostil şerhi için kurumların uyguladığı harç ve ücretler zaman içinde değişebilir. Güncel tutarı başvuru yapacağınız valilik, kaymakamlık veya adli makamdan öğrenmeniz en doğrusudur. Tercüme ve noter ücretleri ise belgenin sayfa sayısına ve diline göre ayrıca belirlenir." },
      { q: "Apostil ne kadar sürede alınır?", a: "Birçok idari belgede apostil işlemi aynı gün içinde tamamlanabilir; ancak yoğunluk, randevu sistemi ve belge türü süreyi etkiler. Tercüme ve noter onayı da gerekiyorsa toplam süre bu adımlarla birlikte planlanmalıdır." },
      { q: "Tercüme apostilden önce mi yapılır, sonra mı?", a: "İkisi de mümkündür ve belgeyi kabul edecek kurum belirler. Türkiye'den yurt dışına giden belgelerde sık uygulama, önce noter onaylı tercüme ve ardından tercümeye apostil alınmasıdır. Kurumun yazılı şartını görmeden işlem başlatmamanızı öneririz." },
      { q: "Her ülke apostil kabul eder mi?", a: "Hayır. Apostil yalnızca Lahey Sözleşmesi'ne taraf ülkeler arasında geçerlidir. Taraf olmayan ülkelerde belge, noter ve Dışişleri tasdikinden sonra ilgili ülkenin konsolosluğunda onaylanır." },
      { q: "Şehir dışındayım, işlemi uzaktan yapabilir miyim?", a: "Tercüme ve noter onayı süreci belgenin taranmış kopyası ve aslı üzerinden planlanabilir. Asıl belgenin gerektiği durumlarda kargo ile gönderim ve iade birlikte organize edilir." },
    ],
  },
  pages: [
    {
      slug: "apostil-nereden-alinir",
      nav: "Nereden Alınır?",
      title: "Apostil Nereden Alınır? Belge Türüne Göre Yetkili Makam",
      description:
        "Apostil nereden alınır? Diploma, nüfus kaydı, noter onaylı tercüme, mahkeme kararı ve sabıka kaydı için yetkili makamlar ve başvuru öncesi kontrol listesi.",
      h1: "Apostil Nereden Alınır?",
      intro:
        "Apostil başvurusunda en sık yapılan hata, belgeyi yanlış makama götürmektir. Yetkili makam belgenin idari mi adli mi olduğuna göre değişir. Aşağıdaki rehber, en çok sorulan belgeler için genel çerçeveyi verir; başvurudan önce güncel bilgiyi kurumdan teyit etmeyi unutmayın.",
      sections: [
        {
          h2: "İdari belgeler: valilik ve kaymakamlıklar",
          p: [
            "Nüfus müdürlüğünden alınan kayıt örnekleri, okul ve üniversite belgeleri, belediye ve diğer idari kurumların belgeleri ile noter onaylı tercümeler genellikle idari belge kabul edilir. Bu belgelerin apostil işlemleri valilik ve kaymakamlıkların ilgili birimlerinde yapılır.",
            "Noter onaylı tercümeye apostil alınacaksa, apostil şerhi tercümenin noter onay sayfasına düşülür. Bu nedenle tercüme ve noter onayının eksiksiz ve kurallara uygun olması, apostil başvurusunun sorunsuz geçmesi için ilk şarttır.",
          ],
          bullets: ["Tam vukuatlı nüfus kayıt örneği", "Diploma ve transkript", "Öğrenci belgesi", "Noter onaylı tercümeler", "İkametgâh ve diğer idari belgeler"],
        },
        {
          h2: "Adli belgeler: yetkili adli makamlar",
          p: [
            "Mahkeme kararları, adli sicil kaydı gibi yargı makamlarınca düzenlenen belgelerde apostil yetkisi adli makamlardadır. Hangi birimin yetkili olduğu ve başvuru usulü, belgenin düzenlendiği yere göre farklılık gösterebilir.",
            "Mahkeme kararlarında kesinleşme şerhi gibi ek kayıtlar da önem taşır. Yurt dışında tanıma ve tenfiz gibi işlemler için karar istenecekse, avukatınızla birlikte hangi şerhlerin gerektiğini belirleyip ardından tercüme ve apostil sürecine geçmek gerekir.",
          ],
        },
        {
          h2: "Başvurudan önce kontrol listesi",
          p: ["Kurum gişesinde vakit kaybetmemek için başvuru öncesinde aşağıdaki noktaları kontrol edin."],
          steps: [
            "Belgeyi kabul edecek yabancı kurumun apostil ve tercüme şartını yazılı olarak öğrenin.",
            "Belgenin aslı mı, onaylı sureti mi, tercümesi mi apostil alacak; netleştirin.",
            "Belgedeki isimlerin pasaporttaki yazımla aynı olup olmadığını kontrol edin.",
            "Tercüme gerekiyorsa hedef dili ve noter onayını önceden planlayın.",
            "Randevu ve harç bilgisini başvuru yapacağınız kurumdan teyit edin.",
          ],
        },
        {
          h2: "Biz hangi aşamada destek oluyoruz?",
          p: [
            "Apostil şerhini ilgili kamu makamı verir; tercüme bürosu apostil veremez. Bizim rolümüz, belgenin tercümesini yeminli tercümanla hazırlamak, noter onayına sunmak ve apostil için doğru makama yönlendirmektir. Böylece dosyanız ilk başvuruda eksiksiz olur.",
          ],
        },
      ],
      faq: [
        { q: "Apostili noter verebilir mi?", a: "Hayır. Noter, tercümenin yeminli tercüman tarafından yapıldığını onaylar. Apostil şerhi ise valilik, kaymakamlık veya adli makamlar gibi yetkili kamu kurumlarınca verilir." },
        { q: "Diploma için hangi belgeye apostil alınır?", a: "Kabul edecek kuruma göre değişir: bazı kurumlar diplomanın aslına veya onaylı suretine, bazıları noter onaylı tercümesine apostil ister. Başvurudan önce kurumun şartını öğrenmek gerekir." },
        { q: "Başkası benim yerime apostil başvurusu yapabilir mi?", a: "Birçok idari belgede başvuru belge sahibi dışında biri tarafından da yapılabilmektedir; ancak bazı durumlarda vekâletname istenebilir. Güncel uygulamayı ilgili kurumdan teyit edin." },
      ],
    },
    {
      slug: "apostil-tercume",
      nav: "Apostil Tercüme",
      title: "Apostil Tercüme: Apostilli Belgenin Yeminli Tercümesi",
      description:
        "Apostil tercüme nasıl yapılır? Apostil şerhinin tercümeye dahil edilmesi, yeminli tercüme, noter onayı ve yurt dışından gelen belgelerde doğru sıra.",
      h1: "Apostil Tercüme",
      intro:
        "Apostil tercüme, apostil şerhi taşıyan bir belgenin şerhiyle birlikte hedef dile yeminli tercüman tarafından çevrilmesidir. Şerhin atlanması, isimlerin farklı yazılması veya sayfaların eksik bırakılması, dosyanın kurumdan geri dönmesinin en yaygın nedenleridir.",
      sections: [
        {
          h2: "Apostil şerhi de çevrilmeli",
          p: [
            "Apostil şerhi, sözleşmede belirlenen standart başlıklar içerir: belgeyi düzenleyen ülke, imzalayan kişi, sıfatı, mühür, onay yeri ve tarihi, onay numarası ve onaylayan makam. Tercümede bu alanların tamamı, belgenin asıl metniyle aynı titizlikle aktarılmalıdır.",
            "Bazı ülkelerde apostil ayrı bir sayfa olarak eklenir, bazılarında belgenin arkasına damga olarak basılır. Hangi biçimde olursa olsun, şerhin tercümesi dosyada belgenin tercümesiyle birlikte yer almalıdır.",
          ],
        },
        {
          h2: "Yurt dışından Türkiye'ye gelen belgeler",
          p: [
            "Yurt dışında düzenlenmiş ve apostil almış bir belge Türkiye'de nüfus müdürlüğü, tapu, mahkeme veya üniversite gibi bir kuruma sunulacaksa genellikle şu sıra izlenir: belge ve apostil şerhi Türkçeye yeminli tercüme edilir, tercüme notere onaylatılır ve dosya kuruma teslim edilir.",
          ],
          steps: [
            "Belgenin tüm sayfalarını ve apostil şerhini tarayın.",
            "Kişi adlarının pasaport ve kimlik yazımlarını paylaşın.",
            "Yeminli tercüme ve redaksiyon yapılır.",
            "Tercüme noter onayına sunulur.",
            "Dosya kuruma teslim edilmeye hazırdır.",
          ],
        },
        {
          h2: "Türkiye'den yurt dışına giden belgeler",
          p: [
            "Türkiye'de düzenlenen bir belge yurt dışında kullanılacaksa çoğunlukla noter onaylı tercüme hazırlanır ve apostil şerhi tercümeye alınır. Bazı ülkeler hem asıl belgeye hem tercümeye apostil isteyebilir. Kurumun şartını görmeden iki kez masraf yapmamak için önce yazılı bilgi almanızı öneririz.",
          ],
        },
        {
          h2: "Sık çevrilen apostilli belgeler",
          p: ["Aşağıdaki belgeler en sık apostilli tercüme talep edilen belgeler arasındadır."],
          bullets: [
            "Doğum, evlilik ve boşanma belgeleri",
            "Mahkeme kararları ve kesinleşme şerhleri",
            "Diploma, transkript ve denklik belgeleri",
            "Vekâletnameler ve muvafakatnameler",
            "Şirket evrakı ve ticaret sicil kayıtları",
          ],
        },
      ],
      faq: [
        { q: "Apostil şerhi İngilizce ve Fransızca karışık yazılmış, ikisi de çevrilir mi?", a: "Evet. Şerhteki tüm metin ve damga içerikleri, hangi dilde yazılmış olursa olsun Türkçeye aktarılır." },
        { q: "Belgenin aslını göndermem gerekiyor mu?", a: "Tercüme için taranmış kopya çoğu zaman yeterlidir. Noter onayı veya kurum teslimi sırasında aslın görülmesi gerekebilir; bu durumda gönderim birlikte planlanır." },
        { q: "Hangi dillerde apostil tercüme yapılıyor?", a: "İngilizce, Almanca, Fransızca, Rusça, Arapça başta olmak üzere birçok dilde yeminli tercüman ağıyla çalışılır. Nadir diller için uygunluk önceden kontrol edilir." },
      ],
    },
    {
      slug: "apostil-ulkeleri",
      nav: "Apostil Ülkeleri",
      title: "Apostil Ülkeleri: Apostil mi Konsolosluk Tasdiki mi?",
      description:
        "Hangi ülkeler apostil kabul eder, hangilerinde konsolosluk tasdiki gerekir? Lahey Apostil Sözleşmesi, yeni katılan ülkeler ve güncel durumu kontrol etme yolları.",
      h1: "Apostil Ülkeleri: Hangi Ülke Apostil Kabul Eder?",
      intro:
        "Belgenin hangi yoldan onaylanacağı, kullanılacağı ülkenin 1961 Lahey Apostil Sözleşmesi'ne taraf olup olmamasına bağlıdır. Taraf ülkelerde apostil yeterliyken, taraf olmayan ülkelerde daha uzun bir konsolosluk tasdiki zinciri uygulanır.",
      sections: [
        {
          h2: "Apostil kabul eden ülkeler",
          p: [
            "Avrupa Birliği ülkelerinin tamamı, Birleşik Krallık, ABD, Rusya, Ukrayna, Gürcistan, Azerbaycan ve daha birçok ülke sözleşmeye taraftır. Son yıllarda sözleşmeye yeni katılımlar olmuştur; örneğin Çin 2023'te, Kanada 2024'te sözleşmeye katılmıştır.",
            "Taraf ülkeler listesi zaman zaman değişir. Güncel listeyi Lahey Uluslararası Özel Hukuk Konferansı'nın (HCCH) resmî sitesinden kontrol etmek en güvenilir yoldur.",
          ],
        },
        {
          h2: "Apostil kabul etmeyen ülkeler",
          p: [
            "Sözleşmeye taraf olmayan ülkelerde (örneğin Birleşik Arap Emirlikleri ve Katar gibi ülkelerde) apostil şerhi tek başına yeterli değildir. Bu ülkeler için belge genellikle noter onayından sonra Dışişleri tasdikine, ardından ilgili ülkenin Türkiye'deki konsolosluğunun onayına sunulur.",
            "Konsolosluk tasdiki, ülkeden ülkeye farklı belge listeleri, randevu sistemleri ve ücretler içerir. Bu nedenle süreç başlamadan önce ilgili konsolosluğun güncel şartları mutlaka öğrenilmelidir.",
          ],
        },
        {
          h2: "Geçiş dönemindeki ülkelerde dikkat",
          p: [
            "Sözleşmeye yeni katılan bir ülkeden gelen eski tarihli belgelerde konsolosluk tasdiki, yeni belgelerde apostil görülebilir. Belgenizdeki onay türü ne olursa olsun, tercümede mevcut onayın eksiksiz aktarılması gerekir. Hangi onayın Türkiye'de kabul edileceğini belgeyi alacak kurumdan teyit edin.",
          ],
        },
      ],
      faq: [
        { q: "Ülke listesine nereden bakabilirim?", a: "HCCH'nin resmî sitesinde Apostil Sözleşmesi'nin güncel taraf ülkeleri listesi yayımlanır. Kurumlar da kendi kabul şartlarını ayrıca belirtebilir." },
        { q: "Taraf olmayan ülke için ne kadar süre ayırmalıyım?", a: "Konsolosluk tasdiki zinciri birden fazla kurumdan geçtiği için apostile göre daha uzun sürer. Randevu yoğunluğuna göre süre değişebileceğinden işlemi erken başlatmanızı öneririz." },
      ],
    },
    {
      slug: "online-apostil-basvurusu",
      nav: "Online Başvuru",
      title: "Online Apostil ve Tercüme Başvurusu: Şehir Dışından İşlem",
      description:
        "İstanbul dışındaysanız apostil ve tercüme sürecini online başlatın: belge gönderimi, yeminli tercüme, noter onayı, apostil yönlendirmesi ve kargo ile teslim.",
      h1: "Online Apostil ve Tercüme Başvurusu",
      intro:
        "Türkiye'nin farklı şehirlerinden veya yurt dışından ulaşan müşterilerimiz için süreci belge görüntüsü üzerinden başlatıyoruz. Tercüme hazırlanırken asıl belgenin gerekip gerekmediği ve teslim şekli birlikte planlanır.",
      sections: [
        {
          h2: "Online süreç nasıl işler?",
          p: ["Belgenizi göndermenizden teslim alana kadar her adımda size bilgi verilir."],
          steps: [
            "Belgeyi WhatsApp veya e-posta ile gönderin, kullanım ülkesini ve kurumu yazın.",
            "Size belgeye özel yol haritası ve teslim planı iletilir.",
            "Yeminli tercüme hazırlanır, kontrol edilir ve noter onayına sunulur.",
            "Apostil gerekiyorsa doğru makam ve başvuru adımları paylaşılır.",
            "Dosya elden teslim edilir veya kargoyla gönderilir.",
          ],
        },
        {
          h2: "Hangi durumlarda asıl belge gerekir?",
          p: [
            "Tercüme için genellikle net bir tarama yeterlidir. Ancak noter onayında belgenin aslının görülmesi istenebilir ve apostil başvurusu da çoğu zaman asıl belge veya noter onaylı tercüme üzerinden yapılır. Bu nedenle belgenizi ilk gönderdiğinizde asıl belgenin hangi adımda gerekeceğini açıkça belirtiriz.",
          ],
        },
        {
          h2: "Güvenli belge paylaşımı",
          p: [
            "Kimlik ve nüfus belgeleri kişisel veri içerir. Belgeleri yalnızca resmî iletişim kanallarımız üzerinden göndermenizi, gereksiz kopyaları paylaşmamanızı öneririz. Tercüme tamamlandıktan sonra dosyalar yalnızca işin gerektirdiği süre boyunca saklanır.",
          ],
        },
      ],
      faq: [
        { q: "Yurt dışındayım, Türkiye'deki belgem için apostil işlemi yapılabilir mi?", a: "Belgenin türüne göre başvurunun kim tarafından yapılabileceği değişir; bazı durumlarda vekâletname gerekebilir. Belgenizi gönderin, size özel yolu birlikte belirleyelim." },
        { q: "Teslim nasıl yapılıyor?", a: "İstanbul'da ofisten elden teslim edilebilir; şehir dışı ve yurt dışı için kargo ile gönderim planlanır. Kargo şartları ve süresi gönderim yerine göre değişir." },
      ],
    },
  ],
};
