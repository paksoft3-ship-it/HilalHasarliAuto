import type { FaqItem } from "./faq";

/** Simple structured content block (avoids a markdown dependency). */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "note"; text: string }
  | { type: "img"; src: string; alt: string; width?: number; height?: number }
  | { type: "table"; header: string[]; rows: string[][] }
  /** Card linking out to a news publisher's own video page. Never rehost the
   *  video itself — this is a styled link, not an embed of someone else's media. */
  | { type: "video_link"; title: string; source: string; date: string; href: string }
  /** In-article conversion banner: heading + optional subtext + CtaGroup (Ara/WhatsApp). */
  | { type: "cta_banner"; heading: string; text?: string; whatsappMessage?: string };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  /** SEO meta description override (trimmed for SERPs). Falls back to `excerpt`. */
  metaDescription?: string;
  /** Per-post SEO keywords override. Falls back to shared `blogMetaKeywords`. */
  metaKeywords?: string;
  /** SEO `<title>` override. Falls back to `title`. */
  seoTitle?: string;
  /** Canonical URL override. Falls back to the auto-generated route. */
  canonical?: string;
  /** Robots directive override (e.g. "noindex, follow"). */
  robots?: string;
  /** Open Graph image override. Falls back to `image`. */
  ogImage?: string;
  category: string;
  /** ISO date — editable; sample content for development. */
  date: string;
  /** ISO date of the last content edit (CMS updatedAt). Falls back to `date`. */
  modified?: string;
  readingMinutes: number;
  image: string;
  imageAlt: string;
  body: Block[];
  faqs?: FaqItem[];
  /** Mark sample content so it is clearly non-production. */
  sample: boolean;
}

export const blogCategories = [
  "Hasarlı Araç",
  "Pert ve Ağır Hasar",
  "Araç Değerleme",
  "Noter ve Devir",
  "Hurda ve Çekme Belgeli",
  "Belgeler ve Sorgulama",
  "Sigorta ve Tazminat",
];

/** Shared meta keywords for editorial (blog + guide) pages. */
export const blogMetaKeywords =
  "hasarlı araç, kazalı araç satışı, pert araç, hurda araç, araç satış rehberi";

export const blogPosts: BlogPost[] = [
  {
    "slug": "kayseri-hurda-arac-alimi",
    "title": "Kayseri Hurda Araç Alımı: Değerleme, Belgeler ve Satış",
    "seoTitle": "Kayseri Hurda Araç Alımı: Değerleme, Belgeler ve Satış",
    "excerpt": "Kayseri hurda araç alımı için mevcut kayıt, değerleme ve alıcı seçeneklerini inceleyin. Ücretsiz ekspertiz, belge, ödeme ve teslim hazırlığını netleştirin.",
    "metaDescription": "Kayseri hurda araç alımı için mevcut kayıt, değerleme ve alıcı seçeneklerini inceleyin. Ücretsiz ekspertiz, belge, ödeme ve teslim hazırlığını netleştirin.",
    "metaKeywords": "kayseri hurda araç alımı, hurda araç alımı, hurda araç satışı, hasarlı araç alımı, ücretsiz ekspertiz",
    "category": "Hurda ve Çekme Belgeli",
    "date": "2026-11-26",
    "readingMinutes": 6,
    "image": "/images/blog/kayseri-hurda-arac-alimi-kapak.webp",
    "imageAlt": "Kayseri hurda araç alımı için avluda bekleyen bordo station wagon",
    "body": [
      {
        "type": "p",
        "text": "Kayseri hurda araç alımı için teklif ararken aracın fiziki durumunu, resmî kaydını ve teslim koşullarını birlikte ele alın. Biz fotoğraflarla ön değerlendirme yapıyor, ücretsiz ekspertizle son bedeli yerinde netleştiriyoruz. Günlük dilde kullanılan hurda ifadesini mevcut belgeyle ayrıca karşılaştırıyoruz."
      },
      {
        "type": "p",
        "text": "Araç uzun süredir kullanılmıyor veya bir serviste bekliyor olabilir. İlk görüşmede bildiğiniz bilgileri paylaşmanız yeterlidir. Alıcıları karşılaştırırken teklifin hangi incelemeye dayandığını ve masrafları kimin karşılayacağını sorun. Son kararı bütün koşullar belli olduğunda değerlendirin."
      },
      {
        "type": "h2",
        "text": "Kayseri hurda araç alımı hangi araçlar için görüşülür?"
      },
      {
        "type": "p",
        "text": "Çalışmayan, ciddi hasarlı veya ekonomik ömrünü doldurduğu düşünülen araçlar için değerlendirme isteyebilirsiniz. Bu tanımlar fiziki duruma ilişkindir. Resmî hurda kaydının bulunup bulunmadığı ayrı kontrol edilir. Yaş veya dış görünüm tek başına kayıt türünü göstermez."
      },
      {
        "type": "p",
        "text": "Hasarlı, kazalı, pert, yanık, ağır hasarlı, çekme belgeli ve motor arızalı araçları da durumlarına göre değerlendiriyoruz. [Hurda araç alımı](/arac-alimi/hurda-arac-alimi) başvurusunda mevcut belgenin türünü ve bildiğiniz hasarı ayrı belirtin. Emin olmadığınız bilgiyi tahmin ederek kesinleştirmeyin."
      },
      {
        "type": "h3",
        "text": "Pert, ağır hasar, çekme ve hurda neyi anlatır?"
      },
      {
        "type": "p",
        "text": "Pert, günlük dilde ciddi hasarlı araç için de kullanılabilir. Resmî dosyada hangi tespitin yapıldığı ayrıca kontrol edilmelidir. Bu ifade tek başına satış veya teslim yolunu açıklamaz."
      },
      {
        "type": "p",
        "text": "Ağır hasar, sigorta değerlendirmesindeki bir tespittir. Çekme, aracın trafikten çekilmesine ilişkin kayıt durumunu anlatır. Hurda kaydı ise ayrı bir statüdür. Alıcıya hepsini aynı anlamda söylemek yerine mevcut belgedeki bilgiyi aktarın."
      },
      {
        "type": "p",
        "text": "Bu ayrım teklifin yanı sıra resmî hazırlık için de önemlidir. Bir fotoğrafa bakarak bütün işlemlerin normal araç devriyle biteceğini varsaymayın. Kayıt durumu netleşmeden kesin randevu oluşturmayın. Eksik bilgi varsa hangi konunun teyit edileceğini not edin."
      },
      {
        "type": "h2",
        "text": "Değerleme hangi bilgilere dayanır?"
      },
      {
        "type": "p",
        "text": "Marka, model, yıl ve bilinen kilometre temel bilgileri oluşturur. Gösterge okunamıyorsa son bildiğiniz değerin yaklaşık olduğunu yazın. Aracın ne zamandır beklediğini bildiğiniz kadarıyla belirtin. Başkasından gelen eski bilgiyi güncelmiş gibi aktarmayın."
      },
      {
        "type": "p",
        "text": "Gövde ve kabinin mevcut görünümünü genel fotoğraflarla gösterin. Hasarlı veya eksik görünen alanların ayrıntılarını ekleyin. Kapı veya kaput açılamıyorsa bunu söyleyin. Görüntü almak için zorlamanız gerekmez."
      },
      {
        "type": "p",
        "text": "Motorun çalışması, aracın kendi gücüyle yürümesi ve tekerleklerin dönmesi farklı bilgilerdir. Uzun zamandır denenmediyse belirtin. Ön teklif almak için yeni bir çalıştırma denemesi yapmanız gerekmez. Yerinde incelemeyi mevcut durum üzerinden planlayalım."
      },
      {
        "type": "p",
        "text": "Sökülmüş aksamın nerede tutulduğunu öğrenin. Eski fotoğraftaki bir bölüm bugün araç üzerinde bulunmayabilir. Teslimde araçla verileceklerin kapsamı belli olsun. Son bedeli aynı bütünlük üzerinden teyit edin."
      },
      {
        "type": "h3",
        "text": "Fotoğraftan teklif ile son teklif nasıl ayrılır?"
      },
      {
        "type": "p",
        "text": "Ön değerlendirme gönderdiğiniz mevcut bilgiye dayanır. Yerinde incelemede araç başında görülen durum ele alınır. Fotoğrafın tarihini ve sonradan değişen ayrıntıları bu nedenle belirtin. Görüşme notunuzda teklifin hangi aşamada verildiği belli olsun."
      },
      {
        "type": "p",
        "text": "Bir alıcı eski fotoğraftan, diğeri güncel incelemeden bedel söylediyse doğrudan eşdeğer kabul etmeyin. Güncel bilgiyi bütün görüşmelere yansıtın. Teslim kapsamını da aynı hâle getirin. Son karar öncesinde bedeli ve koşulları birlikte değerlendirin."
      },
      {
        "type": "img",
        "src": "/images/blog/kayseri-hurda-arac-alimi-1.webp",
        "alt": "Teslim alınmak üzere güvene alınmış krem sedan",
        "width": 1200,
        "height": 800
      },
      {
        "type": "h2",
        "text": "Bireysel alıcı, galeri ve firma nasıl karşılaştırılır?"
      },
      {
        "type": "p",
        "text": "Bireysel alıcıyla görüşürken aracı kimin inceleyeceğini ve nasıl teslim alacağını sorun. Galeride aracın mevcut hâli ve kayıt bilgisiyle değerlendirildiğini teyit edin. Araç alım firmasında da son teklif, evrak kontrolü ve taşıma kapsamını açıkça isteyin."
      },
      {
        "type": "p",
        "text": "Alıcının türü bütün şartları tek başına belirlemez. Aynı kategorideki iki alıcı farklı teslim noktaları veya inceleme yöntemleri önerebilir. Her birine aynı güncel bilgiyi gönderin. Karşılaştırmayı yalnızca söylenen bedelle bitirmeyin."
      },
      {
        "type": "table",
        "header": [
          "Konu",
          "Alıcıya yöneltilecek soru"
        ],
        "rows": [
          [
            "İnceleme",
            "Bedel fotoğraftan mı, yerinde kontrolden sonra mı verildi?"
          ],
          [
            "Kayıt",
            "Mevcut belgeye uygun işlem yolu netleşti mi?"
          ],
          [
            "Bütünlük",
            "Hangi aksam araçla birlikte verilecek?"
          ],
          [
            "Masraflar",
            "Ekspertiz, noter ve çekici gideri kime ait?"
          ],
          [
            "Teslim",
            "Araç kime, nerede ve hangi evrakla verilecek?"
          ],
          [
            "Ödeme",
            "İlgili işlemde hangi aşamada tamamlanacak?"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Hurdaya ayırma gerekiyorsa yetkili teslim ve kayıt kapatma belgesi sürecini ayrıca teyit edin. Bir firmanın araç için teklif vermesi, yetkili ÖTA tesisi olduğunu göstermez. Ön değerlendirmemiz resmî teslim belgesinin yerine geçmez. Teslimin hangi yetki ve evrakla yapılacağı açık olsun."
      },
      {
        "type": "h2",
        "text": "Ön tekliften resmî işlem ve teslime nasıl ilerlenir?"
      },
      {
        "type": "ol",
        "items": [
          "Ön değerlendirme isteyin. Fotoğrafları, temel araç bilgisini, mevcut kaydı ve açık konumu gönderin.",
          "Ücretsiz ekspertizi planlayın. Aracı gösterecek kişi, anahtar ve giriş saati belli olsun.",
          "Son bedel ve kapsamda anlaşın. Yerinde görülen araç hâli üzerinden teklif netleşir. Aksam ve teslim noktası konuşulur.",
          "Belgeye uygun resmî işlemi hazırlayın. Devre uygun araçta noter satışı planlanır. Kapsamdaki işlemde bedel devir öncesi Güvenli Ödeme Sistemi’ne aktarılır.",
          "Ödeme ve teslimi sonuçlandırın. Noter devriyle bedel satıcıya geçer. Resmî hurda kaydı veya hurdaya ayırma yolunda ilgili şartlar ayrıca teyit edilir."
        ]
      },
      {
        "type": "p",
        "text": "Normal araç devriyle kayıt kapatma aynı işlem değildir. Mevcut belgeye uygun yol baştan belirlenmelidir. Kayıt kısıtı veya eksik evrak varsa önce o konu netleşir. İşlemleri tamamlanan noter satışlarında aynı gün ödeme sunuyoruz."
      },
      {
        "type": "h2",
        "text": "Hangi belgeler hazır olmalı?"
      },
      {
        "type": "p",
        "text": "Kimlik ve ruhsat veya mevcut tescil belgesiyle başlayın. Varsa çekme belgesi, hurda kaydına ilişkin evrak ve önceki raporu belirtin. Belge kaybı varsa ilk görüşmede söyleyin. Tamamlama adımını ilgili işlem yapılacak yerle önceden görüşün."
      },
      {
        "type": "p",
        "text": "Kayıt sahibi dışında biri resmî işlemi takip edecekse temsil yetkisi kontrol edilmelidir. Anahtarı tutan kişiyle satış yetkisine sahip kişi farklı olabilir. Gerekli belgeyi noterle teyit edin. Aracı kimin göstereceğini ayrıca belirtin."
      },
      {
        "type": "p",
        "text": "Bilinen rehin, haciz veya başka kayıt kısıtını baştan paylaşın. Ön teklif alınması bu konunun çözüldüğünü göstermez. İşleme etkisi netleşmeden kesin randevu oluşturmayın. Noter masrafıyla mevcut araç borçlarının farklı konular olduğunu da görüşmede ayırın."
      },
      {
        "type": "h2",
        "text": "Kayseri’de konum ve teslim nasıl planlanır?"
      },
      {
        "type": "p",
        "text": "Kocasinan veya Melikgazi’deki aracın ilçe, mahalle ve açık konumunu gönderin. Servis ya da avludaysa hangi girişin kullanılacağını öğrenin. Anahtarın kimde ve hangi saatte erişilebilir olduğu belli olsun. İşletme adı tek başına taşıma hazırlığı için yeterli olmayabilir."
      },
      {
        "type": "p",
        "text": "Örneğin siz Melikgazi’deyken araç Kocasinan’daki bir iş yerinde bekleyebilir. Ön incelemeyi araç başındaki kişinin uygun saatine göre planlayalım. Belge hazırlığını kayıt sahibinin durumuna göre ayrıca ele alalım. Kapalı otoparkta yükseklik sınırı veya avluda dar kapı varsa paylaşın."
      },
      {
        "type": "p",
        "text": "[Kayseri araç alım bölgemizi](/hizmet-bolgeleri/kayseri) inceleyip konumla başvuru yapabilirsiniz. Hizmet ve randevu uygunluğu araç ve erişim değerlendirmesiyle netleşir. Adres veya anahtarı tutan kişi değişirse bildirin. Son teslim planı güncel koşullara dayansın."
      },
      {
        "type": "h2",
        "text": "Biz hangi masrafları karşılıyoruz?"
      },
      {
        "type": "p",
        "text": "Yerinde ekspertiz ücretsizdir. Alımı gerçekleşen araç için gerekli çekici masrafını, noter devriyle tamamlanan satışta noter masrafını biz karşılıyoruz. Resmî hurda yolundaki belge, teslim ve ödeme koşulları ayrıca görüşülür. Bu kapsamı son bedelle birlikte teyit edebilirsiniz."
      },
      {
        "type": "p",
        "text": "Teslim öncesi aracın aynı yerde bulunduğunu ve kararlaştırılan aksamın hazır olduğunu öğrenin. Belge hazırlığında yeni bir gelişme varsa paylaşın. Giriş saatini ve anahtar bilgisini yeniden kontrol edin. Randevuyu bütün hazırlıklar netleştiğinde tamamlayalım."
      },
      {
        "type": "p",
        "text": "Güncel fotoğrafları, varsa plakayı, marka ve modeli WhatsApp’tan gönderin. Telefonla Kayseri’deki konumu ve mevcut belge bilgisini de paylaşabilirsiniz. Ücretsiz ekspertizle değerleme, resmî işlem ve teslim hazırlığını birlikte netleştirelim."
      }
    ],
    "faqs": [
      {
        "q": "Araç eskiyse hurda kaydı var kabul edilir mi?",
        "a": "Hayır, yaş ve görünüm kayıt türünü göstermez. Mevcut belge ve tescil bilgisi kontrol edilmelidir. İşlem yolunu bu bilgiyle netleştirelim."
      },
      {
        "q": "Birden fazla alıcıdan teklif alabilir miyim?",
        "a": "Aynı güncel bilgilerle teklifleri karşılaştırabilirsiniz. İnceleme aşamasını, masrafları ve teslim şartlarını da kaydedin. Ön değerlendirmeyle son bedeli ayrı tutun."
      },
      {
        "q": "Çalışmayan araç için ücretsiz ekspertiz olur mu?",
        "a": "Mevcut konumda inceleme planlayabiliriz. Fotoğraf ve erişim bilgisini paylaşın. Teklif için çalıştırma denemesi yapmanız gerekmez."
      },
      {
        "q": "Hurdaya ayırma gerekiyorsa neyi sormalıyım?",
        "a": "Teslimin kime, hangi yetkiyle ve hangi belge karşılığında yapılacağını sorun. Normal araç devri yapılacağını varsaymayın. Ödeme şartlarını da ilgili işleme göre teyit edin."
      }
    ],
    "sample": false
  },
  {
    "slug": "cekme-belgeli-arac-alan-yerler",
    "title": "Çekme Belgeli Araç Alan Yerler: Süreç ve Alıcı Seçimi",
    "seoTitle": "Çekme Belgeli Araç Alan Yerler: Süreç ve Alıcı Seçimi",
    "excerpt": "Çekme belgeli araç alan yerler arasında teklifleri karşılaştırın. Ücretsiz ekspertiz, kayıt, noter, ödeme ve teslim koşullarını aynı listeyle netleştirin.",
    "metaDescription": "Çekme belgeli araç alan yerler arasında teklifleri karşılaştırın. Ücretsiz ekspertiz, kayıt, noter, ödeme ve teslim koşullarını aynı listeyle netleştirin.",
    "metaKeywords": "çekme belgeli araç alan yerler, çekme belgeli araç alımı, çekme belgeli araç satış, araç alım firmaları, araç teklif karşılaştırma",
    "category": "Hasarlı Araç",
    "date": "2026-11-25",
    "readingMinutes": 6,
    "image": "/images/blog/cekme-belgeli-arac-alan-yerler-kapak.webp",
    "imageAlt": "Grafit hatchback aracın yanında alıcı tekliflerinin karşılaştırılması",
    "body": [
      {
        "type": "p",
        "text": "Çekme belgeli araç alan yerler arasında seçim yaparken yalnızca söylenen araç bedeline bakmayın. İncelemenin nasıl yapılacağını, mevcut kaydın nasıl ele alınacağını ve taşıma koşullarını da sorun. Biz son teklifi ücretsiz yerinde ekspertizle, araç ve belge durumunu birlikte değerlendirerek netleştiriyoruz."
      },
      {
        "type": "p",
        "text": "Aracı bir bireysel alıcı, galeri veya araç alım firması değerlendirmek isteyebilir. Her birine aynı güncel fotoğrafları ve çekme kaydına ilişkin bilgiyi gönderin. Böylece tekliflerin hangi koşullara dayandığını karşılaştırabilirsiniz. Ön değerlendirmeyle yerinde inceleme sonrası verilen son bedeli ayrı kaydedin."
      },
      {
        "type": "h2",
        "text": "Çekme belgeli araç alan yerler hangi bilgileri ister?"
      },
      {
        "type": "p",
        "text": "Marka, model, yıl ve bilinen kilometre ilk bilgileri oluşturur. Aracın mevcut fiziki hâli, anahtarın yeri ve açık konumu da paylaşılmalıdır. Çekme kaydını gösteren belgenin mevcut durumunu belirtin. Eksik bilgiyi teyit bekleyen konu olarak yazın."
      },
      {
        "type": "p",
        "text": "Hasarlı, kazalı, pert, hurda, yanık, ağır hasarlı ve motor arızalı araçları da durumlarına göre değerlendiriyoruz. [Çekme belgeli araç alımı](/arac-alimi/cekme-belgeli-arac-alimi) için başvururken kayıt bilgisiyle hasar bilgisini ayrı aktarın. Biri diğerinin yerine geçmez."
      },
      {
        "type": "h3",
        "text": "Pert, ağır hasar, çekme ve hurda neyi anlatır?"
      },
      {
        "type": "p",
        "text": "Pert, günlük dilde ciddi hasarlı araçlar için de kullanılabilir. Resmî dosyada hangi tespitin bulunduğu ayrıca kontrol edilir. Tek başına bu ifade aracın nasıl devredileceğini açıklamaz."
      },
      {
        "type": "p",
        "text": "Ağır hasar, sigorta değerlendirmesindeki bir tespittir. Çekme, aracın trafikten çekilmesine ilişkin kayıt durumudur. Hurda kaydı ise ayrı bir statüdür. Bunları aynı anlamda kullanmak yerine mevcut belgedeki bilgiyi alıcıya açıkça söyleyin."
      },
      {
        "type": "p",
        "text": "Çekme kaydı, aracın her durumda kazalı veya motor arızalı olduğunu göstermez. Fiziki durum ayrıca değerlendirilmelidir. Motorun çalışması da karayolunda kullanılabileceği anlamına gelmez. Trafikten çekilmiş aracı görüşmeye götürmek için sürmeyin."
      },
      {
        "type": "h2",
        "text": "Bireysel alıcı, galeri ve firma nasıl karşılaştırılır?"
      },
      {
        "type": "p",
        "text": "Bireysel alıcıyla görüşürken incelemeyi kimin yapacağını ve aracı nasıl teslim alacağını öğrenin. Galeride mevcut çekme kaydıyla değerlendirildiğini teyit edin. Araç alım firmasında da son teklifin dayanağını, evrak kontrolünü ve taşıma hazırlığını açıkça isteyin."
      },
      {
        "type": "p",
        "text": "Alıcının türü bütün şartları tek başına belirlemez. Aynı kategorideki iki alıcı farklı inceleme veya teslim koşulları sunabilir. Karşılaştırmayı yalnızca unvan üzerinden bitirmeyin. Her birinden aynı sorulara cevap alın."
      },
      {
        "type": "table",
        "header": [
          "Konu",
          "Her alıcıya sorulacak soru"
        ],
        "rows": [
          [
            "İnceleme",
            "Bedel fotoğraftan mı, yerinde incelemeden sonra mı verildi?"
          ],
          [
            "Kayıt",
            "Çekme belgesi ve mevcut kısıtlar görüşüldü mü?"
          ],
          [
            "Kapsam",
            "Hangi araç hâli ve aksam bedelin içinde?"
          ],
          [
            "Masraflar",
            "Ekspertiz, noter ve çekici gideri kime ait?"
          ],
          [
            "Ödeme",
            "Hangi resmî işlemle ve ne zaman tamamlanacak?"
          ],
          [
            "Taşıma",
            "Adres ve gerekli bildirim hazırlığı netleşti mi?"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Bir alıcı aracın mevcut adresten alınmasını, diğeri başka noktaya götürülmesini konuşuyorsa koşullar farklıdır. Bu farkı açıkça not edin. Son bedeli aynı araç durumu ve teslim şartlarıyla teyit edin. Yalnızca tek bir rakam üzerinden karar vermeyin."
      },
      {
        "type": "img",
        "src": "/images/blog/cekme-belgeli-arac-alan-yerler-1.webp",
        "alt": "Hasarlı crossover aracın incelenmesi",
        "width": 1200,
        "height": 800
      },
      {
        "type": "h2",
        "text": "Ortak teklif dosyanızı nasıl hazırlarsınız?"
      },
      {
        "type": "p",
        "text": "Temel araç bilgilerini ve mevcut kaydı kısa bir notta toplayın. Dört köşeden genel fotoğrafla varsa hasarlı bölge ayrıntılarını ekleyin. Görüntünün ne zamana ait olduğunu yazın. Eski bilgiyle güncel durumu ayrı gösterin."
      },
      {
        "type": "p",
        "text": "Sökülmüş aksam varsa nerede bulunduğunu ve araçla verilip verilmeyeceğini öğrenin. Servis incelemesinden sonra bütünlük değişmiş olabilir. Bu bilgiyi bütün alıcılara aynı şekilde aktarın. Son teklifin kapsamı teslim gününde yeniden tartışılacak belirsiz bir konu olmasın."
      },
      {
        "type": "h3",
        "text": "Bilmediğiniz bilgileri nasıl kaydedin?"
      },
      {
        "type": "p",
        "text": "Kilometre, son çalışma tarihi veya hareket durumu bilinmiyorsa bunu açıkça yazın. Başkasından gelen bilgiyi kesin teknik tespit gibi aktarmayın. Hangi kişinin neyi bildiğini belirtin. Ekspertizde teyit edilecek konuları birlikte sıralayalım."
      },
      {
        "type": "p",
        "text": "Ön teklif almak için aracı çalıştırmayı ya da hareket ettirmeyi denemeniz gerekmez. Mevcut görüntü ve bilgilerle başlayın. Anahtar kayıpsa ilk görüşmede söyleyin. İnceleme ve taşıma hazırlığını bu duruma göre ele alalım."
      },
      {
        "type": "h2",
        "text": "Ön değerlendirmeden resmî işlem ve teslime nasıl ilerlenir?"
      },
      {
        "type": "ol",
        "items": [
          "Teklif için bilgileri paylaşın. Fotoğrafları, temel araç bilgisini, mevcut çekme kaydını ve açık konumu gönderin.",
          "Ücretsiz ekspertizi planlayın. Aracı gösterecek kişi, anahtar ve giriş saati belli olsun. Erişim sınırlamasını bildirin.",
          "Son bedel ve kapsamda anlaşın. Yerinde görülen durum üzerinden teklif netleşir. Araçla verilecek aksam ve teslim noktası konuşulur.",
          "Noter hazırlığını tamamlayın. Satış uygunluğu ve evrak kontrol edilir. Kapsamdaki işlemde bedel devirden önce Güvenli Ödeme Sistemi’ne aktarılır.",
          "Ödeme ve teslimi sonuçlandırın. Noter devriyle bedel satıcıya geçer. Taşıma, mevcut kayda uygun hazırlıkla kararlaştırılan noktadan yapılır."
        ]
      },
      {
        "type": "p",
        "text": "İşlemleri tamamlanan noter satışlarında aynı gün ödeme sunuyoruz. Eksik evrak veya kayıt kısıtı varsa önce o konu açıklığa kavuşturulur. Ön teklif, resmî işlem uygunluğunun kesinleştiğini göstermez. Kesin randevuyu hazırlığa göre belirleyin."
      },
      {
        "type": "h2",
        "text": "Hangi belgeler elinizin altında bulunmalı?"
      },
      {
        "type": "p",
        "text": "Kimlik ve araç tescil belgesiyle başlayın. Çekme kaydını gösteren mevcut evrakı hazırlayın. Varsa hasar veya ekspertiz raporunu belirtin. Her araçta aynı belge bulunmayabilir; elinizde ne olduğunu açıkça söyleyin."
      },
      {
        "type": "p",
        "text": "Kayıt sahibi dışında biri resmî işlemi takip edecekse temsil yetkisi kontrol edilmelidir. Aracı bir yakınınızın göstermesiyle satış işlemini yapması farklı konulardır. Gerekli yetki belgesini işlem yapılacak noterle önceden teyit edin. Belge kayıpsa tamamlama adımını da görüşün."
      },
      {
        "type": "p",
        "text": "Bilinen rehin, haciz veya başka bir kayıt kısıtını paylaşın. Trafikten çekilmiş olması bütün kısıtların kalktığını göstermez. Alıcının teklif verirken aynı kayıt bilgisini aldığından emin olun. Satışa etkisi netleşmeden kesin randevu oluşturmayın."
      },
      {
        "type": "h2",
        "text": "Konum ve taşıma koşulları nasıl netleştirilir?"
      },
      {
        "type": "p",
        "text": "Aracın il, ilçe ve açık konumunu gönderin. İş yerinde bekliyorsa giriş kapısını, çalışma saatini ve anahtarı tutan kişiyi öğrenin. Kapalı otoparkta yükseklik sınırı veya avluda dar kapı varsa bildirin. Yalnızca işletme adıyla taşıma planlamayın."
      },
      {
        "type": "p",
        "text": "[Araç alım bölgelerimizi](/hizmet-bolgeleri) inceleyip bulunduğu yer için başvuru yapabilirsiniz. Hizmet ve randevu uygunluğunu araç ve konum bilgileriyle birlikte netleştirelim. Siz başka şehirdeyken ön incelemeyi araç başındaki kişi gösterebilir. Resmî işlem hazırlığı ayrıca ele alınır."
      },
      {
        "type": "p",
        "text": "Trafikten çekilmiş aracın adresi değişecekse mevcut kayda bağlı bildirim yükümlülüğünü ilgili tescil birimiyle önceden teyit edin. Motor çalışıyor diye karayolunda kullanmayın. Çekici ve randevu hazırlığı bu kayıt durumuyla birlikte planlanmalıdır. Yeni konumu bize de bildirin."
      },
      {
        "type": "h3",
        "text": "Teslimden önce neyi yeniden kontrol edin?"
      },
      {
        "type": "p",
        "text": "Anahtarın yerini, aracın mevcut adresini ve birlikte verilecek aksamı teyit edin. Bildirim ve belge hazırlığının durumunu kontrol edin. Giriş saati veya ilgili kişi değişmişse paylaşın. Son bedelle teslim koşullarını aynı güncel bilgi üzerinden netleştirin."
      },
      {
        "type": "h2",
        "text": "Bizim teklifimizde hangi masraflar konuşulur?"
      },
      {
        "type": "p",
        "text": "Yerinde ekspertiz ücretsizdir. Alımı yapılan araçta gerekli çekici masrafını, noter devriyle tamamlanan satışta noter masrafını biz karşılıyoruz. Mevcut araç borçları ve kayıt kısıtları ayrı konulardır. Masraf kapsamını son bedelle birlikte teyit edebilirsiniz."
      },
      {
        "type": "p",
        "text": "Görüşmenin sonunda bedeli, aksam kapsamını ve teslim adresini kaydedin. Başka bir teklif varsa hangi incelemeye dayandığını ayrıca not edin. Eksik konu için kimin takip edeceği belli olsun. Karşılaştırmayı bütün koşullar netleştiğinde tamamlayın."
      },
      {
        "type": "p",
        "text": "Güncel fotoğrafları, varsa plakayı, marka ve modeli WhatsApp üzerinden gönderin. Telefonla mevcut çekme belgesini ve konumu da paylaşabilirsiniz. Ücretsiz ekspertizle karşılaştırabileceğiniz son teklifi ve teslim kapsamını birlikte netleştirelim."
      }
    ],
    "faqs": [
      {
        "q": "Çekme belgeli araç mutlaka hasarlı mıdır?",
        "a": "Çekme kaydı tek başına fiziki hasarı göstermez. Aracın mevcut durumu ayrıca incelenir. Kayıt ve hasar bilgilerini ayrı paylaşın."
      },
      {
        "q": "Araç çalışıyorsa alıcıya sürebilir miyim?",
        "a": "Trafikten çekilmiş aracı karayolunda kullanmayın. Mevcut konumda inceleme ve uygun taşıma planını görüşün. Gerekli bildirim hazırlığını önceden teyit edin."
      },
      {
        "q": "Birden fazla yerden teklif alabilir miyim?",
        "a": "Aynı güncel bilgilerle teklifleri karşılaştırabilirsiniz. İnceleme aşaması, masraf ve teslim şartlarını da kaydedin. Ön değerlendirmeyle son bedeli ayrı tutun."
      },
      {
        "q": "Ruhsat sahibi şehir dışındaysa ne yapılır?",
        "a": "Fotoğraflarla ön görüşme başlayabilir. Aracı gösterecek kişi ve resmî işlemi yapacak kişi ayrı belirlenmelidir. Temsil gerekiyorsa noterle önceden teyit edin."
      }
    ],
    "sample": false
  },
  {
    "slug": "bursa-kazali-arac-alim-satim",
    "title": "Bursa Kazalı Araç Alım Satım: Alıcıları Karşılaştırma Rehberi",
    "seoTitle": "Bursa Kazalı Araç Alım Satım: Alıcıları Karşılaştırma Rehberi",
    "excerpt": "Bursa kazalı araç alım satım için alıcıları aynı koşullarla karşılaştırın. Ücretsiz ekspertiz, son teklif, noter, ödeme ve çekici kapsamını birlikte inceleyin.",
    "metaDescription": "Bursa kazalı araç alım satım için alıcıları aynı koşullarla karşılaştırın. Ücretsiz ekspertiz, son teklif, noter, ödeme ve çekici kapsamını birlikte inceleyin.",
    "metaKeywords": "bursa kazalı araç alım satım, kazalı araç alımı, bursa kazalı araç, kazalı araç alan firmalar, araç teklif karşılaştırma",
    "category": "Hasarlı Araç",
    "date": "2026-11-24",
    "readingMinutes": 5,
    "image": "/images/blog/bursa-kazali-arac-alim-satim-kapak.webp",
    "imageAlt": "Kazalı station wagon için alıcı tekliflerinin karşılaştırılması",
    "body": [
      {
        "type": "p",
        "text": "Bursa kazalı araç alım satım için farklı alıcılardan teklif alırken her birine aynı güncel bilgiyi gönderin. Söylenen bedelin yanında inceleme türünü, masrafları ve teslim koşullarını da sorun. Biz teklifin hangi araç hâline dayandığını yerinde incelemeyle netleştiriyoruz."
      },
      {
        "type": "p",
        "text": "Bir alıcı fotoğraftan değerlendirme yaparken diğeri aracı serviste görmüş olabilir. Bu iki bedelin dayanağı farklıdır. Karşılaştırmaya başlamadan önce hangi teklifin ön değerlendirme, hangisinin son teklif olduğunu kaydedin. Böylece aynı hazırlık düzeyindeki cevapları birlikte değerlendirebilirsiniz."
      },
      {
        "type": "h2",
        "text": "Bursa kazalı araç alım satım görüşmesi hangi araçlar için yapılır?"
      },
      {
        "type": "p",
        "text": "Önden, arkadan veya yandan darbe almış araçlar için değerlendirme isteyebilirsiniz. Kaza sonrasında çalışmayan veya yürümeyen araçların mevcut hâli de incelenebilir. Fotoğrafları genel görünüm ve hasar ayrıntılarıyla birlikte paylaşın. Bilmediğiniz bölümü hasarsız olarak tanımlamayın."
      },
      {
        "type": "p",
        "text": "Hasarlı, pert, hurda, yanık, ağır hasarlı, çekme belgeli ve motor arızalı araçları da kayıt ve fiziki durumlarına göre değerlendiriyoruz. [Kazalı araç alımı](/arac-alimi/kazali-arac-alimi) başvurusunda elinizdeki rapor ve mevcut tescil bilgisini ayrı belirtin. Kaza görüntüsü resmî kayıt türünü tek başına göstermez."
      },
      {
        "type": "h3",
        "text": "Pert, ağır hasar, çekme ve hurda nasıl ayrılır?"
      },
      {
        "type": "p",
        "text": "Pert, günlük dilde ciddi hasarlı araç için de kullanılan bir ifadedir. Resmî dosyada hangi tespitin yapıldığı ayrıca kontrol edilir. Bu sözcük tek başına satış yolunu açıklamaz."
      },
      {
        "type": "p",
        "text": "Ağır hasar, sigorta değerlendirmesindeki bir tespittir. Çekme, aracın trafikten çekilmesine ilişkin kayıt durumunu anlatır. Hurda kaydı ise ayrı bir statüdür. Alıcıya bunları aynı anlamda söylemek yerine mevcut belgedeki bilgiyi aktarın."
      },
      {
        "type": "h2",
        "text": "Bireysel alıcı, galeri ve firma nasıl karşılaştırılır?"
      },
      {
        "type": "p",
        "text": "Bireysel alıcıyla görüşürken incelemeyi kimin yapacağını ve aracı nasıl teslim alacağını sorun. Galeride aracın mevcut kazalı hâliyle değerlendirildiğini teyit edin. Araç alım firmasında da son teklif, kayıt kontrolü ve taşıma hazırlığını açıkça isteyin."
      },
      {
        "type": "p",
        "text": "Alıcının türü bütün şartları tek başına belirlemez. Aynı kategorideki iki alıcı farklı teslim noktaları veya inceleme yöntemleri önerebilir. Görüşmeyi unvan üzerinden bitirmeyin. Her birinden aynı sorulara açık cevap alın."
      },
      {
        "type": "table",
        "header": [
          "Konu",
          "Her alıcıya yöneltilecek soru"
        ],
        "rows": [
          [
            "Teklif dayanağı",
            "Araç yerinde mi görüldü, fotoğraftan mı değerlendirildi?"
          ],
          [
            "Araç bütünlüğü",
            "Sökülmüş aksam bedelin içinde mi?"
          ],
          [
            "Evrak",
            "Mevcut kayıt ve satış uygunluğu ele alındı mı?"
          ],
          [
            "Masraflar",
            "Ekspertiz, çekici ve noter giderini kim karşılıyor?"
          ],
          [
            "Ödeme",
            "Hangi resmî işlemle, hangi aşamada tamamlanacak?"
          ],
          [
            "Teslim",
            "Araç mevcut adresten mi alınacak?"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Bir görüşmede aracın servisten alınması, diğerinde sizin farklı noktaya götürmeniz konuşulmuş olabilir. Bu durumda yalnızca bedelleri yan yana koymak yeterli olmaz. Teslim şartını aynı hâle getirin veya farkı açıkça not edin. Son bedeli güncel koşullarla teyit edin."
      },
      {
        "type": "img",
        "src": "/images/blog/bursa-kazali-arac-alim-satim-1.webp",
        "alt": "Bordo station wagon aracın hasar değerlendirmesi",
        "width": 1200,
        "height": 800
      },
      {
        "type": "h2",
        "text": "Teklifler için ortak bilgi dosyanızı nasıl hazırlarsınız?"
      },
      {
        "type": "p",
        "text": "Marka, model, yıl ve bilinen kilometreyi tek bir notta toplayın. Dört köşeden genel fotoğrafla hasarlı alanların ayrıntılarını ekleyin. Elinizdeki raporun tarihini ve mevcut kaydı yazın. Eksik bilgiyi teyit gerektiren konu olarak belirtin."
      },
      {
        "type": "p",
        "text": "Serviste bir aksam sökülmüşse nerede bulunduğunu öğrenin. Araçla birlikte teslim edileceklerin kapsamını aynı nota ekleyin. Fotoğraf çekildikten sonra değişiklik olduysa yeni durumu bütün alıcılara iletin. Farklı araç bütünlükleri üzerinden verilen bedelleri eşdeğer kabul etmeyin."
      },
      {
        "type": "h3",
        "text": "Servisteki araç için örnek bir karşılaştırma"
      },
      {
        "type": "p",
        "text": "Araç Nilüfer’de serviste beklerken kayıt sahibi Osmangazi’de olabilir. Bir alıcı yalnızca eski fotoğrafı görmüş, diğeri güncel servis durumunu öğrenmiş olabilir. İkisine de aynı yeni görüntüyü ve aksam bilgisini gönderin. Ardından inceleme aşamasını ve son bedeli yeniden sorun."
      },
      {
        "type": "p",
        "text": "Burada amaç ön görüşmedeki bir rakamı kesin satış bedeli saymamaktır. Yerinde incelemenin yapılıp yapılmadığı ve hangi koşulların konuşulduğu belli olsun. Son karar öncesinde belge, masraf ve teslim sorularının cevabını aynı listede kontrol edin."
      },
      {
        "type": "h2",
        "text": "Ön değerlendirmeden ödeme ve teslime nasıl ilerlenir?"
      },
      {
        "type": "ol",
        "items": [
          "Teklif için bilgileri paylaşın. Güncel fotoğrafları, temel araç bilgisini, mevcut kaydı ve açık konumu gönderin.",
          "Ücretsiz ekspertizi planlayın. Biz aracı bulunduğu yerde incelemek üzere randevu görüşüyoruz. Anahtar ve giriş bilgisi hazır olsun.",
          "Son bedel ve kapsamda anlaşın. İnceleme sonrası araç hâli, birlikte verilecek aksam ve teslim noktası netleşsin.",
          "Noter hazırlığını tamamlayın. Satışa uygunluk kontrol edilir. Kapsamdaki işlemde bedel devirden önce Güvenli Ödeme Sistemi’ne aktarılır.",
          "Ödeme ve teslimi sonuçlandırın. Devir tamamlanınca bedel satıcıya geçer. Farklı kayıt durumu varsa belgeye uygun yol ayrıca teyit edilir."
        ]
      },
      {
        "type": "p",
        "text": "Noter satışı yapılamayan bir kayıt için normal devir randevusu oluşturmayın. Önce mevcut belgenin gerektirdiği işlemi netleştirin. Ön teklif alınması, bu kontrolün tamamlandığı anlamına gelmez. Sonraki hazırlığı kayıt durumuna göre birlikte ele alalım."
      },
      {
        "type": "h2",
        "text": "Hangi belgeler hazır bulunmalı?"
      },
      {
        "type": "p",
        "text": "Kimlik ve ruhsat veya mevcut tescil belgesini erişilebilir tutun. Varsa hasar raporu ve sigorta dosyasındaki mevcut evrakı belirtin. Çekme veya hurda kaydı bulunuyorsa ayrı söyleyin. Her aracın evrak durumu aynı olmayabilir."
      },
      {
        "type": "p",
        "text": "Resmî işlemi kayıt sahibi dışında biri takip edecekse temsil yetkisi ayrıca kontrol edilmelidir. Aracı gösterecek kişinin anahtarı tutması satış yetkisini göstermez. Gerekli belgeyi işlem yapılacak noterle önceden teyit edin. Belge kaybı varsa tamamlama hazırlığını da görüşün."
      },
      {
        "type": "p",
        "text": "Rehin, haciz veya başka kayıt kısıtı biliniyorsa ilk görüşmede bildirin. Alıcıların teklif verirken aynı kayıt bilgisini aldığından emin olun. İşleme etkisi netleşmeden kesin noter ve teslim saati belirlemeyin. Sigorta dosyası sürüyorsa mülkiyet durumunu da öğrenin."
      },
      {
        "type": "h2",
        "text": "Bursa’da konum ve çekici hazırlığı nasıl netleşir?"
      },
      {
        "type": "p",
        "text": "Nilüfer, Osmangazi veya Yıldırım’daki aracın açık konumunu, mahalle ve ilçe bilgisiyle birlikte gönderin. Servisteyse işletmenin araç girişini öğrenin. Kapalı otoparkta yükseklik sınırı, avluda dar kapı veya sınırlı giriş saati varsa belirtin."
      },
      {
        "type": "p",
        "text": "[Bursa araç alım bölgemizi](/hizmet-bolgeleri/bursa) inceleyip konumla başvuru yapabilirsiniz. Randevu uygunluğunu araç ve erişim bilgileriyle birlikte netleştirelim. Siz başka yerdeyken incelemeyi bir servis görevlisi gösterebilir. Resmî işlem hazırlığını kayıt sahibinin durumuna göre ayrıca planlayalım."
      },
      {
        "type": "p",
        "text": "Ekspertizden sonra araç taşınırsa yeni adresi bütün görüşmelere yansıtın. Teslim noktası değişmiş bir teklifin koşullarını yeniden teyit edin. Anahtar başka kişideyse veya servis saati değiştiyse bildirin. Son karşılaştırma güncel bilgiler üzerinden yapılsın."
      },
      {
        "type": "h2",
        "text": "Bizim teklifimizde hangi masrafları konuşabilirsiniz?"
      },
      {
        "type": "p",
        "text": "Yerinde ekspertiz ücretsizdir. Alımı gerçekleşen araç için gerekli çekici masrafını, noter devriyle tamamlanan satışta noter masrafını biz karşılıyoruz. İşlemleri tamamlanan noter satışlarında aynı gün ödeme sunuyoruz. Bu koşulları son bedelle birlikte değerlendirebilirsiniz."
      },
      {
        "type": "p",
        "text": "Mevcut araç borçları ve kayıt kısıtları ayrı konulardır. Noter masrafını karşılamamız bütün yükümlülükleri üstlendiğimiz anlamına gelmez. Son karar öncesinde bedel, aksam kapsamı, masraflar ve teslim adresini kaydedin. Teyit bekleyen bir konu varsa kimin takip edeceği belli olsun."
      },
      {
        "type": "p",
        "text": "Güncel fotoğrafları, varsa plakayı, marka ve modeli WhatsApp üzerinden gönderin. Telefonla Bursa’daki konumu ve mevcut kaydı da anlatabilirsiniz. Ücretsiz ekspertizle aracınızı inceleyip karşılaştırabileceğiniz son teklifin kapsamını birlikte netleştirelim."
      }
    ],
    "faqs": [
      {
        "q": "En yüksek görünen ön teklif yeterli bir ölçüt mü?",
        "a": "Tek başına yeterli değildir. İnceleme aşaması, teslim koşulları ve masraflar da bilinmelidir. Aynı güncel bilgilerle verilen son teklifleri karşılaştırın."
      },
      {
        "q": "Araç çalışmıyorsa yerinde inceleme yapılır mı?",
        "a": "Mevcut konumda ücretsiz ekspertiz planlayabiliriz. Açık konumu ve erişim bilgisini paylaşın. Ön teklif için çalıştırma denemesi yapmanız gerekmez."
      },
      {
        "q": "Sökülen aksam başka yerdeyse ne söylemeliyim?",
        "a": "Nerede bulunduğunu ve teslimde araçla verilip verilmeyeceğini belirtin. Bütün alıcılara aynı kapsamı aktarın. Son bedeli bu bilgiyle teyit edin."
      },
      {
        "q": "Bir yakınım aracı gösterebilir mi?",
        "a": "İncelemeyi araca erişebilen kişi gösterebilir. Resmî işlemi kimin yapacağı ayrıca netleşmelidir. Temsil gerekiyorsa noterle önceden teyit edin."
      }
    ],
    "sample": false
  },
  {
    "slug": "sel-hasarli-arac-alimi",
    "title": "Sel Hasarlı Araç Alımı Rehberi: Değerleme, Belgeler ve Satış",
    "seoTitle": "Sel Hasarlı Araç Alımı Rehberi: Değerleme, Belgeler ve Satış",
    "excerpt": "Sel hasarlı araç alımı için su teması, mevcut rapor ve kayıt bilgisini paylaşın. Ücretsiz ekspertiz, belge kontrolü, noter ve teslim hazırlığını planlayın.",
    "metaDescription": "Sel hasarlı araç alımı için su teması, mevcut rapor ve kayıt bilgisini paylaşın. Ücretsiz ekspertiz, belge kontrolü, noter ve teslim hazırlığını planlayın.",
    "metaKeywords": "sel hasarlı araç alımı, sel hasarlı araç, su hasarlı araç alımı, hasarlı araç alımı, araç değerleme",
    "category": "Hasarlı Araç",
    "date": "2026-11-23",
    "readingMinutes": 6,
    "image": "/images/blog/sel-hasarli-arac-alimi-kapak.webp",
    "imageAlt": "Sel sonrası incelenen hasarlı crossover araç",
    "body": [
      {
        "type": "p",
        "text": "Sel hasarlı araç alımı için görüşmeye başlarken suyla temasın ardından neler yaşandığını ve aracın mevcut hâlini birlikte anlatın. Biz fotoğrafları, elinizdeki raporları ve kayıt bilgisini değerlendirerek ön görüşme yapıyoruz. Ücretsiz ekspertizde aracı bulunduğu yerde inceliyor, son teklifin kapsamını netleştiriyoruz."
      },
      {
        "type": "p",
        "text": "Araç temizlenmiş, başka bir yere taşınmış veya servis incelemesine alınmış olabilir. İlk olayla bugünkü durum farklıysa bunları ayrı belirtin. Yalnızca dışarıdan çekilmiş bir fotoğraf üzerinden bütün hasarın anlaşıldığını varsaymayın. Bildiğiniz ve henüz teyit edilmemiş bilgileri ayrı kaydedelim."
      },
      {
        "type": "h2",
        "text": "Sel hasarlı araç alımı için hangi araçlar değerlendirilir?"
      },
      {
        "type": "p",
        "text": "Sel veya su baskını sırasında suya maruz kalmış araçlar için mevcut durumlarıyla değerlendirme isteyebilirsiniz. Aracın ne zaman ve nerede bulunduğunu bildiğiniz kadarıyla anlatın. Suyun hangi seviyeye ulaştığı kesin bilinmiyorsa tahmini ölçü vermeniz gerekmez. Mevcut fotoğrafları ve raporu paylaşın."
      },
      {
        "type": "p",
        "text": "Hasarlı, kazalı, pert, hurda, yanık, ağır hasarlı, çekme belgeli ve motor arızalı araçları da durumlarına göre değerlendiriyoruz. [Sel hasarlı araç alımı](/arac-alimi/sel-hasarli-arac-alimi) başvurusunda aracın resmî kayıt bilgisini ayrıca belirtin. Su teması tek başına hangi tescil statüsünde olduğunu açıklamaz."
      },
      {
        "type": "h3",
        "text": "Pert, ağır hasar, çekme ve hurda ifadeleri"
      },
      {
        "type": "p",
        "text": "Pert, gündelik dilde ciddi hasarlı araçlar için kullanılan bir ifade olabilir. Resmî dosyada hangi tespitin yapıldığını ayrıca kontrol edin. Aracın görüntüsünden hareketle işlem türü belirlenmez."
      },
      {
        "type": "p",
        "text": "Ağır hasar, sigorta değerlendirmesindeki bir tespittir. Çekme, aracın trafikten çekilmesine ilişkin kayıt bilgisidir. Hurda kaydı ise ayrı bir statüyü anlatır. Satış ve teslim hazırlığında bunları aynı anlamda kullanmayın."
      },
      {
        "type": "h2",
        "text": "Değerleme için hangi bilgileri paylaşmalısınız?"
      },
      {
        "type": "p",
        "text": "Marka, model, yıl ve bilinen kilometreyle başlayın. Ardından suyla temasın ne zaman gerçekleştiğini ve aracın olaydan sonra nereye götürüldüğünü anlatın. Bilgi başka bir kişiden geldiyse bunu belirtin. Kesin olmayan kısmı kesinleşmiş gibi aktarmayın."
      },
      {
        "type": "p",
        "text": "Olay anına ait fotoğraf veya video varsa elinizde bulunduğunu söyleyin. Bugünkü dış görünüm ve güvenle görüntülenebilen kabin fotoğraflarını ayrıca paylaşın. Eski görüntülerle güncel görüntülerin tarihini karıştırmayın. Ön değerlendirmeyi bu ayrımı bilerek yapalım."
      },
      {
        "type": "p",
        "text": "Aracın olaydan sonra çalıştırılıp çalıştırılmadığını biliyorsanız söyleyin. Bilmiyorsanız yeni bir deneme yapmanız gerekmez. Servisin yaptığı mevcut incelemeyi ve varsa tespitini aktarın. Bizim teklif görüşmemiz, kapsamlı bir teknik raporun yerine geçmez."
      },
      {
        "type": "p",
        "text": "Temizlik, söküm veya başka bir müdahale yapılmışsa hangi tarihte olduğunu belirtin. Sökülen aksamın araçla birlikte verilip verilmeyeceğini öğrenin. Son teklifin hangi bütünlüğe dayandığı açık olsun. Teslim kapsamını yalnızca eski fotoğrafa dayanarak varsaymayalım."
      },
      {
        "type": "h3",
        "text": "Olayın sırasını kısa bir notla anlatın"
      },
      {
        "type": "p",
        "text": "İlk satıra su temasının bilinen tarihini, ikinciye aracın taşındığı yeri yazabilirsiniz. Ardından mevcut servis incelemesini ve bugünkü konumu ekleyin. Tarihten emin değilseniz yaklaşık olduğunu belirtin. Bu not, aynı bilgiyi farklı görüşmelerde tutarlı aktarmanıza yardımcı olur."
      },
      {
        "type": "p",
        "text": "Örneğin ilk gün açık otoparkta olan araç sonra servise götürülmüş olabilir. İlk fotoğrafı çeken kişiyle bugünkü durumu bilen kişi farklıysa bunu söyleyin. Ekspertizde hangi bilginin teyit edileceğini birlikte belirleyelim. Sonradan gelen raporu da aynı görüşmeye ekleyin."
      },
      {
        "type": "img",
        "src": "/images/blog/sel-hasarli-arac-alimi-1.webp",
        "alt": "Çamur izi olan grafit crossover aracın incelenmesi",
        "width": 1200,
        "height": 800
      },
      {
        "type": "h2",
        "text": "Tekliften resmî işlem ve teslime nasıl ilerlenir?"
      },
      {
        "type": "ol",
        "items": [
          "Ön değerlendirme isteyin. Fotoğrafları, temel araç bilgisini ve olayın bilinen sırasını gönderin. Mevcut rapor ve kayıt durumunu belirtin.",
          "Ücretsiz ekspertizi planlayın. Açık konumu, anahtarın kimde olduğunu ve aracı gösterecek kişiyi bildirin. İnceleme için uygun saati görüşelim.",
          "Son bedelde ve kapsamda anlaşın. Yerinde görülen duruma göre teklif netleşir. Araçla verilecek aksam ve teslim noktası belli olsun.",
          "Noter hazırlığını tamamlayın. Devre uygunluk ve evrak kontrol edilir. Kapsamdaki satışlarda bedel devirden önce Güvenli Ödeme Sistemi’ne aktarılır.",
          "Ödeme ve teslimi sonuçlandırın. Noter devri tamamlandığında bedel satıcıya geçer. Farklı kayıt söz konusuysa ilgili işlem ve teslim koşulları ayrıca teyit edilir."
        ]
      },
      {
        "type": "p",
        "text": "Sigorta dosyası sürüyorsa hangi işlemlerin tamamlandığını ve mülkiyet durumunu önce öğrenin. Satın alma teklifimiz, sigorta tazminatı hakkında verilmiş bir karar değildir. Kesin noter ve teslim randevusu mevcut dosyayla birlikte planlanmalıdır."
      },
      {
        "type": "h2",
        "text": "Hangi belgeleri hazırlamalısınız?"
      },
      {
        "type": "p",
        "text": "Kimlik ve ruhsat veya mevcut tescil belgesini erişilebilir tutun. Varsa olay tutanağı, hasar raporu ve sigorta dosyasındaki mevcut evrakı hazırlayın. Her araçta aynı evrak bulunmayabilir. Elinizde ne olduğunu ilk görüşmede belirtin."
      },
      {
        "type": "p",
        "text": "Belgeye erişemiyorsanız kimde bulunduğunu ve ne zaman ulaşabileceğinizi söyleyin. Eksik evrakın tamamlanma adımını ilgili noterle önceden teyit edin. Kayıt sahibi dışında biri işlem yapacaksa temsil yetkisi ayrıca kontrol edilmelidir. Aracı gösterebilen kişiyle resmî satış yetkisine sahip kişi farklı olabilir."
      },
      {
        "type": "p",
        "text": "Rehin, haciz veya başka bir kayıt kısıtını biliyorsanız paylaşın. Ön teklif alınması bunların çözüldüğünü göstermez. İşleme etkisi açıklığa kavuştuktan sonra kesin randevu oluşturun. Resmî hurda kaydı varsa normal araç devri yapılacağını varsaymayın."
      },
      {
        "type": "h2",
        "text": "Bireysel alıcı, galeri ve firma nasıl karşılaştırılır?"
      },
      {
        "type": "p",
        "text": "Bireysel alıcıyla görüşürken aracı kimin inceleyeceğini ve taşıma hazırlığını sorun. Galeride aracın su teması bilgisiyle mevcut hâli üzerinden değerlendirildiğini teyit edin. Araç alım firmasında da son bedel, belge kontrolü ve teslim koşullarını açıkça isteyin."
      },
      {
        "type": "p",
        "text": "Alıcının türü, bütün şartları tek başına belirlemez. Aynı türdeki iki alıcı farklı inceleme ve teslim koşulları sunabilir. Her birine aynı güncel bilgiyi verin. Bilinen su temasını ve sonradan yapılan işlemleri bütün görüşmelerde tutarlı aktarın."
      },
      {
        "type": "table",
        "header": [
          "Konu",
          "Karşılaştırmada sorulacak soru"
        ],
        "rows": [
          [
            "Bilgi",
            "Olay sırası ve mevcut rapor paylaşıldı mı?"
          ],
          [
            "İnceleme",
            "Bedel fotoğrafa mı, yerinde incelemeye mi dayanıyor?"
          ],
          [
            "Kapsam",
            "Hangi araç hâli ve aksam teslim edilecek?"
          ],
          [
            "Masraf",
            "Ekspertiz, çekici ve noter gideri kime ait?"
          ],
          [
            "Ödeme",
            "İşleme uygun ödeme hangi aşamada tamamlanacak?"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Yalnızca tek bir bedeli karşılaştırmak yerine bu cevapları aynı notta tutun. Henüz yerinde görülmemiş araç için ön değerlendirmeyle son teklifi ayrı yazın. Araçta yeni bir değişiklik olduysa bütün görüşmeleri güncelleyin. Son kararınızı aynı koşullar üzerinden değerlendirin."
      },
      {
        "type": "h2",
        "text": "Konum ve teslim hazırlığı nasıl yapılır?"
      },
      {
        "type": "p",
        "text": "Aracın il, ilçe ve açık konumunu paylaşın. Servis veya otoparkta bekliyorsa giriş tarifini ve çalışma saatini öğrenin. [Araç alım bölgelerimizi](/hizmet-bolgeleri) inceleyip bulunduğu yer için başvuru yapabilirsiniz. Hizmet uygunluğunu araç ve konum değerlendirmesiyle netleştirelim."
      },
      {
        "type": "p",
        "text": "Araç sahibinin bulunduğu şehirle aracın konumu farklı olabilir. Anahtarı tutan kişiyi ve incelemeyi gösterebileceği saati belirtin. Kapalı otoparkta yükseklik sınırı veya avluda dar giriş varsa ekleyin. Araç taşındığında yeni konumu bize iletin."
      },
      {
        "type": "h3",
        "text": "Biz hangi masrafları karşılıyoruz?"
      },
      {
        "type": "p",
        "text": "Yerinde ekspertiz ücretsizdir. Alımı gerçekleşen araçta gerekli çekici masrafını, noter devriyle tamamlanan satışta noter masrafını biz karşılıyoruz. İşlemleri tamamlanan noter satışlarında aynı gün ödeme sunuyoruz. Bu kapsamı son bedelle birlikte konuşabilirsiniz."
      },
      {
        "type": "p",
        "text": "Teslim günü anahtarın, mevcut belgelerin ve araçla verilecek aksamın yerini yeniden kontrol edin. Sigorta dosyasında yeni gelişme varsa paylaşın. Randevu ve ödeme hazırlığını güncel duruma göre teyit edelim. Böylece görüşmede konuşulan kapsam teslimde de açık olur."
      },
      {
        "type": "p",
        "text": "Güncel fotoğrafları, varsa plakayı, marka ve modeli WhatsApp üzerinden gönderin. Telefonla su temasına ilişkin bildiklerinizi, mevcut raporu ve aracın konumunu da paylaşabilirsiniz. Ücretsiz ekspertizle son teklifi ve teslim kapsamını birlikte netleştirelim."
      }
    ],
    "faqs": [
      {
        "q": "Suyun ulaştığı seviyeyi bilmiyorsam teklif alabilir miyim?",
        "a": "Bilinmediğini belirterek ön görüşmeye başlayabilirsiniz. Elinizdeki görüntüleri ve mevcut raporu paylaşın. Fotoğraftan kesin ölçü çıkarmaya çalışmanız gerekmez."
      },
      {
        "q": "Araç temizlendiyse bunu söylemeli miyim?",
        "a": "Evet, olay sonrası yapılan işlemleri belirtin. Temizlik tarihi ve varsa önceki görüntüler değerlendirmede ayrı kaydedilir. Son teklifi bugünkü araç hâli üzerinden konuşalım."
      },
      {
        "q": "Sigorta işlemi devam ederken satış tamamlanır mı?",
        "a": "Dosyanın ve mülkiyetin durumuna göre işlem uygunluğu önce netleştirilmelidir. Fotoğraflarla ön görüşme başlayabilir. Kesin randevuyu ilgili hazırlık tamamlandığında planlayalım."
      },
      {
        "q": "Araç çalışmıyorsa yerinde inceleme yapılabilir mi?",
        "a": "Mevcut konumda ücretsiz ekspertiz planlayabiliriz. Konumu ve erişim koşullarını paylaşın. Teklif almak için yeni bir çalıştırma denemesi yapmanız gerekmez."
      }
    ],
    "sample": false
  },
  {
    "slug": "van-hurda-arac-alimi",
    "title": "Van Hurda Araç Alımı: Seçenekler, Süreç ve Doğru Alıcı",
    "seoTitle": "Van Hurda Araç Alımı: Seçenekler, Süreç ve Doğru Alıcı",
    "excerpt": "Van hurda araç alımı için kayıt durumunu, teklif ve teslim seçeneklerini inceleyin. Ücretsiz ekspertiz, belge kontrolü ve ödeme hazırlığını birlikte planlayın.",
    "metaDescription": "Van hurda araç alımı için kayıt durumunu, teklif ve teslim seçeneklerini inceleyin. Ücretsiz ekspertiz, belge kontrolü ve ödeme hazırlığını birlikte planlayın.",
    "metaKeywords": "van hurda araç alımı, hurda araç alımı, van hurda araç alan, çekme belgeli araç alımı, hasarlı araç alımı",
    "category": "Hurda ve Çekme Belgeli",
    "date": "2026-11-22",
    "readingMinutes": 6,
    "image": "/images/blog/van-hurda-arac-alimi-kapak.webp",
    "imageAlt": "Hasar değerlendirmesinde inci beyazı hatchback araç",
    "body": [
      {
        "type": "p",
        "text": "Van hurda araç alımı için teklif istemeden önce aracınıza günlük dilde mi hurda dediğinizi, yoksa resmî hurda kaydının mı bulunduğunu netleştirin. Aracın yaşlı veya çalışmıyor olması bu kaydı tek başına göstermez. Biz fotoğraf, mevcut belge ve konum bilgisini birlikte değerlendirerek görüşmeye başlıyoruz."
      },
      {
        "type": "p",
        "text": "Aracınız bir avluda bekliyor, siz de nasıl teslim edeceğinizi düşünüyor olabilirsiniz. Önce elinizdeki bilgiyi paylaşın. Ücretsiz ekspertizle aracı yerinde inceleyip son bedeli ve belgeye uygun işlem yolunu konuşalım. Alıcı seçeneklerini karşılaştırırken hangi soruları soracağınızı aşağıda bulabilirsiniz."
      },
      {
        "type": "h2",
        "text": "Van hurda araç alımı hangi araçlar için görüşülebilir?"
      },
      {
        "type": "p",
        "text": "Uzun süredir kullanılmayan, ciddi hasarlı veya ekonomik ömrünü doldurduğu düşünülen araçlar için değerlendirme isteyebilirsiniz. Bu ifadeler fiziki durumu anlatır. Mevcut tescil ve varsa diğer kayıtlar ayrıca kontrol edilir. Resmî işlem yolu yalnızca görüntüye bakılarak belirlenmez."
      },
      {
        "type": "p",
        "text": "Hasarlı, kazalı, pert, yanık, ağır hasarlı, çekme belgeli ve motor arızalı araçları da durumlarına göre değerlendiriyoruz. [Hurda araç alımı](/arac-alimi/hurda-arac-alimi) için başvururken hangi belgenin elinizde olduğunu bildirin. Belgenin adını bilmiyorsanız tahminde bulunmadan üzerinde yazan ifadeyi aktarın."
      },
      {
        "type": "h3",
        "text": "Pert, ağır hasar, çekme ve hurda nasıl ayrılır?"
      },
      {
        "type": "p",
        "text": "Pert, günlük dilde ciddi hasarlı araçlar için de kullanılan bir sözdür. Resmî dosyada hangi tespitin yapıldığını tek başına açıklamaz. Mevcut rapor ve tescil bilgisi birlikte kontrol edilmelidir."
      },
      {
        "type": "p",
        "text": "Ağır hasar, sigorta değerlendirmesindeki bir tespittir. Çekme, aracın trafikten çekilmesine ilişkin kayıt durumunu anlatır. İki ifade aynı soruya cevap vermez. Birinde hasar değerlendirmesi, diğerinde aracın kayıt durumu söz konusudur."
      },
      {
        "type": "p",
        "text": "Hurda kaydı ise ayrı bir statüdür. Trafikten çekilmiş araçla resmî hurda kayıtlı araç için aynı işlemin yapılacağını varsaymayın. Alıcıya belgenin türünü açıkça söyleyin. Teklif ve teslim planını bu bilgiyle netleştirin."
      },
      {
        "type": "h2",
        "text": "Bireysel alıcı, galeri ve araç alım firması nasıl karşılaştırılır?"
      },
      {
        "type": "p",
        "text": "Bireysel alıcıyla görüşürken aracı kimin inceleyeceğini ve taşıma hazırlığını sorun. Galeride aracın mevcut hâliyle değerlendirildiğini teyit edin. Araç alım firmasında da son teklif, kayıt kontrolü ve teslim koşullarını açıkça isteyin."
      },
      {
        "type": "p",
        "text": "Alıcının türü tek başına görüşmenin bütün şartlarını belirlemez. Aynı kategorideki iki kişi veya işletme farklı teslim noktaları önerebilir. Her alıcıya aynı güncel fotoğrafları, belge bilgisini ve konumu gönderin. Karşılaştırmayı aynı araç durumu üzerinden yapın."
      },
      {
        "type": "table",
        "header": [
          "Karşılaştırılacak konu",
          "Alıcıya sorulacak soru"
        ],
        "rows": [
          [
            "Değerlendirme",
            "Araç yerinde mi görülecek, fotoğraftan mı incelenecek?"
          ],
          [
            "Kayıt",
            "Mevcut belgeye uygun işlem yolu netleşti mi?"
          ],
          [
            "Son teklif",
            "Hangi aksam ve teslim koşulları bedelin içinde?"
          ],
          [
            "Masraflar",
            "Ekspertiz, çekici ve noter giderini kim karşılayacak?"
          ],
          [
            "Teslim",
            "Araç kime, nerede ve hangi evrakla verilecek?"
          ],
          [
            "Ödeme",
            "İlgili işlemde hangi aşamada tamamlanacak?"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Hurdaya ayırma işlemi gerektiğinde yetkili teslim noktasını ve düzenlenecek belgeyi ayrıca teyit edin. Bir firmanın araç için teklif vermesi, kendisinin yetkili ÖTA tesisi olduğunu göstermez. Teslimin hangi kayıtla yapılacağını ve gerekli belgeyi kimin düzenleyeceğini açıkça sorun."
      },
      {
        "type": "img",
        "src": "/images/blog/van-hurda-arac-alimi-1.webp",
        "alt": "Ezik beyaz hatchback aracın incelenmesi",
        "width": 1200,
        "height": 800
      },
      {
        "type": "h2",
        "text": "Ön tekliften resmî işlem ve teslime hangi adımlar izlenir?"
      },
      {
        "type": "ol",
        "items": [
          "Fotoğraflarla ön değerlendirme isteyin. Marka, model, yıl, bilinen kilometre ve konumu gönderin. Varsa plaka ve kayıt durumunu belirtin.",
          "Ücretsiz ekspertizi planlayın. Aracı gösterecek kişi, anahtar ve giriş saati belli olsun. Erişilemeyen bölümleri önceden söyleyin.",
          "Son bedelde ve kapsamda anlaşın. Araç bütünlüğü, teslimde verilecek aksam ve taşıma noktası netleşsin. Bilinmeyen bir konu varsa not edin.",
          "Belgeye uygun resmî işlemi hazırlayın. Devre uygun araçta noter satışı planlanır. Kapsamdaki satışta bedel devir öncesi Güvenli Ödeme Sistemi’ne aktarılır.",
          "Ödeme ve teslimi sonuçlandırın. Noter devriyle bedel satıcıya geçer. Hurda kaydı veya hurdaya ayırma söz konusuysa ilgili teslim, belge ve ödeme şartları ayrıca teyit edilir."
        ]
      },
      {
        "type": "p",
        "text": "M1 ve N1 sınıfı araçların hurdaya ayrılmasında yetkili ÖTA teslim yeri veya geçici depolama alanı ve kayıt kapatma belgesi süreci bulunur. Ek-3 Araç Kayıttan Düşme ve Bertaraf Formu bu süreçte kullanılır. Aracın normal devriyle kayıt kapatmayı aynı işlem gibi planlamayın."
      },
      {
        "type": "h2",
        "text": "Teklif hangi bilgilere göre değerlendirilir?"
      },
      {
        "type": "p",
        "text": "Marka, model ve yılın ardından aracın mevcut bütünlüğünü ele alırız. Kabin, gövde ve motor hakkında bilinen bilgiler birlikte değerlendirilir. Araç yaşı üzerinden bütün araçlara uygulanacak tek bir bedel söylemeyiz. Son teklif yerinde görülen durumla netleşir."
      },
      {
        "type": "p",
        "text": "Tekerleklerin dönmesi, motorun çalışması ve aracın kendi gücüyle yürümesi farklı bilgilerdir. Uzun süredir denenmediyse bunu söyleyin. Teklif almak için çalıştırma veya hareket ettirme denemesi yapmanız gerekmez. Bilinen durumu paylaşmanız yeterlidir."
      },
      {
        "type": "p",
        "text": "Sökülen aksam varsa araçla birlikte teslim edilip edilmeyeceğini öğrenin. Eski fotoğrafta takılı olan bir bölüm bugün başka yerde olabilir. Her alıcıya aynı güncel bilgiyi iletin. Son bedeli konuşurken teslim kapsamını tek tek teyit edin."
      },
      {
        "type": "h3",
        "text": "Fotoğrafların güncelliği neden önemlidir?"
      },
      {
        "type": "p",
        "text": "Araç ilk fotoğraftan sonra başka avluya taşınmış veya bir inceleme için bazı bölümleri sökülmüş olabilir. Görüntünün ne zamana ait olduğunu söyleyin. Yeni kare alınamıyorsa değişen kısmı anlatın. Yerinde inceleme için hangi bilginin teyit edilmesi gerektiğini bilelim."
      },
      {
        "type": "h2",
        "text": "Hangi belgeleri hazırlamalısınız?"
      },
      {
        "type": "p",
        "text": "Kimlik ve ruhsat veya mevcut tescil belgesini erişilebilir tutun. Varsa çekme veya hurda kaydına ilişkin evrakla mevcut hasar raporunu hazırlayın. Her araçta bütün belgeler bulunmayabilir. İlk görüşmede elinizde ne olduğunu açıkça belirtin."
      },
      {
        "type": "p",
        "text": "Kayıt sahibi dışında bir kişi işlemi takip edecekse temsil yetkisi ayrıca kontrol edilmelidir. Aracı gösterecek kişinin anahtarı tutması, resmî işlem yapabileceği anlamına gelmez. Gerekli yetki belgesini işlem yapılacak noterle önceden teyit edin."
      },
      {
        "type": "p",
        "text": "Bilinen bir rehin, haciz veya başka kayıt kısıtı varsa bildirin. Ön teklif almak bu konunun tamamlandığını göstermez. Resmî işleme etkisi netleştikten sonra kesin randevu oluşturun. Belge hazırlığını teslim gününe bırakmayın."
      },
      {
        "type": "h2",
        "text": "Van’da aracın bulunduğu yer nasıl paylaşılmalı?"
      },
      {
        "type": "p",
        "text": "İpekyolu, Tuşba veya Edremit’teki aracınız için ilçe, mahalle ve açık konumu birlikte gönderin. İş yerinde bekliyorsa hangi kapıdan girildiğini öğrenin. Avlu giriş saati veya yükseklik sınırı varsa belirtin. Yalnızca işletme adı üzerinden taşıma planlamayalım."
      },
      {
        "type": "p",
        "text": "Örneğin siz İpekyolu’ndayken araç Tuşba’da başka bir kişinin avlusunda olabilir. İncelemeyi o kişinin uygun saatine göre planlayabiliriz. Edremit’teki bir otoparktan teslim yapılacaksa giriş tarifini ve anahtar bilgisini ayrıca öğrenin. Bunlar örnek planlardır; randevu konum değerlendirmesiyle netleşir."
      },
      {
        "type": "p",
        "text": "[Araç alım bölgelerimizi](/hizmet-bolgeleri) inceleyip güncel konumla başvuru yapabilirsiniz. Araç adresi değişirse yeni yeri paylaşın. Anahtar başka kişiye bırakıldıysa veya giriş saati değiştiyse aynı görüşmeye ekleyin. Son teslim planını mevcut koşullara göre teyit edelim."
      },
      {
        "type": "h2",
        "text": "Biz hangi koşulları baştan konuşuyoruz?"
      },
      {
        "type": "p",
        "text": "Ücretsiz ekspertizle aracı yerinde değerlendiriyoruz. Alımı gerçekleşen araçta gerekli çekici masrafını, noter devri yapılan satışta noter masrafını biz karşılıyoruz. Tamamlanan noter satışlarında aynı gün ödeme sunuyoruz. Resmî hurda işleminde teslim ve ödeme koşulları ayrıca netleştirilir."
      },
      {
        "type": "p",
        "text": "Son bedeli, teslim edilecek aksamı ve güncel adresi aynı notta tutabilirsiniz. Başka bir teklif aldıysanız hangi aşamada verildiğini belirtin. Fotoğraftan ön değerlendirmeyle yerinde verilen son bedelin dayanağı farklıdır. Kararınızı bütün koşulları birlikte değerlendirerek verin."
      },
      {
        "type": "p",
        "text": "Aracın güncel fotoğraflarını, varsa plakasını, marka ve modelini WhatsApp üzerinden gönderin. Telefonla Van’daki konumu ve belge durumunu da paylaşabilirsiniz. Ücretsiz ekspertiz ve belgeye uygun teslim planını birlikte görüşelim."
      }
    ],
    "faqs": [
      {
        "q": "Eski aracımın hurda kayıtlı olduğunu nasıl anlayabilirim?",
        "a": "Mevcut tescil belgesini ve kayıt bilgisini kontrol edin. Aracın görüntüsü veya yaşı tek başına yeterli değildir. Belgeden emin değilseniz işlem öncesi teyit edin."
      },
      {
        "q": "Araç yürümüyor, yerinde teklif alabilir miyim?",
        "a": "Mevcut konumda ücretsiz ekspertiz planlayabiliriz. Erişim ve anahtar durumunu paylaşın. Alımda gerekli taşıma hazırlığını ayrıca görüşelim."
      },
      {
        "q": "Çekme belgesiyle hurda belgesi aynı mı?",
        "a": "Hayır, farklı kayıt durumlarını anlatırlar. İlgili işlem ve teslim yolu belgeye göre netleştirilmelidir. Normal noter devri yapılacağını otomatik olarak varsaymayın."
      },
      {
        "q": "Birden fazla alıcıdan teklif istemeli miyim?",
        "a": "Aynı bilgilerle teklifleri karşılaştırabilirsiniz. Bedelin yanında masraf, kayıt ve teslim koşullarını da sorun. Yerinde inceleme sonrası son bedeli ayrı not edin."
      }
    ],
    "sample": false
  },
  {
    "slug": "pert-arac-alan-firmalar",
    "title": "Pert Araç Alan Firmalar: Alıcıları Karşılaştırma Rehberi",
    "seoTitle": "Pert Araç Alan Firmalar: Alıcıları Karşılaştırma Rehberi",
    "excerpt": "Pert araç alan firmalar arasında teklifleri karşılaştırın. Kayıt durumu, ücretsiz ekspertiz, noter, ödeme ve çekici koşullarını aynı liste üzerinden inceleyin.",
    "metaDescription": "Pert araç alan firmalar arasında teklifleri karşılaştırın. Kayıt durumu, ücretsiz ekspertiz, noter, ödeme ve çekici koşullarını aynı liste üzerinden inceleyin.",
    "metaKeywords": "pert araç alan firmalar, pert araç alan, pert araç alımı, ağır hasarlı araç alımı, çekme belgeli araç alımı",
    "category": "Pert ve Ağır Hasar",
    "date": "2026-11-21",
    "readingMinutes": 5,
    "image": "/images/blog/pert-arac-alan-firmalar-kapak.webp",
    "imageAlt": "Pert araç alan firmalar için hasarlı crossover değerlendirmesi",
    "body": [
      {
        "type": "p",
        "text": "Pert araç alan firmalar arasında seçim yaparken yalnızca söylenen araç bedeline bakmayın. Teklifin hangi incelemeye dayandığını, mevcut kaydın nasıl ele alındığını ve teslim masraflarını kimin karşılayacağını da sorun. Biz araç değerlendirmesini bu bilgileri birlikte konuşarak yapıyoruz."
      },
      {
        "type": "p",
        "text": "Aracınızı bir bireysel alıcı, galeri veya araç alım firması değerlendirmek isteyebilir. Görüşmeleri karşılaştırabilmek için her alıcıya aynı güncel fotoğrafları ve aynı belge bilgisini gönderin. Bu rehber, soracağınız soruları ve satış öncesi hazırlayacağınız bilgileri bir araya getiriyor."
      },
      {
        "type": "h2",
        "text": "Pert araç alan firmalar hangi kayıt bilgilerini sorar?"
      },
      {
        "type": "p",
        "text": "Gündelik dilde pert denilen aracın resmî durumu ayrıca kontrol edilmelidir. Elinizdeki sigorta raporu, tescil belgesi ve varsa trafikten çekme veya hurda kaydı farklı bilgiler taşır. Aracın görüntüsü üzerinden bunların aynı anlama geldiğini varsaymayın."
      },
      {
        "type": "p",
        "text": "Hasarlı, kazalı, hurda, yanık, ağır hasarlı, çekme belgeli ve motor arızalı araçları da kayıt ve fiziki durumlarına göre değerlendiriyoruz. [Pert araç alımı](/arac-alimi/pert-arac-alimi) için başvururken elinizde hangi belgenin bulunduğunu belirtin. Belgeye erişemiyorsanız bildiğiniz ifadeyi aktarın ve teyit gerektiğini söyleyin."
      },
      {
        "type": "h3",
        "text": "Pert, ağır hasar, çekme ve hurda neyi anlatır?"
      },
      {
        "type": "p",
        "text": "Pert, günlük kullanımda ciddi hasarlı araç için söylenebilen bir ifadedir. Tek başına noter işleminin türünü veya tescil durumunu açıklamaz. Resmî dosyada hangi tespitin yapıldığını kontrol etmek gerekir."
      },
      {
        "type": "p",
        "text": "Ağır hasar, sigorta değerlendirmesinde belirli esaslarla yapılan bir tespittir. Fotoğraftaki büyük bir darbe üzerinden kendiliğinden resmî ağır hasar kararı verilemez. Araç için düzenlenen belge ve mevcut kayıt birlikte incelenmelidir."
      },
      {
        "type": "p",
        "text": "Çekme, aracın trafikten çekilmesine ilişkin kayıt durumunu anlatır. Hurda kaydı ise ayrı bir statüdür ve aynı işlem yolunun uygulanacağı varsayılamaz. Kayıt türünü netleştirerek teklif ve teslim planını ona göre oluşturun."
      },
      {
        "type": "h2",
        "text": "Bireysel alıcı, galeri ve firma nasıl karşılaştırılır?"
      },
      {
        "type": "p",
        "text": "Bireysel alıcıyla görüşürken yerinde incelemenin kim tarafından yapılacağını ve teslim hazırlığını sorun. Galeriyle konuşurken hasarlı aracın mevcut hâliyle değerlendirildiğini teyit edin. Araç alım firmasında da son teklif, belge kontrolü ve taşıma koşullarını açıkça isteyin."
      },
      {
        "type": "p",
        "text": "Alıcının türü, görüşmenin bütün ayrıntılarını tek başına belirlemez. Aynı kategorideki iki alıcı farklı teslim şartları sunabilir. Bu nedenle karşılaştırmayı unvan üzerinden bitirmeyin. Her birinden aynı sorulara açık cevap alın."
      },
      {
        "type": "table",
        "header": [
          "Karşılaştırılacak konu",
          "Her alıcıya sorulacak soru"
        ],
        "rows": [
          [
            "Teklif dayanağı",
            "Araç yerinde görüldü mü, fotoğraftan mı değerlendirildi?"
          ],
          [
            "Araç bütünlüğü",
            "Sökülmüş aksam teklifin içinde mi?"
          ],
          [
            "Belge durumu",
            "Mevcut kayıt ve satış uygunluğu kontrol edildi mi?"
          ],
          [
            "Masraflar",
            "Ekspertiz, çekici ve noter masrafını kim karşılıyor?"
          ],
          [
            "Ödeme",
            "Hangi işlemde ve hangi aşamada tamamlanacak?"
          ],
          [
            "Teslim",
            "Araç hangi noktadan, ne zaman alınacak?"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Bir teklifin bedeli yüksek görünse de taşıma koşulu belirsiz olabilir. Başka bir teklif, yalnızca eski fotoğraflara dayanıyor olabilir. Son karar öncesinde aynı araç durumu ve aynı teslim noktası üzerinden cevap aldığınızdan emin olun."
      },
      {
        "type": "img",
        "src": "/images/blog/pert-arac-alan-firmalar-1.webp",
        "alt": "Hasarlı crossover aracın uzman incelemesi",
        "width": 1200,
        "height": 800
      },
      {
        "type": "h2",
        "text": "Ön değerlendirmeden teslim gününe hangi adımlar izlenir?"
      },
      {
        "type": "ol",
        "items": [
          "Teklif için güncel bilgileri paylaşın. Marka, model, yıl, bilinen kilometre, fotoğraflar ve mevcut kaydı bildirin. Plaka varsa ekleyin.",
          "Ücretsiz ekspertizi planlayın. Aracı gösterecek kişiyi, anahtarı ve giriş saatini belirleyin. Biz incelemeyi mevcut konumda planlıyoruz.",
          "Son bedelde ve kapsamda anlaşın. Yerinde görülen duruma göre teklif netleşir. Araçla verilecek aksamı ve taşıma noktasını konuşun.",
          "Belgeye uygun resmî işlemi hazırlayın. Devre uygun araçta noter hazırlığı yapılır. Kapsamdaki satışta bedel önceden Güvenli Ödeme Sistemi’ne aktarılır.",
          "Ödeme ve teslimi tamamlayın. Noter devriyle bedel satıcıya geçer. Resmî hurda kaydı gibi farklı bir durum varsa ilgili işlem ve ödeme koşulları ayrıca teyit edilir."
        ]
      },
      {
        "type": "p",
        "text": "Noter satışı yapılamayan bir kayıt için bütün adımlar aynıymış gibi randevu vermeyin. Mevcut belgeye uygun yolu ve teslimin kime yapılacağını önceden netleştirin. Ön teklif, bu kontrolün tamamlandığı anlamına gelmez."
      },
      {
        "type": "h2",
        "text": "Araç bedelini hangi bilgiler etkiler?"
      },
      {
        "type": "p",
        "text": "Aracın kimliği için marka, model ve yıl bilgisiyle başlarız. Ardından bilinen kilometreyi ve hasarın mevcut yayılımını ele alırız. Dış gövde, kabin ve motor hakkında elinizdeki bilgileri ayrı aktarın. Emin olmadığınız noktaları tahmin ederek kesinleştirmeyin."
      },
      {
        "type": "p",
        "text": "Motorun çalışıp çalışmadığını bilmiyorsanız bunu söyleyin. Aracın kendi gücüyle yürümesiyle tekerleklerinin dönmesi de farklı konulardır. Bu bilgiler inceleme ve taşıma planına yardımcı olur. Teklif almak amacıyla çalıştırma denemesi yapmanız gerekmez."
      },
      {
        "type": "p",
        "text": "Serviste sökülen aksamın araçla birlikte teslim edilip edilmeyeceğini öğrenin. Eski görüntüde bulunan bir bölüm bugün başka yerde olabilir. Her alıcıya aynı güncel bilgiyi gönderin. Karşılaştırma tablonuza sonradan öğrendiğiniz değişiklikleri de ekleyin."
      },
      {
        "type": "h3",
        "text": "Fotoğraftan teklif ile yerinde teklif nasıl karşılaştırılır?"
      },
      {
        "type": "p",
        "text": "Henüz aracı görmeyen bir alıcının ön değerlendirmesiyle yerinde inceleme sonrası verilen bedelin dayanağı farklıdır. Görüşme kaydınıza hangi teklifin hangi aşamada verildiğini yazın. Aracın son görüntülerinin bütün alıcılarda bulunduğunu teyit edin. Son bedeli güncel durum üzerinden konuşun."
      },
      {
        "type": "h2",
        "text": "Hangi belgeleri hazır tutmalısınız?"
      },
      {
        "type": "p",
        "text": "Kimlik, ruhsat veya mevcut tescil belgesiyle başlayın. Varsa sigorta eksper raporu, hasar dosyası belgesi ve kayıt durumuna ilişkin evrakı ekleyin. Her belgenin hangi işlemi anlattığını bilmiyorsanız bunu açıkça belirtin. Gerekli işlem hazırlığını mevcut dosyaya göre netleştirin."
      },
      {
        "type": "p",
        "text": "Sigorta süreci devam ediyorsa mülkiyetin ve ilgili işlemlerin durumunu öğrenin. Bizim satın alma teklifimiz, sigorta tazminatı hakkında bir karar değildir. Alım görüşmesinden ayrı yürüyen bir dosya varsa bunu ilk görüşmede söyleyin."
      },
      {
        "type": "p",
        "text": "Kayıt sahibi dışında bir kişi işlemi takip edecekse temsil yetkisi kontrol edilmelidir. Anahtarı tutan kişi, resmî satış yetkisine sahip olmayabilir. Kimlerin hangi aşamada bulunacağını ve gerekli evrakı işlem yapılacak noterle önceden teyit edin."
      },
      {
        "type": "h2",
        "text": "Araç konumu ve teslim koşulları neden önemlidir?"
      },
      {
        "type": "p",
        "text": "Teklif araştırırken araç sahibiyle aracın aynı şehirde bulunması gerekmez. Aracın beklediği il, ilçe ve açık konumu paylaşın. [Araç alım bölgelerimizi](/hizmet-bolgeleri) inceleyerek bulunduğu yer için ekspertiz ve teslim planını görüşebilirsiniz."
      },
      {
        "type": "p",
        "text": "Kapalı otoparkta yükseklik sınırı, sanayi avlusunda dar kapı veya sınırlı giriş saati olabilir. Bunları bildiğiniz kadarıyla ekleyin. Araç taşındıysa yeni konumu bütün görüşmelere yansıtın. Son bedeli eski teslim noktası üzerinden karşılaştırmayın."
      },
      {
        "type": "h3",
        "text": "Biz hangi masrafları üstleniyoruz?"
      },
      {
        "type": "p",
        "text": "Ücretsiz yerinde ekspertiz sunuyoruz. Alımı gerçekleşen araçta gerekli çekici masrafını, noter devri yapılan satışta noter masrafını biz karşılıyoruz. Tamamlanan noter satışlarında aynı gün ödeme sunuyoruz. Bu koşulları son bedelle birlikte görüşebilirsiniz."
      },
      {
        "type": "p",
        "text": "Mevcut borç veya kayıt kısıtı varsa ayrıca belirtin. Bu durumun işlemi nasıl etkilediği netleşmeden kesin teslim saati belirlemeyelim. Masraf kapsamıyla araç üzerindeki yükümlülükleri ayrı ayrı konuşun."
      },
      {
        "type": "p",
        "text": "Güncel fotoğrafları, varsa plakayı, marka ve modeli WhatsApp’tan gönderin. Telefonla mevcut belge durumunu ve aracın konumunu da paylaşabilirsiniz. Ücretsiz ekspertizle aracınızı inceleyelim ve teklifin kapsamını birlikte netleştirelim."
      }
    ],
    "faqs": [
      {
        "q": "Pert denilen her araç aynı şekilde satılır mı?",
        "a": "Hayır, gündelik pert ifadesi resmî kaydı tek başına açıklamaz. Mevcut tescil ve sigorta belgelerini kontrol edin. İşlem yolunu bu bilgilere göre teyit etmek gerekir."
      },
      {
        "q": "Birden fazla firmadan teklif alabilir miyim?",
        "a": "Aynı güncel fotoğrafları, kayıt bilgisini ve teslim koşullarını paylaşarak teklifleri karşılaştırabilirsiniz. Ön değerlendirmeyle yerinde verilen son bedeli ayrı kaydedin. Masrafların kime ait olduğunu da sorun."
      },
      {
        "q": "Araç çalışmıyorsa ücretsiz ekspertiz yapılır mı?",
        "a": "Aracın bulunduğu yerde ücretsiz inceleme planlayabiliriz. Açık konumu ve erişim koşullarını iletin. Çalıştırma denemesi yapmanız gerekmez."
      },
      {
        "q": "Hurda kaydı varsa noter randevusu almalı mıyım?",
        "a": "Önce mevcut belgeye uygun işlem yolunu teyit edin. Normal araç devri yapılacağını varsayarak randevu oluşturmayın. Teslim ve ödeme koşullarını bu kayda göre ayrıca konuşun."
      }
    ],
    "sample": false
  },
  {
    "slug": "hatay-hurda-arac-alimi",
    "title": "Hatay Hurda Araç Alımı",
    "seoTitle": "Hatay Hurda Araç Alımı | Değerleme, Belgeler ve Satış",
    "excerpt": "Hatay hurda araç alımı için belge durumunu, alıcı seçeneklerini ve teslim şartlarını inceleyin. Ücretsiz yerinde ekspertizle aracınıza ön teklif talep edin.",
    "metaDescription": "Hatay hurda araç alımı için belge durumunu, alıcı seçeneklerini ve teslim şartlarını inceleyin. Ücretsiz yerinde ekspertizle aracınıza ön teklif talep edin.",
    "metaKeywords": "hatay hurda araç alımı, hurda araç alımı, hurda araç alan, hatay hasarlı araç alımı, çekme belgeli araç alımı",
    "category": "Hasarlı Araç",
    "date": "2026-11-20",
    "readingMinutes": 5,
    "image": "/images/blog/hatay-hurda-arac-alimi-kapak.webp",
    "imageAlt": "Kurtarma alanında bekleyen hasarlı beyaz station wagon",
    "body": [
      {
        "type": "p",
        "text": "Hatay hurda araç alımı için teklif isterken aracın fiziksel durumunu, mevcut kaydını ve güncel konumunu birlikte paylaşın. Uzun süredir kullanılmayan bir otomobille resmî olarak hurdaya çıkarılmış bir aracın teslim işlemi farklı ilerleyebilir. Hasarlı Araç Alan olarak önce elinizdeki bilgileri öğrenir, ücretsiz yerinde incelemeyi buna göre planlarız."
      },
      {
        "type": "p",
        "text": "Aracınız bir servis avlusunda veya otoparkta bekliyor olabilir. Bireysel alıcıdan, galeriden veya araç alım firmasından teklif alırken aynı güncel bilgiyi gönderin. Son bedeli, taşıma masrafını ve ödemenin hangi aşamada yapılacağını birlikte değerlendirerek karar verebilirsiniz."
      },
      {
        "type": "h2",
        "text": "Hatay hurda araç alımı hangi araçlar için değerlendirilir?"
      },
      {
        "type": "p",
        "text": "Kullanım ömrünü tamamlamış, ağır hasar nedeniyle yürümeyen veya uzun süredir çalışmayan araçları inceliyoruz. Tekerlek dönmüyorsa, anahtar bulunamıyorsa veya ana aksam eksikse ilk görüşmede belirtin. Aracın bulunduğu yerde hangi bölümlerinin görülebildiği de inceleme hazırlığı için önemlidir."
      },
      {
        "type": "p",
        "text": "Kazalı, pert, yanık, ağır hasarlı, çekme belgeli ve motor arızalı araçları da durumlarına göre değerlendiriyoruz. [Hurda araç alımı](/arac-alimi/hurda-arac-alimi) hizmetine başvururken belgenin adını ve bildiğiniz kayıt durumunu söyleyin. Fotoğraflar aracın bugünkü hâlini göstermiyorsa sonrasında hangi değişikliklerin olduğunu ekleyin."
      },
      {
        "type": "p",
        "text": "Örneğin servis incelemesinde tampon veya far sökülmüş olabilir. Bu bölümün araçla birlikte verilip verilmeyeceğini öğrenin. Aracın genel görüntüsüyle hasar yakın planını birlikte gönderin. Bir tarafı duvara dönükse erişemediğiniz bölgeyi belirtin ve yerinde incelemede kontrol edelim."
      },
      {
        "type": "h3",
        "text": "Pert, ağır hasar, çekme ve hurda ifadeleri"
      },
      {
        "type": "ul",
        "items": [
          "Pert, tam hasarlı olarak değerlendirilen araçlar için yaygın kullanılan bir ifadedir.",
          "Ağır hasar, zararın ilgili incelemede ağır olarak sınıflandırıldığını belirtir.",
          "Çekme belgesi, aracın trafikten çekildiğini gösteren belge veya kayıt için kullanılan addır.",
          "Hurda belgesi, aracın resmî olarak hurdaya çıkarıldığını gösteren belge için kullanılan addır."
        ]
      },
      {
        "type": "p",
        "text": "Hasar raporuyla tescil kaydı ayrı bilgiler verir. Aracın uzun süredir kullanılmaması, resmî kaydını tek başına göstermez. Hangi belgeye baktığınızı belirtin. İşleme uygunluk ve teslim yolu, güncel kayıt bilgisi üzerinden teyit edilmelidir."
      },
      {
        "type": "h2",
        "text": "Tekliften belgeye uygun teslim işlemine nasıl ilerlenir?"
      },
      {
        "type": "ol",
        "items": [
          "Ön değerlendirme isteyin. Fotoğrafları, varsa plakayı, model ve yılı, aracın bulunduğu adresi paylaşın.",
          "Ücretsiz ekspertizi planlayın. Aracı bulunduğu yerde inceleriz. Anahtarın kimde olduğunu ve aracı hangi saatte görebileceğimizi söyleyin.",
          "Bedeli ve teslim şartlarını netleştirin. Son teklifi, birlikte verilecek aksamı, taşıma ihtiyacını ve masrafları görüşelim.",
          "Kayıt durumuna uygun işlemi belirleyin. Tescili süren ve devre uygun araçlarda noter satışı yapılır. Güvenli Ödeme Sistemi kapsamındaki işlemlerde bedel devirden önce sisteme aktarılır. Resmî hurda kaydında teslim yolu ayrıca teyit edilir.",
          "Ödeme ve teslimi tamamlayın. Noter devri tamamlanan satışlarda ödeme aynı gün sonuçlanır. Farklı teslim işlemi gereken araçlarda ödeme zamanı ve teslim yeri anlaşırken belirlenir."
        ]
      },
      {
        "type": "p",
        "text": "Aracı resmî olarak hurdaya ayırmak istiyorsanız ve araç ilgili mevzuat kapsamındaysa yetkili teslim yeri veya geçici depolama alanı ile bertaraf formu gerekir. Bu durumda aracı kimin, hangi belgeyle ve hangi adreste kabul edeceğini önceden teyit edin. Taşıma randevusunu işlem yolu belli olduktan sonra planlayın."
      },
      {
        "type": "img",
        "src": "/images/blog/hatay-hurda-arac-alimi-1.webp",
        "alt": "Hurda araç belgelerinin incelenmesi",
        "width": 1200,
        "height": 800
      },
      {
        "type": "h2",
        "text": "Teklif hangi bilgilere dayanır?"
      },
      {
        "type": "p",
        "text": "Marka, model, yıl ve kilometre başlangıç bilgilerini oluşturur. Hasarın yeri, büyüklüğü ve etkilediği aksam yerinde incelenir. Tek bir yakın fotoğrafta darbenin sınırları anlaşılamayabilir. Aracın tamamını gösteren görüntüyle hasarlı bölümün yakın planını beraber paylaşın."
      },
      {
        "type": "p",
        "text": "Motorun çalışmasıyla aracın kendi gücüyle hareket etmesi farklı bilgilerdir. Kaza sonrasında motor hiç denenmediyse bunu belirtin. Gösterge okunamıyorsa son bildiğiniz kilometreyi yaklaşık bilgi olarak aktarın. Tekerlek veya direksiyon hareketiyle ilgili bilinen kısıtı da yazın."
      },
      {
        "type": "p",
        "text": "Evrak, kayıt ve araç bütünlüğü teklifi etkiler. Örneğin ilk fotoğrafta araç üzerinde görünen bir aksam daha sonra sökülmüş olabilir. Güncel durumu tüm alıcılara aynı şekilde iletin. Ekspertiz sonrası bedel değişirse hangi yeni bulgunun teklifi etkilediğini sorun."
      },
      {
        "type": "h2",
        "text": "Hangi belgeler hazır olsun?"
      },
      {
        "type": "ul",
        "items": [
          "Ruhsat veya mevcut tescil belgesi. Araç ve kayıt sahibi bilgilerinin teyidi için.",
          "Kimlik. Resmî işleme katılacak kişi için.",
          "Varsa ekspertiz veya hasar raporu. Önceki tespitlerin incelemeye eklenmesi için."
        ]
      },
      {
        "type": "p",
        "text": "Çekme veya hurda kaydını gösteren belge bulunuyorsa adını görüşmeye ekleyin. Ruhsat sahibi başka bir yerdeyse aracı kimin göstereceğini ve resmî işlemi kimin takip edeceğini ayrı belirleyin. İlk teklif için araç bilgileri ve fotoğraflarla başlayabilirsiniz."
      },
      {
        "type": "p",
        "text": "Raporun hangi tarihte hazırlandığını biliyorsanız söyleyin. Sonrasında taşıma veya söküm yapıldıysa raporun hangi araç hâlini anlattığını açıklayın. Bu bilgi, yerinde görülen bulgularla önceki tespitleri birlikte değerlendirmemizi sağlar."
      },
      {
        "type": "h2",
        "text": "Hatay’da ekspertiz ve teslim konumunu nasıl hazırlarsınız?"
      },
      {
        "type": "p",
        "text": "Dörtyol’un Özerli Mahallesi’ndeki sanayi sitesinde bekleyen bir araç için işletmenin güncel giriş konumunu gönderin. Aracın içeride, avluda veya başka araçların arkasında olup olmadığını öğrenin. Site adıyla birlikte hangi kapının kullanılacağını söylemeniz çekici hazırlığını kolaylaştırır."
      },
      {
        "type": "p",
        "text": "Payas Küçük Sanayi Sitesi’nde araç bekliyorsa iş yeri girişini ve aracı gösterecek kişinin saatini paylaşın. Antakya veya İskenderun’daki bir otopark için de ilçe, mahalle ve açık konumu birlikte yazın. [Araç alım bölgelerimizi](/hizmet-bolgeleri) inceleyip güncel adres için hizmet uygunluğunu teyit edebilirsiniz."
      },
      {
        "type": "p",
        "text": "Örneğin kayıt sahibi Antakya’da, araç İskenderun’da bir serviste olabilir. İlk inceleme için servisle araca erişim saatini öğrenin. Resmî işleme kayıt sahibinin nasıl katılacağını ayrı konuşalım. Aracı göstermek için başka ilçeye taşımadan bulunduğu yerde inceleme imkânını değerlendirebilirsiniz."
      },
      {
        "type": "p",
        "text": "Konum eski bir fotoğrafa dayanıyorsa servise güncel yeri tekrar sorun. İşletme veya araç taşınmış olabilir. Teslim günü anahtarı verecek kişiyle giriş noktasını önceden teyit edin. Araçla birlikte verilecek aksam ayrı tutuluyorsa hazır olacağı zamanı da öğrenin."
      },
      {
        "type": "h2",
        "text": "Bireysel alıcı, galeri ve araç alım firması nasıl karşılaştırılır?"
      },
      {
        "type": "table",
        "header": [
          "Alıcı türü",
          "Sorulacak konu"
        ],
        "rows": [
          [
            "Bireysel alıcı",
            "Aracı mevcut hasar ve kayıt durumuyla kabul ediyor mu? Adresten teslim alabiliyor mu?"
          ],
          [
            "Galeri",
            "Yerinde inceleme yapıyor mu? Söylediği bedel hangi aşamada kesinleşiyor?"
          ],
          [
            "Araç alım firması",
            "Ekspertiz, taşıma ve uygulanabilen noter işlemi masraflarını kim üstleniyor?"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Her alıcıya aynı fotoğraf, kayıt ve teslim adresini verin. Bedel fotoğrafa dayanıyorsa son teklifin ne zaman kesinleşeceğini sorun. Aracı farklı bir adrese götürmeniz istenirse taşıma masrafını kimin karşılayacağını öğrenin. Ödeme aşamasını da son bedelle birlikte teyit edin."
      },
      {
        "type": "p",
        "text": "Hasarlı Araç Alan ile ücretsiz ekspertizi ve çekici planını aynı görüşmede yapabilirsiniz. Alım gerçekleştiğinde gereken çekici masrafını, noter devri uygulanan satışlarda noter masrafını biz karşılıyoruz. Böylece bedeli değerlendirirken taşıma ve işlem hazırlığında hangi işleri üstlendiğimizi bilirsiniz."
      },
      {
        "type": "p",
        "text": "Aracın fotoğraflarını, varsa plakasını ve modelini WhatsApp’tan Hasarlı Araç Alan’a gönderin. Telefonla da Hatay’daki konumunu ve mevcut belgeyi anlatarak ücretsiz yerinde inceleme ve teklif isteyebilirsiniz."
      }
    ],
    "faqs": [
      {
        "q": "Araç çalışmıyorsa yine teklif alabilir miyim?",
        "a": "Evet. Fotoğrafları, güncel konumu ve bilinen hareket durumunu gönderin. İnceleme ve gerekiyorsa taşıma hazırlığını buna göre konuşalım."
      },
      {
        "q": "Elimdeki belgenin türünü bilmiyorsam ne yapmalıyım?",
        "a": "Belgenin adını ve üzerinde gördüğünüz kayıt bilgisini aktarın. Uygulanacak resmî işlem ve teslim yolunu kaydı teyit ederek belirleyelim."
      },
      {
        "q": "Rehinli araç için görüşmeye başlayabilir miyim?",
        "a": "Mevcut kaydı bildirerek ön değerlendirme isteyebilirsiniz. Noter ve teslim planı, kaydın devre etkisi netleşince yapılır."
      },
      {
        "q": "Resmî hurda kaydında ödeme ne zaman olur?",
        "a": "Teslim yolu, kabul koşulları ve kullanılacak belge durumu önce teyit edilir. Ödeme zamanını o araç için kararlaştırılan teslim şartlarıyla birlikte görüşün."
      }
    ],
    "sample": false
  },
  {
    "slug": "hasarli-arac-alan-firmalar",
    "title": "Hasarlı Araç Alan Firmalar",
    "seoTitle": "Hasarlı Araç Alan Firmalar | Seçenekler ve Satış Rehberi",
    "excerpt": "Hasarlı araç alan firmalar arasında ekspertiz, çekici ve ödeme koşullarını karşılaştırın. Ücretsiz yerinde incelemeyle aracınız için son teklifi görüşün.",
    "metaDescription": "Hasarlı araç alan firmalar arasında ekspertiz, çekici ve ödeme koşullarını karşılaştırın. Ücretsiz yerinde incelemeyle aracınız için son teklifi görüşün.",
    "metaKeywords": "hasarlı araç alan firmalar, hasarlı araç alan, hasarlı araç alımı, kazalı araç alan firmalar, pert araç alımı",
    "category": "Hasarlı Araç",
    "date": "2026-11-19",
    "readingMinutes": 5,
    "image": "/images/blog/hasarli-arac-alan-firmalar-kapak.webp",
    "imageAlt": "İncelenen hasarlı mavi-gri hatchback",
    "body": [
      {
        "type": "p",
        "text": "Hasarlı araç alan firmalar arasında teklif toplarken alım bedelini, incelemenin kapsamını ve teslim şartlarını birlikte değerlendirin. Aracınız serviste bekliyorsa kimin oraya gelip göreceği, çekiciyi kimin ayarlayacağı ve noter işleminin nasıl planlanacağı kararınızı etkiler. İlk görüşmede bu konuları açıkça sorabilirsiniz."
      },
      {
        "type": "p",
        "text": "Hasarlı Araç Alan olarak fotoğraf, araç bilgisi ve mevcut konumla ön değerlendirme yapıyoruz. Bireysel alıcıdan, galeriden veya araç alım firmasından teklif alabilirsiniz. Her birine aynı güncel bilgiyi gönderip son bedelin hangi koşullarla geçerli olduğunu öğrenmek karşılaştırmayı kolaylaştırır."
      },
      {
        "type": "h2",
        "text": "Hasarlı araç alan firmalar hangi araçları değerlendirir?"
      },
      {
        "type": "p",
        "text": "Kaporta hasarı bulunan, darbe sonrası hareket edemeyen, motor veya aktarma aksamında sorun olduğu bildirilen araçları inceliyoruz. Hasar birden fazla bölüme yayılmışsa bunu fotoğraflarla gösterin. Araç servis içinde söküldüyse son hâlinin genel görünümünü de gönderin."
      },
      {
        "type": "p",
        "text": "Kazalı, pert, hurda, yanık, ağır hasarlı, çekme belgeli ve motor arızalı araçları da durumlarına göre değerlendiriyoruz. [Hasarlı araç alımı](/arac-alimi/hasarli-arac-alimi) için ilk görüşmede araçta gördüğünüz sorunu, varsa rapordaki tespiti ve kayıt bilgisini paylaşın. Bilginin güncel bir incelemeye mi yoksa önceki duruma mı ait olduğunu belirtin."
      },
      {
        "type": "p",
        "text": "Fotoğrafta yalnızca kapı üzerindeki ezik görünürken tekerlek çevresinde de hasar bulunabilir. Genel görüntüyle yakın planı birlikte göndermek hasarın kapsamını anlamamıza yardımcı olur. Aracın bir tarafına erişilemiyorsa o bölümü görmediğinizi söyleyin. Yerinde incelemede ayrıca kontrol edelim."
      },
      {
        "type": "h3",
        "text": "Pert, ağır hasar, çekme ve hurda ifadeleri"
      },
      {
        "type": "ul",
        "items": [
          "Pert, tam hasarlı olarak değerlendirilen araçlar için yaygın kullanılan bir ifadedir.",
          "Ağır hasar, zararın ilgili değerlendirmede ağır olarak sınıflandırıldığını anlatır.",
          "Çekme belgesi, aracın trafikten çekildiğini gösteren belge veya kayıt için kullanılan addır.",
          "Hurda belgesi, aracın resmî olarak hurdaya çıkarıldığını gösteren belge için kullanılan addır."
        ]
      },
      {
        "type": "p",
        "text": "Hasar tespitiyle tescil kaydı farklı bilgiler verir. Belgenin adını ve elinizdeki kaydı alıcıya ayrı aktarın. Örneğin araçta ağır hasar tespiti bulunurken tescil durumunda başka bir kayıt olabilir. Satışa veya farklı bir teslim yoluna uygunluk işlemden önce teyit edilmelidir."
      },
      {
        "type": "h2",
        "text": "Teklif ve satış süreci nasıl ilerler?"
      },
      {
        "type": "ol",
        "items": [
          "Ön değerlendirme isteyin. Fotoğrafları, varsa plakayı, marka ve modeli, yılı ve açık konumu paylaşın.",
          "Ücretsiz ekspertizi planlayın. Aracı bulunduğu yerde inceleyelim. Anahtarın kimde olduğunu ve aracı kimin göstereceğini yazın.",
          "Son bedeli ve teslimi görüşün. Ekspertizden sonra teklifin hangi araç hâli için geçerli olduğunu, masrafları ve birlikte verilecekleri teyit edin.",
          "Noter ve ödeme hazırlığını yapın. Devre uygun araçlarda satış noterde tamamlanır. Güvenli Ödeme Sistemi kapsamındaki işlemlerde bedel devirden önce sisteme aktarılır.",
          "Ödeme ve teslimi tamamlayın. Noter devri tamamlandığında sistemdeki bedel satıcıya aktarılır. Aracı önceden konuşulan adresten ve koşullarda teslim alırız."
        ]
      },
      {
        "type": "p",
        "text": "Resmî kaydı nedeniyle farklı bir teslim işlemi gereken araçta kabul koşulları ve ödeme zamanı ayrıca görüşülür. Elinizdeki belgeyi ilk aşamada belirtmek bu yolun baştan belirlenmesini sağlar. Ekspertiz, resmî işlem ve araç teslimi için uygun zamanı araç özelinde konuşabilirsiniz."
      },
      {
        "type": "img",
        "src": "/images/blog/hasarli-arac-alan-firmalar-1.webp",
        "alt": "Hasarlı crossover aracın yerinde ekspertizi",
        "width": 1200,
        "height": 800
      },
      {
        "type": "h2",
        "text": "Teklif bedelini hangi bilgiler etkiler?"
      },
      {
        "type": "p",
        "text": "Marka, model, yıl ve kilometre ilk değerlendirmede kullanılır. Hasarın yeri ve büyüklüğü, aracın çalışıp çalışmadığı ve kendi gücüyle hareket edip edemediği de önemlidir. Motorun son durumunu bilmiyorsanız bunu söyleyin. Gösterge okunmuyorsa yaklaşık kilometreyi veya bilgiye erişemediğinizi belirtin."
      },
      {
        "type": "p",
        "text": "Araç bütünlüğü de teklife girer. Serviste sökülmüş bir aksam araçla birlikte verilecekse bunu bildirin. Fotoğraf çekildikten sonra araçta değişiklik olduysa güncel görüntüyü gönderin. Aynı model ve yıldaki araçlar hasar kapsamına ve mevcut aksamına göre farklı değerlendirilebilir."
      },
      {
        "type": "p",
        "text": "Evrak ve devir uygunluğu da görüşmenin parçasıdır. Varsa rehin veya devri etkileyen başka bir kaydı baştan belirtin. İlk bedelle ekspertiz sonrası teklif arasında fark varsa hangi bulgunun buna yol açtığını sorun. Son teklifi, aynı araç durumu ve aynı teslim adresi üzerinden değerlendirin."
      },
      {
        "type": "h2",
        "text": "Hangi belgeler hazır olsun?"
      },
      {
        "type": "ul",
        "items": [
          "Ruhsat veya mevcut tescil belgesi. Araç ve kayıt sahibinin bilgilerinin teyidi için.",
          "Kimlik. Resmî işlemde yer alacak kişi için.",
          "Varsa ekspertiz veya hasar raporu. Önceki tespitlerin incelemeye eklenmesi için."
        ]
      },
      {
        "type": "p",
        "text": "Aracı gösterecek kişi kayıt sahibi dışında biriyse bunu ilk görüşmede söyleyin. Ruhsat ve anahtar farklı kişilerde olabilir. Kimin araca erişebileceğini ve resmî işleme kimin katılacağını ayrı belirleyin. Ön değerlendirmeye mevcut fotoğraf ve araç bilgileriyle başlayabilirsiniz."
      },
      {
        "type": "h2",
        "text": "Bireysel alıcı, galeri ve araç alım firması nasıl karşılaştırılır?"
      },
      {
        "type": "table",
        "header": [
          "Alıcı türü",
          "İlk görüşmede hangi soruyu sorun?"
        ],
        "rows": [
          [
            "Bireysel alıcı",
            "Aracı mevcut hasar ve kayıt durumuyla kabul ediyor mu? Bulunduğu adresten alabiliyor mu?"
          ],
          [
            "Galeri",
            "Yerinde inceleme yapabiliyor mu? Verdiği bedel hangi aşamada kesinleşiyor?"
          ],
          [
            "Araç alım firması",
            "Ekspertiz, çekici, noter masrafı ve ödeme adımlarından hangilerini üstleniyor?"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Bireysel alıcı belirli bir modelle ilgilenebilir. Galeri kendi alım ölçütlerine göre karar verebilir. Araç alım firması ise inceleme ve taşıma koşullarını aynı görüşmede ele alabilir. Yine de her alıcıdan kendi aracınız için geçerli koşulları açıkça öğrenin."
      },
      {
        "type": "p",
        "text": "Hasarlı Araç Alan ile ücretsiz ekspertiz ve çekici planını aynı görüşmede yapabilirsiniz. Alım gerçekleştiğinde gereken çekici masrafını, noter devri uygulanan satışlarda noter masrafını biz karşılıyoruz. İşlemleri tamamlanan noter satışlarında ödeme aynı gün sonuçlanır."
      },
      {
        "type": "h3",
        "text": "Aynı bedel farklı teslim koşulları içerebilir"
      },
      {
        "type": "p",
        "text": "Bir alıcı aracı servisten almayı kabul ederken diğeri aracı başka adrese götürmenizi isteyebilir. Taşıma masrafını kimin karşılayacağını ve bedelin hangi noktadaki teslim için geçerli olduğunu sorun. Ödemenin hangi işlem tamamlanınca sonuçlanacağını da aynı görüşmede teyit edin."
      },
      {
        "type": "p",
        "text": "Bir teklif fotoğrafa, diğeri yerinde incelemeye dayanıyorsa bu farkı not edin. Sonradan hasar veya kayıt bilgisi değişirse görüştüğünüz kişilere aynı güncellemeyi gönderin. Böylece her alıcı aynı araç hakkında değerlendirme yapabilir."
      },
      {
        "type": "h2",
        "text": "Araç başka şehirde veya servisteyse nasıl hazırlık yaparsınız?"
      },
      {
        "type": "p",
        "text": "Önce güncel açık konumu, anahtarı elinde tutan kişiyi ve aracın gösterilebileceği saati öğrenin. [Araç alım bölgelerimizi](/hizmet-bolgeleri) inceleyip bulunduğu adres için ekspertiz uygunluğunu teyit edebilirsiniz. Bir sanayi sitesinde aracın hangi girişten çıkarılabileceğini servisle konuşun."
      },
      {
        "type": "p",
        "text": "Kapalı otoparkta kat, giriş yüksekliği ve çıkış eğimi teslim planına girer. Araç başka araçların arkasında bekliyorsa çıkış alanının ne zaman açılacağını öğrenin. Ekspertizden sonra konum değişirse yeni adresi teslim randevusundan önce paylaşın."
      },
      {
        "type": "p",
        "text": "Teklifin kabulünden araç teslimine kadar süre geçtiyse mevcut koşulları yeniden teyit edin. Örneğin aracın servisteki yeri değişmiş veya hasarlı aksam ayrı tutulmaya başlanmış olabilir. Bu durumda teslim adresini ve birlikte verilecekleri güncelleyin. Son bedelin hangi araç hâli için kararlaştırıldığı açık kaldığında, aracın başındaki görüşmeyle resmî işlem hazırlığını aynı bilgiler üzerinden sürdürebilirsiniz."
      },
      {
        "type": "p",
        "text": "Aracınızın güncel fotoğraflarını, varsa plakasını ve modelini WhatsApp’tan Hasarlı Araç Alan’a gönderin. Telefonla da araç durumunu ve konumunu anlatarak ücretsiz yerinde inceleme ve teklif isteyebilirsiniz."
      }
    ],
    "faqs": [
      {
        "q": "Motor arızalı araç için de teklif alabilir miyim?",
        "a": "Evet. Bilinen arızayı, son çalışma durumunu ve güncel konumu yazın. Fotoğraf ve varsa raporla başlayıp yerinde incelemeyle teklifi netleştirebiliriz."
      },
      {
        "q": "İki teklif arasında fark varsa ne sormalıyım?",
        "a": "Her bedelin hangi incelemeye ve teslim koşuluna dayandığını öğrenin. Son bedel, taşıma masrafı ve ödeme zamanını birlikte karşılaştırın."
      },
      {
        "q": "Rehinli araç için ön değerlendirme yapılabilir mi?",
        "a": "Mevcut kaydı bildirerek görüşmeye başlayabilirsiniz. Resmî işlem ve teslim, kaydın devre etkisi netleşince planlanır."
      },
      {
        "q": "Aracın yanında bulunamıyorsam nasıl ilerlerim?",
        "a": "Fotoğraf ve araç bilgilerini gönderin. Ekspertizde aracı kimin göstereceğini ve resmî işleme kimin katılacağını ayrı konuşalım."
      }
    ],
    "sample": false
  },
  {
    "slug": "istanbul-hasarli-arac-alim-satim",
    "title": "İstanbul Hasarlı Araç Alım Satım",
    "seoTitle": "İstanbul Hasarlı Araç Alım Satım | Alıcı Karşılaştırması",
    "excerpt": "İstanbul hasarlı araç alım satım için alıcıları ekspertiz, belge, çekici ve ödeme koşullarıyla karşılaştırın. Aracınıza ücretsiz yerinde inceleme isteyin.",
    "metaDescription": "İstanbul hasarlı araç alım satım için alıcıları ekspertiz, belge, çekici ve ödeme koşullarıyla karşılaştırın. Aracınıza ücretsiz yerinde inceleme isteyin.",
    "metaKeywords": "istanbul hasarlı araç alım satım, istanbul hasarlı araç alımı, hasarlı araç alan, istanbul kazalı araç alımı, pert araç alımı",
    "category": "Hasarlı Araç",
    "date": "2026-11-18",
    "readingMinutes": 5,
    "image": "/images/blog/istanbul-hasarli-arac-alim-satim-kapak.webp",
    "imageAlt": "İstanbul’da satış için bekleyen hasarlı otomobil",
    "body": [
      {
        "type": "p",
        "text": "İstanbul hasarlı araç alım satım sürecinde teklifleri karşılaştırırken aracın bulunduğu adresi ve teslim koşullarını da değerlendirin. Aracınız Anadolu Yakası’nda bir serviste, kayıt sahibi Avrupa Yakası’nda olabilir. Aracın başındaki inceleme, resmî işlem ve çekiciyle teslim için kimin nerede bulunacağını baştan belirlemek süreci kolaylaştırır."
      },
      {
        "type": "p",
        "text": "Hasarlı Araç Alan olarak fotoğraf, araç bilgisi ve güncel konumla ön değerlendirme yapıyoruz. Bireysel alıcı, galeri veya araç alım firmasıyla görüşürken aynı bilgileri paylaşın. Son bedeli kabul etmeden önce teklifin yerinde incelemeye dayanıp dayanmadığını ve masrafları kimin üstleneceğini öğrenebilirsiniz."
      },
      {
        "type": "h2",
        "text": "İstanbul hasarlı araç alım satım hangi araçlar için değerlendirilir?"
      },
      {
        "type": "p",
        "text": "Kaporta hasarı bulunan, önden veya yandan darbe alan, hava yastıkları açılan ve kazadan sonra yürümeyen araçları inceliyoruz. Güncel fotoğraflarda görünmeyen bir hasar biliyorsanız ilk görüşmede belirtin. Araç serviste incelenirken aksam söküldüyse teslimde araçla birlikte verilip verilmeyeceğini öğrenin."
      },
      {
        "type": "p",
        "text": "Kazalı, pert, hurda, yanık, ağır hasarlı, çekme belgeli ve motor arızalı araçları da kendi durumlarına göre değerlendiriyoruz. [Hasarlı araç alımı](/arac-alimi/hasarli-arac-alimi) için hasarı ve kayıt bilgisini birlikte aktarın. Önceki bir raporla güncel araç durumu farklıysa raporun hangi aşamada hazırlandığını söyleyin."
      },
      {
        "type": "h3",
        "text": "Durum ifadelerini nasıl anlamalısınız?"
      },
      {
        "type": "ul",
        "items": [
          "Pert, tam hasarlı olarak değerlendirilen araçlar için yaygın kullanılan bir ifadedir.",
          "Ağır hasar, zararın ilgili incelemede ağır olarak sınıflandırıldığını belirtir.",
          "Çekme belgesi, aracın trafikten çekildiğini gösteren belge veya kayıt için kullanılan addır.",
          "Hurda belgesi, aracın resmî olarak hurdaya çıkarıldığını gösteren belge için kullanılan addır."
        ]
      },
      {
        "type": "p",
        "text": "Bu ifadeler farklı bilgileri anlatır. Hasar raporu aracın gördüğü zararı açıklarken tescil kaydı resmî durumuna ilişkin bilgi verir. Elinizdeki belgenin adını ve bildiğiniz kaydı teklif istediğiniz kişilere aynı şekilde iletin. Satışa uygunluğu işlemden önce teyit edin."
      },
      {
        "type": "h2",
        "text": "Teklif, ekspertiz ve satış hangi sırayla ilerler?"
      },
      {
        "type": "ol",
        "items": [
          "Ön teklif isteyin. Fotoğrafları, varsa plaka bilgisini, modeli, yılı ve aracın bulunduğu adresi gönderin.",
          "Ücretsiz ekspertizi planlayın. Aracı yerinde incelemek için uygun saat belirleyelim. Anahtarı kimin vereceğini ve varsa servis giriş koşullarını yazın.",
          "Bedel ve teslimde anlaşın. İnceleme sonrası son teklifi, çekicinin gerekip gerekmediğini ve araçla birlikte verilecekleri netleştirelim.",
          "Noter ve ödeme hazırlığını yapın. Devre uygun araçlarda satış noterde tamamlanır. Güvenli Ödeme Sistemi kapsamındaki işlemlerde bedel devirden önce sisteme aktarılır.",
          "Ödemeyi ve teslimi tamamlayın. Noter devri tamamlandığında sistemdeki bedel satıcıya aktarılır. Aracı da önceden görüşülen adreste ve koşullarda teslim alırız."
        ]
      },
      {
        "type": "p",
        "text": "Araçla ilgili resmî kayıt farklı bir teslim yolu gerektiriyorsa bunu teklif aşamasında konuşun. Örneğin resmî hurda kaydı bulunan araç için normal tescilli araç satışı varsayımıyla randevu oluşturmak uygun değildir. Belgeyi belirterek kabul ve teslim koşulunu araç özelinde teyit edin."
      },
      {
        "type": "img",
        "src": "/images/blog/istanbul-hasarli-arac-alim-satim-1.webp",
        "alt": "İstanbul’da hasarlı aracın yerinde değerlendirilmesi",
        "width": 1200,
        "height": 800
      },
      {
        "type": "h2",
        "text": "Değerlemeyi hangi araç bilgileri etkiler?"
      },
      {
        "type": "p",
        "text": "Marka, model, yıl ve kilometre temel bilgilerdir. Hasarın yeri, büyüklüğü ve birden fazla bölüme yayılması da teklifi etkiler. Fotoğrafların yalnızca kırık bir farı göstermesiyle aracın ön bölümünün tamamını göstermesi aynı bilgi düzeyini sağlamaz. Bir genel görünüm ve hasar yakın planı birlikte gönderilebilir."
      },
      {
        "type": "p",
        "text": "Motorun çalışması ve aracın hareket edebilmesi ayrı ayrı değerlendirilir. Örneğin motor çalışsa bile bir tekerlek dönmüyor olabilir. Bilinen son kilometreyi ve motorun en son ne zaman denendiğini bildiğiniz kadarıyla yazın. Emin olmadığınız bilgiyi yaklaşık veya bilinmiyor şeklinde belirtmeniz yeterlidir."
      },
      {
        "type": "p",
        "text": "Evrak, araç bütünlüğü ve teslim koşulları da önemlidir. Servis bir parça söktüyse veya araç kapalı otoparka taşındıysa ilk değerlendirmeden sonra yeni bilgi oluşmuştur. Son teklifi konuşurken hangi koşulların bedeli etkilediğini öğrenin. Aynı fotoğrafları ve aynı güncel bilgiyi her alıcıya iletin."
      },
      {
        "type": "h2",
        "text": "Hangi belgeleri hazırlamalısınız?"
      },
      {
        "type": "ul",
        "items": [
          "Ruhsat veya mevcut tescil belgesi. Araç ve kayıt sahibinin bilgilerinin teyidi için.",
          "Kimlik. Resmî işleme katılacak kişi için.",
          "Varsa ekspertiz veya hasar raporu. Önceki tespitleri incelemeye eklemek için."
        ]
      },
      {
        "type": "p",
        "text": "Aracı gösterecek kişi kayıt sahibi dışında biriyse ilk görüşmede söyleyin. Mevcut çekme veya hurda kaydıyla birlikte devri etkileyen başka bir kayıt biliyorsanız belirtin. Ekspertiz için kimin adreste olacağını ve noter işlemine kimin katılacağını ayrı belirleyin."
      },
      {
        "type": "h2",
        "text": "İstanbul’da iki yaka ve servis adresi nasıl planlanır?"
      },
      {
        "type": "p",
        "text": "Ümraniye’nin Dudullu bölgesindeki İMES Sanayi Sitesi’nde bir işletmede duran araç için site adıyla birlikte giriş kapısının ve iş yerinin konumunu paylaşın. Aracın hangi blokta veya avluda durduğunu bildiğiniz kadarıyla yazın. Sanayi içindeki araç konumunu, çekicinin geleceği girişten ayrı tarif edebilirsiniz."
      },
      {
        "type": "p",
        "text": "Avrupa Yakası’nda Küçükçekmece’deki bir servisle Anadolu Yakası’nda Pendik’teki otopark için ayrı erişim koşulları olabilir. Kapalı otopark yüksekliği, sokaktaki manevra alanı ve işletmenin teslim saatleri araç özelinde öğrenilmelidir. [İstanbul araç alım hizmetimizi](/hizmet-bolgeleri/istanbul) inceleyip güncel konum için ekspertiz isteyebilirsiniz."
      },
      {
        "type": "p",
        "text": "Örneğin siz Avrupa Yakası’ndasınız ve araç Dudullu’da atölyede. İlk inceleme için servisin aracı ne zaman gösterebileceğini öğrenin. Resmî işlemde kayıt sahibinin bulunacağı yer ve uygun saat ayrıca konuşulabilir. Aracı yalnızca göstermek için yakalar arasında taşımadan önce bulunduğu yerde inceleme koşulunu sorun."
      },
      {
        "type": "h2",
        "text": "Bireysel alıcı, galeri ve alım firması nasıl karşılaştırılır?"
      },
      {
        "type": "table",
        "header": [
          "Alıcı türü",
          "İlk görüşmede sorulacak konu"
        ],
        "rows": [
          [
            "Bireysel alıcı",
            "Aracın mevcut hasarını ve kayıt durumunu kabul ediyor mu? Adresten teslim alabiliyor mu?"
          ],
          [
            "Galeri",
            "Aracı bulunduğu yerde inceleyebiliyor mu? Söylenen bedel hangi aşamada kesinleşiyor?"
          ],
          [
            "Araç alım firması",
            "Ekspertiz, çekici ve noter masraflarını kim karşılıyor? Ödeme hangi işlemden sonra tamamlanıyor?"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Hasarlı Araç Alan ile ücretsiz ekspertizi ve taşıma planını aynı görüşmede yapabilirsiniz. Alım gerçekleştiğinde gereken çekici masrafını, noter devri uygulanan satışlarda noter masrafını biz karşılıyoruz. İşlemleri tamamlanan noter satışlarında ödeme aynı gün sonuçlanır."
      },
      {
        "type": "p",
        "text": "Tekliflerin teslim adresleri farklı olabilir. Araç için karşı yakada bir teslim noktası önerilirse bu noktaya taşımanın kime ait olduğunu sorun. Son bedeli, taşıma masrafını ve ödemenin hangi aşamada yapılacağını birlikte teyit edin. Tekliflerin her biri için aracın mevcut adresini esas almanız karşılaştırmayı kolaylaştırır."
      },
      {
        "type": "h3",
        "text": "Son görüşmede hangi şartlar yazılı olsun?"
      },
      {
        "type": "p",
        "text": "Alım bedeli, ekspertizin tamamlandığı bilgisi ve teslim adresi aynı görüşmede yer alsın. Aracın adresten alınması için çekici gerekiyorsa masrafı kimin karşılayacağını teyit edin. Noter hazırlığı ve ödeme adımını da bedelle birlikte konuşun. Teklifleri bu bilgilerle karşılaştırdığınızda, hangi alıcının hangi işi üstlendiğini görebilirsiniz."
      },
      {
        "type": "p",
        "text": "Dudullu’daki bir aracı gösterecek kişi hafta içi oradaysa, ilk inceleme saatini ona göre belirleyin. Kayıt sahibi başka yakada veya başka şehirdeyse bunu baştan söyleyin. Aracı göstermek için gereken hazırlıkla resmî işleme katılım hazırlığını ayrı planlamak, aynı gün içinde gereksiz yolculuk yapmadan süreci başlatmanızı sağlar."
      },
      {
        "type": "p",
        "text": "Aracın güncel fotoğraflarını, varsa plakasını ve modelini WhatsApp’tan Hasarlı Araç Alan’a gönderin. Telefonla da İstanbul’daki adresini ve mevcut hasarı anlatarak teklif isteyebilirsiniz."
      }
    ],
    "faqs": [
      {
        "q": "Araç başka yakadaysa ilk görüşmeyi uzaktan yapabilir miyim?",
        "a": "Evet. Fotoğrafları, güncel konumu ve aracı gösterebilecek kişiyi paylaşın. Ekspertiz ile resmî işlemi ayrı planlayabiliriz."
      },
      {
        "q": "Aracım kapalı otoparkta ve çalışmıyor. Teklif alabilir miyim?",
        "a": "Fotoğraf ve araç bilgileriyle ön değerlendirme isteyebilirsiniz. Giriş yüksekliğini, katı ve aracın çıkışa göre konumunu da bildirin."
      },
      {
        "q": "Rehin varsa hangi aşamada söylemeliyim?",
        "a": "İlk teklif görüşmesinde bildirin. Kaydın devre etkisi netleşince noter ve teslim günü planlanabilir."
      },
      {
        "q": "Fotoğrafla verilen teklifle ekspertiz teklifi nasıl karşılaştırılır?",
        "a": "Her bedelin hangi incelemeye dayandığını sorun. Yerinde görülmeyen bir araçta son bedelin hangi koşullarda kesinleşeceğini öğrenin."
      }
    ],
    "sample": false
  },
  {
    "slug": "kazali-arac-alan-firmalar",
    "title": "Kazalı Araç Alan Firmalar",
    "seoTitle": "Kazalı Araç Alan Firmalar | Değerleme ve Satış Rehberi",
    "excerpt": "Kazalı araç alan firmalar arasında teklif, ekspertiz, noter ve çekici koşullarını karşılaştırın. Aracınız için ücretsiz yerinde inceleme ve teklif isteyin.",
    "metaDescription": "Kazalı araç alan firmalar arasında teklif, ekspertiz, noter ve çekici koşullarını karşılaştırın. Aracınız için ücretsiz yerinde inceleme ve teklif isteyin.",
    "metaKeywords": "kazalı araç alan firmalar, kazalı araç alan, kazalı araç alımı, hasarlı araç alan firmalar, pert araç alımı",
    "category": "Hasarlı Araç",
    "date": "2026-11-17",
    "readingMinutes": 5,
    "image": "/images/blog/kazali-arac-alan-firmalar-kapak.webp",
    "imageAlt": "Kaza sonrası satışa hazırlanan hasarlı otomobil",
    "body": [
      {
        "type": "p",
        "text": "Kazalı araç alan firmalar arasında karar verirken duyduğunuz bedeli, teklifin dayandığı incelemeyi ve teslim koşullarını birlikte değerlendirin. Aracınız bir serviste bekliyorsa kimin yerinde ekspertiz yapacağını, çekiciyi kimin ayarlayacağını ve noter işlemi tamamlandığında ödemenin nasıl sonuçlanacağını baştan öğrenin."
      },
      {
        "type": "p",
        "text": "Hasarlı Araç Alan olarak güncel fotoğraf, konum ve araç bilgileriyle ön değerlendirmeye başlıyoruz. Bireysel alıcı, galeri veya araç alım firmasıyla konuşurken aynı araç bilgilerini paylaşmanız teklifleri karşılaştırmayı kolaylaştırır. Son kararı vermeden önce alım bedelini, masrafları ve aracın nereden teslim alınacağını aynı görüşmede teyit edin."
      },
      {
        "type": "h2",
        "text": "Kazalı araç alan firmalar hangi hasarları değerlendirir?"
      },
      {
        "type": "p",
        "text": "Önden, yandan veya arkadan darbe almış, hava yastıkları açılmış ya da kaza nedeniyle hareket edemeyen araçları inceliyoruz. Ekspertizde hasarın kapsamı kadar aracın mevcut durumu da önemlidir. Örneğin kazadan sonra araçtan bir aksam söküldüyse son fotoğrafta bunun görülüp görülmediğini söyleyin."
      },
      {
        "type": "p",
        "text": "Hasarlı, pert, hurda, yanık, ağır hasarlı, çekme belgeli ve motor arızalı araçları da kendi koşullarına göre değerlendiriyoruz. [Kazalı araç alımı](/arac-alimi/kazali-arac-alimi) için ilk görüşmede hem bilinen hasarı hem de aracın kaydına ilişkin bilgiyi aktarın. Kaza raporu veya ekspertiz raporu varsa rapordaki ifade ile tescil kaydındaki bilgiyi ayrı söyleyin."
      },
      {
        "type": "h3",
        "text": "Pert, ağır hasar, çekme ve hurda kayıtları ne anlatır?"
      },
      {
        "type": "ul",
        "items": [
          "Pert, tam hasarlı olarak değerlendirilen araçları anlatmak için yaygın kullanılan bir ifadedir.",
          "Ağır hasar, zararın ilgili hasar değerlendirmesinde ağır olarak sınıflandırıldığını belirtir.",
          "Çekme belgesi, aracın trafikten çekildiğini gösteren belge veya kayıt için kullanılan addır.",
          "Hurda belgesi, aracın resmî olarak hurdaya çıkarıldığını gösteren belge için kullanılan addır."
        ]
      },
      {
        "type": "p",
        "text": "Örneğin aracın hasar dosyasında bir tespit, tescil kaydında ise farklı bir statü olabilir. Alıcıya elinizdeki belgenin adını ve ilgili kaydı iletin. Aracın devre uygunluğunu resmî işlemden önce kayıt üzerinden teyit edin."
      },
      {
        "type": "h2",
        "text": "Teklif görüşmesinden satış ve teslime nasıl geçilir?"
      },
      {
        "type": "ol",
        "items": [
          "Ön değerlendirme isteyin. Fotoğrafları, varsa plakayı, marka ve modeli, yılı ve güncel konumu gönderin.",
          "Ücretsiz ekspertizi planlayın. Aracı bulunduğu yerde inceleyelim. Anahtarı kimin vereceğini ve varsa servisin giriş koşullarını yazın.",
          "Teklifin kapsamını netleştirin. İnceleme sonrası bedeli, masrafları, çekiciyi ve teslim noktasını birlikte konuşun.",
          "Noter ve ödeme işlemini hazırlayın. Devre uygun araçlarda satış noterde yapılır. Güvenli Ödeme Sistemi kapsamındaki işlemlerde bedel devirden önce sisteme aktarılır.",
          "Ödemeyi ve teslimi tamamlayın. Noter devri tamamlanınca sistemdeki bedel satıcıya aktarılır. Sonrasında araç, önceden konuşulan adreste ve koşullarda teslim alınır."
        ]
      },
      {
        "type": "p",
        "text": "Teklif ve teslim şartlarını farklı kişilerle konuştuysanız son görüşmede bunları birlikte teyit edin. Örneğin aracın arka avludan çekiciyle alınacağı söylendiyse iş yeri girişini bilen kişinin orada bulunacağı saati belirleyin. Çekicinin araca erişimi değişirse bedel ve teslim koşulunun önceki anlaşmayla uyumunu tekrar konuşun."
      },
      {
        "type": "img",
        "src": "/images/blog/kazali-arac-alan-firmalar-1.webp",
        "alt": "Kazalı aracın hasarının yerinde değerlendirilmesi",
        "width": 1200,
        "height": 800
      },
      {
        "type": "h2",
        "text": "Değerleme sırasında hangi ayrıntılara bakılır?"
      },
      {
        "type": "p",
        "text": "Marka, model, yıl ve kilometre değerlendirmenin temelini oluşturur. Hasarın yeri, büyüklüğü ve kaç bölüme yayıldığı da bedeli etkiler. Ekspertiz raporunda darbenin bir bölgeyle sınırlı olduğu yazıyorsa, daha sonra başka bir bölümde hasar görülüp görülmediğini bildiğiniz kadarıyla söyleyin."
      },
      {
        "type": "p",
        "text": "Çalışma ve hareket bilgisi ayrı ayrı değerlendirilir. Aracın motoru kaza sonrasında çalıştırılmış olsa da araç yerinden çıkamamış olabilir. Gösterge okunmuyorsa bilinen son kilometreyi yaklaşık bilgi olarak aktarın. Eldeki fotoğraflarla incelemeye başlayabilir, görünmeyen ayrıntıları araç başında teyit edebiliriz."
      },
      {
        "type": "p",
        "text": "Evrak durumu, devri etkileyebilecek kayıtlar ve varsa eksik aksam da değerlendirmeye girer. İlk fotoğraf çekildikten sonra servis bir parçayı söktüyse o parçanın teslimde araçla birlikte bulunacağını teyit edin. Teklif değiştiyse, değişikliğe araç durumu mu, kayıt bilgisi mi, yoksa teslim koşulu mu neden oldu diye sorun."
      },
      {
        "type": "h2",
        "text": "Hangi belgeleri hazırlamalısınız?"
      },
      {
        "type": "ul",
        "items": [
          "Ruhsat veya mevcut tescil belgesi. Araçla kayıt sahibinin bilgilerinin teyidi için.",
          "Kimlik. Resmî işlemi yapacak kişi için.",
          "Varsa ekspertiz veya hasar raporu. Önceki tespitlerin değerlemede kullanılabilmesi için."
        ]
      },
      {
        "type": "p",
        "text": "Aracı ruhsat sahibi dışında biri gösterecekse bu bilgiyi ilk görüşmede paylaşın. Araç başka bir ilde bekliyorsa [araç alım bölgelerimizi](/hizmet-bolgeleri) inceleyin ve aracın bulunduğu güncel adresi iletin. Ekspertiz için yerinde kimin bulunacağını ve resmî işleme kimin katılacağını ayrı teyit edin."
      },
      {
        "type": "h2",
        "text": "Bireysel alıcı, galeri ve alım firması hangi sorularla karşılaştırılır?"
      },
      {
        "type": "table",
        "header": [
          "Alıcı türü",
          "Görüşmede neyi teyit edebilirsiniz?"
        ],
        "rows": [
          [
            "Bireysel alıcı",
            "Aracı mevcut hasarı ve kayıt durumuyla kabul ediyor mu? Teslimi bulunduğu adresten yapabiliyor mu?"
          ],
          [
            "Galeri",
            "Yerinde inceleme yapıyor mu? Fotoğraftan söylenen bedel hangi aşamada kesinleşiyor?"
          ],
          [
            "Araç alım firması",
            "Ekspertiz, çekici, noter masrafı ve ödeme adımlarından hangilerini üstleniyor?"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Bir teklif aracın servisten alınmasını, diğeri aracın başka adrese götürülmesini öngörebilir. Özellikle yürümeyen araçta bu koşul alım bedelinin yanında değerlendirilmelidir. Her alıcıya aynı teslim adresini verin ve varsa taşıma masrafının kime ait olduğunu yazılı teyit edin."
      },
      {
        "type": "p",
        "text": "Hasarlı Araç Alan ile ücretsiz ekspertizi ve çekici planını aynı görüşmede yapabilirsiniz. Alım gerçekleştiğinde gereken çekici masrafını, noter devriyle biten satışlarda noter masrafını biz karşılıyoruz. Noter işlemleri tamamlanan satışlarda ödeme aynı gün sonuçlanır."
      },
      {
        "type": "h3",
        "text": "Karşılaştırma için son bedeli ve masrafları birlikte yazın"
      },
      {
        "type": "p",
        "text": "Ekspertize gelen bir alıcı hasarı yerinde görüp son teklif verirken, diğer alıcı yalnızca fotoğraf üzerinden ön bedel söylemiş olabilir. İkinci alıcıya yerinde incelemenin ne zaman yapılacağını ve hangi bulguların bedeli değiştirebileceğini sorun. Böylece karşılaştırdığınız tutarların hangi aşamada verildiği belli olur."
      },
      {
        "type": "p",
        "text": "Örneğin aracın kapalı otoparkta olması nedeniyle çekici için farklı bir giriş planlandıysa, anlaşma öncesinde bedelin o adresten taşıma dahil geçerli olup olmadığını teyit edin. Masrafları ayrı not aldığınızda elinize geçecek tutarı daha kolay görürsünüz. Aynı görüşmede noter devrinin kimlerle yapılacağını ve aracın hangi noktadan alınacağını da netleştirin."
      },
      {
        "type": "p",
        "text": "Bir alıcının aracın tescil durumunu yanlış anladığını fark ederseniz güncel bilgiyi gönderin. Örneğin hasar raporunda ağır hasar tespiti varken tescil kaydında ayrıca trafikten çekme bilgisi bulunabilir. İki belgeye ilişkin bilgiyi aynı anda paylaşmanız, alıcının devre ve teslime ilişkin koşulunu doğru kurmasını sağlar."
      },
      {
        "type": "p",
        "text": "Satış devre uygunsa, aracı teslim etmeden önce alıcıyla noter randevusunu ve ödeme hazırlığını konuşun. Ekspertizi yapan kişiyle aracı alacak kişi farklıysa, kimin teslim adresine geleceğini teyit edin. Aracı siz teslim edemeyecekseniz anahtarın nereden alınacağını ve servis çalışanının hangi saatlerde orada olacağını bildirin. Bu bilgiler, anlaşmada belirlenen koşulların teslim günü de geçerli olup olmadığını kontrol etmenizi sağlar."
      },
      {
        "type": "p",
        "text": "Hasarlı Araç Alan’dan teklif almak için aracınızın güncel fotoğraflarını, varsa plakayı ve modelini WhatsApp’tan gönderin. Telefonla da hasarı ve aracın nerede beklediğini anlatarak ücretsiz yerinde inceleme isteyebilirsiniz."
      }
    ],
    "faqs": [
      {
        "q": "Çalışmayan kazalı araç için teklif alabilir miyim?",
        "a": "Evet. Hasar fotoğraflarını ve güncel konumu paylaşın. Araç yürümüyor veya çekicinin yanaşabileceği yer kısıtlıysa ilk görüşmede bildirin."
      },
      {
        "q": "Her alıcıya aynı fotoğrafları mı göndermeliyim?",
        "a": "Teklifleri aynı koşullarla karşılaştırmak için aynı güncel fotoğrafları ve araç bilgilerini gönderebilirsiniz. Sonradan değişiklik olursa görüştüğünüz kişilere aynı güncellemeyi iletin."
      },
      {
        "q": "Rehinli araçta önce hangi adımı atmalıyım?",
        "a": "Rehin bilgisini görüşmenin başında söyleyin. Kaydın devre etkisi netleşince noter ve teslim koşullarını belirleyin."
      },
      {
        "q": "Bir bedelin kesinleştiğini nasıl anlarım?",
        "a": "Yerinde incelemenin tamamlanıp tamamlanmadığını ve bedelin hangi şartlarla geçerli olduğunu sorun. Çekici, noter ve ödeme koşullarını bedelle birlikte teyit edin."
      }
    ],
    "sample": false
  },
  {
    "slug": "antalya-hurda-arac-alim-satim",
    "title": "Antalya Hurda Araç Alım Satım",
    "seoTitle": "Antalya Hurda Araç Alım Satım | Alıcı ve Teslim Rehberi",
    "excerpt": "Antalya hurda araç alım satım sürecinde alıcıları, belge durumunu ve teslim şartlarını karşılaştırın. Aracınız için ücretsiz ekspertiz ve ön teklif talep edin.",
    "metaDescription": "Antalya hurda araç alım satım sürecinde alıcıları, belge durumunu ve teslim şartlarını karşılaştırın. Aracınız için ücretsiz ekspertiz ve ön teklif talep edin.",
    "metaKeywords": "antalya hurda araç alım satım, antalya hurda araç alımı, hurda araç alan, antalya hasarlı araç alımı, çekme belgeli araç alımı",
    "category": "Hurda ve Çekme Belgeli",
    "date": "2026-11-16",
    "readingMinutes": 5,
    "image": "/images/blog/antalya-hurda-arac-alim-satim-kapak.webp",
    "imageAlt": "Antalya’da güneşten solmuş hurda hafif ticari araç",
    "body": [
      {
        "type": "p",
        "text": "Antalya hurda araç alım satım sürecinde bir teklifi değerlendirirken alıcının aracın mevcut kaydıyla hangi işlemi yapabildiğini sorun. Çalışmayan bir araç tescilli olabilir ya da resmî olarak hurdaya ayrılmış olabilir. Satış veya teslim yolu bu ayrıma göre belirlenir."
      },
      {
        "type": "p",
        "text": "Hasarlı Araç Alan olarak aracın fotoğrafları, konumu ve belge bilgisiyle görüşmeye başlıyoruz. Bir bireysel alıcıdan, galeriden veya araç alım firmasından teklif aldıysanız ekspertizi, taşıma masrafını ve ödeme zamanını da karşılaştırın. Aracın götürüleceği veya teslim alınacağı adres, teklif bedeli kadar kararınızı etkileyebilir."
      },
      {
        "type": "h2",
        "text": "Antalya hurda araç alım satım başvurusunda hangi araçlar değerlendirilir?"
      },
      {
        "type": "p",
        "text": "Uzun süre parkta kalmış, yürümeyen, ağır kazadan sonra bekleyen ya da kullanım ömrünü tamamlamış otomobilleri durumlarına göre inceliyoruz. Bir tekerleği kilitli, anahtarı kayıp veya aksamı eksik bir araç olduğunu ilk görüşmede belirtin. Bu bilgiler yerinde ekspertizin ve çekici planının hazırlanmasını sağlar."
      },
      {
        "type": "p",
        "text": "Kazalı, pert, yanık, ağır hasarlı, çekme belgeli ve motor arızalı araçlar için de değerlendirme yapıyoruz. [Hurda araç alımı](/arac-alimi/hurda-arac-alimi) sayfamızı inceleyip kayıt durumunu bildiğiniz kadarıyla paylaşabilirsiniz. Evraktaki ifadeyi olduğu gibi aktarmanız yeterlidir."
      },
      {
        "type": "h3",
        "text": "Pert, ağır hasar, çekme ve hurda kaydı ne ifade eder?"
      },
      {
        "type": "ul",
        "items": [
          "Pert, günlük dilde ağır kaza görmüş veya tam hasarlı kabul edilmiş araçlar için kullanılan bir ifadedir.",
          "Ağır hasar, zararın ilgili hasar incelemesinde ağır olarak sınıflandırıldığını belirtir.",
          "Çekme belgesi, aracın trafikten çekildiğini gösteren belge veya kayıt için kullanılan addır.",
          "Hurda belgesi, aracın resmî olarak hurdaya çıkarıldığını gösteren belge için kullanılan addır."
        ]
      },
      {
        "type": "p",
        "text": "Hasar raporu ve tescil kaydı farklı bilgiler verir. Örneğin araç ağır hasar görmüş ve hiç kullanılmıyor olabilir, ancak tescil kaydı devam ediyor olabilir. Elinizdeki belgelerin hangisine baktığınızı söyleyin. Teklif isteyeceğiniz her alıcıya aynı kayıt bilgisini verin."
      },
      {
        "type": "h2",
        "text": "Tekliften teslim ve ödemeye kadar nasıl ilerliyoruz?"
      },
      {
        "type": "ol",
        "items": [
          "Ön değerlendirme isteyin. Fotoğrafları, varsa plaka bilgisiyle model ve yılı, araç konumunu ve elinizdeki kayıt bilgisini gönderin.",
          "Ücretsiz ekspertizi konuşun. Aracın bulunduğu yerde güncel durumunu inceleriz. Anahtarı kimin vereceğini ve aracı kimin göstereceğini söyleyin.",
          "Bedel ve teslim üzerinde anlaşın. Son bedeli, çekiciyle alım ihtiyacını, masrafları ve randevuyu netleştirelim.",
          "Kayıt durumuna uygun işlemi belirleyelim. Tescili devam eden ve devre uygun araçlarda noter işlemi yapılır. Güvenli Ödeme Sistemi kapsamındaki satışlarda bedel devirden önce sisteme aktarılır. Resmî hurda kaydı olan araçlarda teslim yolu ayrıca teyit edilir.",
          "Ödeme ve teslimi tamamlayalım. Noter işlemi tamamlandığında bedel sistem üzerinden satıcıya aktarılır. Farklı bir teslim yolu uygulanacaksa ödeme zamanını ve teslim yerini anlaşma sırasında konuşuruz."
        ]
      },
      {
        "type": "p",
        "text": "Araç henüz resmî olarak hurdaya ayrılmadıysa ve bu işlemi yapmak istiyorsanız, ilgili mevzuat kapsamındaki araçlar için yetkili teslim yeri veya geçici depolama alanı ile bertaraf formu gerekir. Teklif veren kişiyle aracın hangi yola uygun olduğunu ve teslimde hangi işlemin yapılacağını önceden teyit edin."
      },
      {
        "type": "img",
        "src": "/images/blog/antalya-hurda-arac-alim-satim-1.webp",
        "alt": "Hurda araç teslimi için teslim konumunun teyit edilmesi",
        "width": 1200,
        "height": 800
      },
      {
        "type": "h2",
        "text": "Teklifi hangi ayrıntılar etkiler?"
      },
      {
        "type": "p",
        "text": "Marka, model, yıl ve kilometre temel bilgileri oluşturur. Hasarın yeri ve kapsamı, aracın çalışıp çalışmadığı ve kendi tekerlekleriyle hareket edip edemediği değerlendirilir. Motor son dönemde denenmediyse bunu belirtin. Araçtan bir aksam çıkarıldıysa araçla birlikte verilip verilmeyeceğini söyleyin."
      },
      {
        "type": "p",
        "text": "Kayıt durumu ve varsa devri etkileyen bir kayıt da teklifi şekillendirir. Aracı yalnızca fotoğraftan gören kişiyle yerinde inceleyen kişinin teklifini karşılaştırırken, hangi teklifin inceleme sonrası netleştiğini sorun. Aynı fotoğrafları ve güncel araç bilgilerini her alıcıya göndermek farkın hangi koşula dayandığını görmenizi sağlar."
      },
      {
        "type": "h2",
        "text": "Hangi belgeleri hazırlamalısınız?"
      },
      {
        "type": "ul",
        "items": [
          "Ruhsat veya mevcut tescil belgesi. Araç ve kayıt sahibi bilgilerini teyit etmek için.",
          "Kimlik. Resmî işleme katılacak kişinin kullanması için.",
          "Varsa ekspertiz veya hasar raporu. Önceki hasar tespitlerinin değerlendirilmesi için."
        ]
      },
      {
        "type": "p",
        "text": "Aracın resmî hurda kaydını veya çekme durumunu gösteren bir belge varsa ilk görüşmede adını belirtin. Ruhsat sahibi başka yerde yaşıyorsa aracı gösterecek kişiyle satış işlemine katılacak kişiyi ayrı ayrı yazın. Resmî işlem için hangi belgenin gerektiğini o kayda göre teyit edin."
      },
      {
        "type": "h2",
        "text": "Antalya’da teslim yerini nasıl netleştirebilirsiniz?"
      },
      {
        "type": "p",
        "text": "Araç Kepez’in Varsak bölgesinde, örneğin Zeytinlik Mahallesi’ndeki Hurdacılar Sitesi çevresinde bekliyorsa bulunduğu işletmenin giriş konumunu gönderin. Bu adres, aracın şu anda nerede olduğunu göstermek içindir. Resmî hurdaya ayırma için teslim edileceği yerin yetki ve kabul koşullarını ayrıca teyit edin."
      },
      {
        "type": "p",
        "text": "Aksu’daki açık bir avlu ile Döşemealtı’ndaki kapalı otopark için çekici erişimi farklı planlanabilir. Aracın bulunduğu mahalleyi, giriş yüksekliğini ve tekerleklerin hareket durumunu bildiğiniz kadarıyla tarif edin. [Antalya hizmet bölgemizi](/hizmet-bolgeleri/antalya) inceleyip güncel konum için ekspertiz ve teslim uygunluğunu teyit edebilirsiniz."
      },
      {
        "type": "h2",
        "text": "Bireysel alıcı, galeri ve araç alım firmasına ne sormalısınız?"
      },
      {
        "type": "table",
        "header": [
          "Alıcı",
          "Görüşmede sorulacak konu"
        ],
        "rows": [
          [
            "Bireysel alıcı",
            "Bu kayıt durumundaki aracı kabul ediyor mu? Bulunduğu adresten teslim alabiliyor mu?"
          ],
          [
            "Galeri",
            "Ekspertizi aracın mevcut yerinde yapabiliyor mu? Teklif hangi incelemeden sonra kesinleşiyor?"
          ],
          [
            "Araç alım firması",
            "Çekiciyi kim ayarlıyor? Uygulanabilen noter masrafı ile ödeme ve teslim adımları nasıl ilerliyor?"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Hasarlı Araç Alan ile ücretsiz ekspertizi ve çekici planını aynı görüşmede yapabilirsiniz. Alım gerçekleştiğinde çekici masrafını, noter devri uygulanan satışlarda noter masrafını biz karşılıyoruz. Tamamlanan noter satışlarında ödeme aynı gün sonuçlanır."
      },
      {
        "type": "p",
        "text": "Örneğin bir alıcı aracı Varsak’taki servisten almayı kabul ediyor, diğeri aracı kendi adresine götürmenizi istiyor. Son teklifi değerlendirirken taşımanın kime ait olduğunu, ödemenin ne zaman yapılacağını ve kayıt durumunun kabul edilip edilmediğini aynı görüşmede teyit edin."
      },
      {
        "type": "h3",
        "text": "Teklifleri karşılaştırırken aynı kayıt bilgisini kullanın"
      },
      {
        "type": "p",
        "text": "Aracın kaydını ilk alıcıya “çekme belgeli” diye aktarmış, sonradan elinizdeki belgenin bir hasar raporu olduğunu fark etmiş olabilirsiniz. Görüştüğünüz kişilere aynı güncel bilgiyi gönderin. Her birine, elinizdeki belgenin işlemi başlatmaya yeterli olup olmadığını ve hangi teyidi beklediklerini sorun."
      },
      {
        "type": "p",
        "text": "Bir teklifte çekici masrafı ayrıca konuşuluyorsa elinize geçecek bedeli yazılı teyit edin. Kayıt durumuna göre aracı farklı bir adrese teslim etmeniz istenirse, aracın orada hangi sıfatla kabul edileceğini ve ödeme koşulunu öğrenin. Böylece alıcıların teklifini aynı araç ve aynı teslim koşulları üzerinden değerlendirebilirsiniz."
      },
      {
        "type": "p",
        "text": "Teslim görüşmesinde aracın üzerinde kalan aksamı da tarif edin. Örneğin serviste çıkarılan bir parça araçla birlikte verilecekse bunu teklif verenlere aynı şekilde bildirin. Teklifin mevcut hâliyle araç için mi yoksa teslimde yanında bulunacak aksamla birlikte mi geçerli olduğunu sorun. Belge, bedel ve taşıma şartlarını aynı görüşmede teyit ettiğinizde teslim günü hangi koşullar üzerinden anlaştığınızı kolayca kontrol edebilirsiniz."
      },
      {
        "type": "p",
        "text": "Aracınızın fotoğraflarını, varsa plakasını ve modelini WhatsApp’tan Hasarlı Araç Alan’a gönderin. İsterseniz telefonla aracın Antalya’daki konumunu ve hangi belgenin elinizde olduğunu anlatıp teklif alın."
      }
    ],
    "faqs": [
      {
        "q": "Aracımı çalıştırmadan teklif alabilir miyim?",
        "a": "Evet. Fotoğrafları, mevcut konumu ve aracın hareket durumunu gönderin. İncelemeyi olduğu yerde planlayabiliriz."
      },
      {
        "q": "Çekme belgesi olan araca teklif istenir mi?",
        "a": "Elinizdeki belgeyi belirterek ön değerlendirme isteyebilirsiniz. Kayıt durumuna uygun işlem ve teslim koşullarını görüşmede teyit edelim."
      },
      {
        "q": "Resmî hurda kaydı varsa çekici gelmeden neyi netleştireyim?",
        "a": "Aracın hangi adreste ve hangi belgeyle teslim edilebileceğini öğrenin. Uygulanacak teslim yoluna göre ödeme zamanı ve randevuyu konuşun."
      },
      {
        "q": "Teklifin son bedel olduğunu nasıl anlarım?",
        "a": "Bedelin yerinde ekspertizden sonra kesinleşip kesinleşmediğini sorun. Taşıma masrafını, teslim adresini ve ödemenin hangi aşamada yapılacağını ayrıca teyit edin."
      }
    ],
    "sample": false
  },
  {
    "slug": "hurda-arac-alan",
    "title": "Hurda Araç Alan",
    "seoTitle": "Hurda Araç Alan | Alıcıları Karşılaştırma ve Satış Rehberi",
    "excerpt": "Hurda araç alan firmaları belge, çekici ve ödeme koşullarına göre karşılaştırın. Aracınız için ücretsiz yerinde ekspertiz isteyin ve satış sürecini görüşün.",
    "metaDescription": "Hurda araç alan firmaları belge, çekici ve ödeme koşullarına göre karşılaştırın. Aracınız için ücretsiz yerinde ekspertiz isteyin ve satış sürecini görüşün.",
    "metaKeywords": "hurda araç alan, hurda araç alan yerler, hurda araç alımı, hurda araç alan firmalar, çekme belgeli araç alımı",
    "category": "Hurda ve Çekme Belgeli",
    "date": "2026-11-15",
    "readingMinutes": 5,
    "image": "/images/blog/hurda-arac-alan-kapak.webp",
    "imageAlt": "Servis avlusunda bekleyen yıpranmış hurda sedan",
    "body": [
      {
        "type": "p",
        "text": "Hurda araç alan bir yer ararken duyduğunuz bedeli aracın kayıt durumu, çekici ve teslim şartlarıyla birlikte değerlendirin. Kullanım dışı kalmış bir otomobilin tescili devam ediyor olabilir. Resmî hurda kaydı varsa uygulanacak işlem yolunu ve kabul koşullarını önce teyit etmek gerekir."
      },
      {
        "type": "p",
        "text": "Hasarlı Araç Alan olarak fotoğraf, konum ve mevcut belge bilgisiyle değerlendirmeye başlıyoruz. Bu rehber, bireysel alıcıdan, galeriden veya araç alım firmasından teklif istediğinizde hangi soruları sorabileceğinizi gösteriyor. Bedeli kabul etmeden önce araç yerinden alındığında hangi işlerin kime ait olacağını öğrenebilirsiniz."
      },
      {
        "type": "h2",
        "text": "Hurda araç alan işletmeler hangi araçları değerlendirir?"
      },
      {
        "type": "p",
        "text": "Uzun süredir çalışmayan, ağır darbe sonrasında hareket ettirilemeyen veya kullanım ömrünü tamamlamış araçlara bakıyoruz. Aracın günlük dilde hurda diye anılması, kayıt durumunu tek başına göstermez. Araç yerinde uzun süredir bekliyorsa bilinen son durumunu aktarın ve elinizdeki belgeyi tanımlayın."
      },
      {
        "type": "p",
        "text": "Kazalı, pert, yanık, ağır hasarlı, çekme belgeli ve motor arızalı araçları da mevcut durumuna göre değerlendiriyoruz. [Hurda araç alımı](/arac-alimi/hurda-arac-alimi) sayfamızdan hizmetin kapsamını inceleyebilir, hareket veya erişim sorunu varsa görüşmede belirtebilirsiniz."
      },
      {
        "type": "h3",
        "text": "Belgede ve raporda geçen ifadeler"
      },
      {
        "type": "ul",
        "items": [
          "Pert, günlük dilde ağır biçimde zarar görmüş veya tam hasarlı olarak değerlendirilen araçlar için kullanılan bir ifadedir.",
          "Ağır hasar, araçtaki zararın ilgili hasar incelemesinde ağır olarak sınıflandırıldığını ifade eder.",
          "Çekme belgesi, aracın trafikten çekildiğini gösteren belge veya kayıt için kullanılan addır.",
          "Hurda belgesi, aracın resmî olarak hurdaya çıkarıldığını gösteren belge için kullanılan addır."
        ]
      },
      {
        "type": "p",
        "text": "Hasar raporunda bir tespit, tescil belgesinde de ayrı bir kayıt bulunabilir. Alıcıyla konuşurken her birinde yazan durumu ayrı aktarın. Böylece teklif veren kişi hangi incelemeyi yapacağını ve teslim öncesinde neyi teyit edeceğini belirleyebilir."
      },
      {
        "type": "h2",
        "text": "Tekliften teslim ve ödemeye kadar nasıl ilerlenir?"
      },
      {
        "type": "ol",
        "items": [
          "İlk bilgileri gönderin. Aracın fotoğrafları, varsa plakası, modeli, yılı ve bulunduğu yerle ön teklif isteyin.",
          "Ücretsiz ekspertizi planlayın. Araç olduğu yerde incelenir. Anahtarın kimde olduğunu ve aracı kimin göstereceğini belirtin.",
          "Bedel ve şartlarda anlaşın. Son bedeli, çekiciyi kimin ayarlayacağını, nereden teslim alınacağını ve masrafları konuşun.",
          "Belgeye uygun işlemi belirleyin. Tescili devam eden ve devre uygun araçlarda noter satışı yapılır. Güvenli Ödeme Sistemi kapsamındaki işlemlerde bedel devirden önce sisteme aktarılır.",
          "Ödeme ve teslimi tamamlayın. Noter devri tamamlanınca sistemdeki bedel satıcıya aktarılır. Resmî hurda kaydı varsa teslim yolu ile ödemenin zamanı araç özelinde teyit edilir."
        ]
      },
      {
        "type": "p",
        "text": "Hurdaya ayırma işlemi henüz tamamlanmadıysa, ilgili araçlar için yetkili teslim yeri ve bertaraf formu gerekebilir. Alıcının aracı hangi koşullarda kabul edebildiğini, teslim yerini ve hangi belgenin düzenleneceğini çekici randevusundan önce öğrenin."
      },
      {
        "type": "img",
        "src": "/images/blog/hurda-arac-alan-1.webp",
        "alt": "Hurda aracın sanayide incelenmesi",
        "width": 1200,
        "height": 800
      },
      {
        "type": "h2",
        "text": "Teklif bedelini neler etkiler?"
      },
      {
        "type": "p",
        "text": "Marka, model, yıl ve bilinen kilometreye bakılır. Sonrasında hasarın yeri ve kapsamı, aracın çalışıp çalışmadığı ve kendi tekerlekleri üzerinde hareket edip edemediği değerlendirilir. Örneğin uzun süre parkta bekleyen bir araç ile ağır darbe sonrası birkaç bölümü sökülmüş bir aracın incelemesi farklı ayrıntılara dayanabilir."
      },
      {
        "type": "p",
        "text": "Evrak, taşıma ve teslim koşulları da görüşmenin parçasıdır. Tekerleklerden biri dönmüyorsa veya araç bir alt katta duruyorsa çekicinin nasıl yanaşacağı önceden planlanmalıdır. Alıcıdan bedel ile varsa taşıma masrafını ayrı ifade etmesini isteyin. Böylece teklifleri elinize geçecek bedel üzerinden karşılaştırabilirsiniz."
      },
      {
        "type": "p",
        "text": "İlk fotoğraflar gönderildikten sonra aracın yeri veya durumu değişirse teklif verenlere aynı güncel bilgiyi iletin. Birisi aracı fotoğrafla, diğeri yerinde gördüyse değerlendirme kapsamını sorun. Yerinde inceleme sonrası değişen bedelin hangi tespite dayandığını öğrenin."
      },
      {
        "type": "h2",
        "text": "Hangi belgeler elinizde olsun?"
      },
      {
        "type": "ul",
        "items": [
          "Ruhsat veya mevcut tescil belgesi. Araç ve kayıt sahibi bilgilerini doğrulamak için.",
          "Kimlik. Resmî işlem aşamasında işlem yapacak kişi için.",
          "Varsa ekspertiz veya hasar raporu. Önceden tespit edilen hasarı incelemek için."
        ]
      },
      {
        "type": "p",
        "text": "Mevcut çekme veya hurda kaydını, varsa devir kısıtını ve aracın kimin adına olduğunu ilk görüşmede söyleyin. Aracı teslim edecek kişiyle kayıt sahibi farklıysa her ikisinin sürece nasıl katılacağını öğrenin. Ön teklif için araç bilgileri ve fotoğraflar yeterli bir başlangıçtır."
      },
      {
        "type": "h2",
        "text": "Bireysel alıcı, galeri ve araç alım firması nasıl karşılaştırılır?"
      },
      {
        "type": "table",
        "header": [
          "Alıcı türü",
          "İlk görüşmede sorulacak konu"
        ],
        "rows": [
          [
            "Bireysel alıcı",
            "Aracı mevcut durumuyla değerlendirebiliyor mu? Yerinde inceleme ve taşıma koşulları nedir?"
          ],
          [
            "Galeri",
            "Bu kayıt ve hasar durumundaki araca teklif veriyor mu? İnceleme mevcut adreste yapılabiliyor mu?"
          ],
          [
            "Araç alım firması",
            "Ekspertiz, çekici, belge ve ödeme adımlarından hangilerini üstleniyor? Hangi şartlar teklife dahil?"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Örneğin bir teklif aracı servisten teslim almayı içerirken başka bir teklif aracı sizin götürmenizi gerektirebilir. Araç çalışmıyorsa bu ayrıntı teslim planını ve elinize geçecek bedeli etkiler. Karar vermeden önce kimin, nereye ve hangi koşullarda geleceğini sorun."
      },
      {
        "type": "p",
        "text": "Aracınız başka bir şehirdeyse [hizmet bölgelerimizi](/hizmet-bolgeleri) inceleyebilir ve açık konumu göndererek o adresteki uygunluğu teyit edebilirsiniz. Hasarlı Araç Alan ile ücretsiz ekspertiz ve taşıma planını aynı görüşmede yapabilirsiniz. Alım gerçekleştiğinde çekici masrafını, noter devri uygulanan satışlarda noter masrafını üstleniyoruz. Noter işlemleri tamamlanan satışlarda ödeme aynı gün sonuçlanır."
      },
      {
        "type": "h3",
        "text": "Teklifi kabul etmeden önce hangi şartları yazılı teyit edebilirsiniz?"
      },
      {
        "type": "p",
        "text": "Alıcıya aracın mevcut kaydıyla hangi işlemi yapabileceğini ve bu işlemde sizden hangi belgeyi beklediğini sorun. Ardından teklif bedelini, taşıma masrafını, teslim adresini ve ödeme anını tek görüşmede yazılı olarak teyit edin. Belgeniz incelenmeden kesinleşmeyen bir adım varsa hangi bilgiyi beklediklerini öğrenin."
      },
      {
        "type": "p",
        "text": "Mesela galeriden fiyat aldığınızda araç açık otoparktaydı, sonra kapalı bir garaja taşındı. Aracı oradan almak randevu veya erişim planını değiştirebilir. Yeni adresi her alıcıya iletin. Aracı kimin çıkaracağını ve yeni adresten teslimin önceki teklife dahil olup olmadığını öğrendiğinizde bedelleri aynı şartlarla değerlendirebilirsiniz."
      },
      {
        "type": "p",
        "text": "Aynı araç için farklı tutarlar duyduğunuzda ödeme koşulunu da gözden geçirin. Bir alıcı ilk bedeli fotoğrafa dayanarak söyleyebilir, diğeri yerinde gördükten sonra bedeli kesinleştirebilir. Hangi teklifte inceleme tamamlandı, hangisinde bedel hâlâ değişebilir? Bu soruya verdiğiniz cevap, iki teklifi hangi aşamada karşılaştırabileceğinizi gösterir."
      },
      {
        "type": "p",
        "text": "Alıcı araç durumunu farklı anlamışsa karşılaştırmadan önce kısa bir düzeltme gönderin. Örneğin araçta çekme kaydı olduğunu söylemiş, sonra belgenin resmî hurdaya ayırmayı gösterdiğini görmüş olabilirsiniz. Güncel bilgiyi paylaşıp teslim koşulunu yeniden sorun."
      },
      {
        "type": "p",
        "text": "Hasarlı Araç Alan’dan teklif almak için aracınızın fotoğraflarını, varsa plakasını ve modelini WhatsApp’tan gönderin. İsterseniz telefonla aracın konumunu ve mevcut belge durumunu anlatıp yerinde değerlendirme isteyin."
      }
    ],
    "faqs": [
      {
        "q": "Aracım hareket etmiyor. Yine teklif alabilir miyim?",
        "a": "Evet. Güncel konumu ve aracı kimin gösterebileceğini yazın. Tekerleklerin durumunu biliyorsanız bunu da ekleyerek ekspertiz ve taşıma planını görüşebilirsiniz."
      },
      {
        "q": "Çekme belgesiyle hurda belgesi aynı işlem için mi kullanılır?",
        "a": "Bu belgeler farklı kayıt durumlarını gösterir. Elinizdeki belgenin adını ilk görüşmede paylaşın ve o kayıt için uygulanacak satış veya teslim yolunu teyit edin."
      },
      {
        "q": "Araç üzerinde rehin varsa nasıl ilerlemeliyim?",
        "a": "Rehin bilgisini teklif isterken bildirin. Devir uygunluğunu netleştirdikten sonra noter ve teslim planını konuşun."
      },
      {
        "q": "Teklifleri aynı koşullarla nasıl karşılaştırabilirim?",
        "a": "Her alıcıya aynı araç bilgilerini ve güncel fotoğrafları gönderin. Son bedeli, masrafları kimin karşılayacağını ve ödemenin hangi işlem tamamlanınca yapılacağını ayrı ayrı sorun."
      }
    ],
    "sample": false
  },
  {
    "slug": "trabzon-hurda-arac-alimi",
    "title": "Trabzon Hurda Araç Alımı Rehberi",
    "seoTitle": "Trabzon Hurda Araç Alımı Rehberi | Belgeler ve Teslim",
    "excerpt": "Trabzon hurda araç alımı için belge durumunuza uygun teslim yolunu öğrenin. Ücretsiz ekspertiz isteyin, teklif, çekici ve ödeme adımlarını önceden konuşun.",
    "metaDescription": "Trabzon hurda araç alımı için belge durumunuza uygun teslim yolunu öğrenin. Ücretsiz ekspertiz isteyin, teklif, çekici ve ödeme adımlarını önceden konuşun.",
    "metaKeywords": "trabzon hurda araç alımı, hurda araç alan, hurda araç alımı, trabzon hasarlı araç alımı, çekme belgeli araç alımı",
    "category": "Hurda ve Çekme Belgeli",
    "date": "2026-11-14",
    "readingMinutes": 5,
    "image": "/images/blog/trabzon-hurda-arac-alimi-kapak.webp",
    "imageAlt": "Trabzon’da çekici yanında bekleyen hurda sedan",
    "body": [
      {
        "type": "p",
        "text": "Trabzon hurda araç alımı için ilk adım, aracın fiziksel durumunu ve kayıt durumunu birlikte öğrenmektir. Uzun süredir kullanılmayan bir otomobil, kaza sonrası bekleyen bir araç ve resmî olarak hurdaya çıkarılmış bir araç için uygulanacak teslim işlemi değişebilir."
      },
      {
        "type": "p",
        "text": "Hasarlı Araç Alan olarak önce fotoğraf, konum ve mevcut belge bilgisiyle değerlendirmeye başlıyoruz. Aracınızı kime göstereceğinizi, hangi bilgilerin teklifi etkilediğini ve teslimden önce hangi adımı teyit etmeniz gerektiğini bu bilgiler üzerinden birlikte belirleyebiliriz."
      },
      {
        "type": "h2",
        "text": "Trabzon hurda araç alımı hangi araçları kapsar?"
      },
      {
        "type": "p",
        "text": "Kullanım ömrünü tamamlamış, çalışmayan veya ağır hasar nedeniyle uzun süre aynı yerde bekleyen araçlar için değerlendirme isteyebilirsiniz. Araçta resmî hurda kaydı olup olmadığını biliyorsanız belirtin. Yalnızca hasar raporu varsa raporda ne yazdığını söyleyin ve mevcut ruhsatı hazır tutun."
      },
      {
        "type": "p",
        "text": "Kazalı, pert, yanık, ağır hasarlı, çekme belgeli ve motor arızalı araçları da belgesine göre değerlendiriyoruz. Aracın hangi gruba girdiğinden emin değilseniz gördüğünüz hasarı ve aracın nasıl bir yerde durduğunu anlatmanız yeterli. Hizmetin kapsamını [hurda araç alımı](/arac-alimi/hurda-arac-alimi) sayfamızda inceleyebilirsiniz."
      },
      {
        "type": "h2",
        "text": "Belgedeki ifadeler ne anlama gelir?"
      },
      {
        "type": "ul",
        "items": [
          "Pert, günlük dilde ağır hasar görmüş veya tam hasarlı olduğu söylenen araçlar için kullanılan bir ifadedir.",
          "Ağır hasar, hasarın ilgili incelemede ağır hasar olarak sınıflandırıldığını ifade eder.",
          "Çekme belgesi, aracın trafikten çekildiğini gösteren belge veya kayıttır.",
          "Hurda belgesi, aracın resmî olarak hurdaya çıkarıldığını gösteren belge için kullanılan addır."
        ]
      },
      {
        "type": "p",
        "text": "Belgedeki tam ifadeyi bilmek önemlidir. Araç uzun süre çalışmadığı için günlük dilde “hurda” olarak anılıyor olabilir. Tescil kaydında hurdaya çıkarıldığı belirtiliyorsa bu durumu ilk görüşmede iletin. Resmî hurdaya ayırma yapılacak kapsamdaki araçlar için yetkili teslim yeri ve bertaraf formu gerekebilir."
      },
      {
        "type": "img",
        "src": "/images/blog/trabzon-hurda-arac-alimi-1.webp",
        "alt": "Hurda araç teslimi için anahtar ve evrak dosyası",
        "width": 1200,
        "height": 800
      },
      {
        "type": "h2",
        "text": "Teklif ve teslim süreci nasıl ilerler?"
      },
      {
        "type": "ol",
        "items": [
          "Ön değerlendirmeyi başlatın. Plaka varsa plakayı, marka ve modeli, yılı, fotoğrafları ve aracın bulunduğu mahalleyi paylaşın. Kayıt durumunu da aynı görüşmede bildirin.",
          "Ücretsiz ekspertizi planlayın. Aracı yerinde görebileceğimiz zamanı belirleyelim. Hasarın yeri, hareket durumu ve eksik aksam gibi koşulları inceleyelim.",
          "Bedel ve teslim koşullarını netleştirin. Ekspertizden sonra teklifimizi, masrafları ve teslim adresini konuşuyoruz. Araç başka birinin sahasındaysa teslim sırasında kimin hazır bulunacağını belirtin.",
          "Uygun resmî işlemi belirleyin. Tescili devam eden ve devre uygun araçlarda işlem noter üzerinden yürütülür. Güvenli Ödeme Sistemi kapsamındaki işlemlerde bedel devirden önce sisteme yatırılır. Resmî hurda kaydı olan araçlarda önce uygulanacak teslim ve belge adımlarını teyit ediyoruz.",
          "Ödeme ve teslimi tamamlayın. İşlemleri tamamlanan noter satışlarında ödeme aynı gün yapılır. Farklı bir teslim yolu uygulanacaksa ödeme koşulları ile aracın ne zaman ve nereden alınacağını anlaşmadan önce konuşalım."
        ]
      },
      {
        "type": "h2",
        "text": "Teklif hangi bilgilere dayanır?"
      },
      {
        "type": "p",
        "text": "Marka, model, yıl ve kilometre aracın temel bilgilerini verir. Ardından hasarın yerine ve ne kadar yayıldığına bakılır. Bir taraftaki kaporta hasarı ile gövdenin birden fazla bölümünde görülen hasar, aynı marka ve yıldaki araçlarda farklı değerlendirmeye yol açabilir."
      },
      {
        "type": "p",
        "text": "Aracın motoru çalışıyor mu, kendi tekerlekleri üzerinde hareket edebiliyor mu? Bu bilgileri ayrı paylaşın. Örneğin araç kaza sonrası çalıştırılmadıysa çalışma durumunun bilinmediğini söyleyin. Tekerlek, direksiyon ya da aracın bulunduğu yerle ilgili erişim sorunu varsa bunu da ekleyin."
      },
      {
        "type": "p",
        "text": "Evrak ve araç bütünlüğü de değerlendirmeye girer. Ruhsat kaydını, varsa hurdaya çıkarma bilgisini ve aracın hangi durumda teslim edilebileceğini baştan bildirin. Fotoğraflarda görünen ana aksam ekspertizden önce söküldüyse, teslimde araçla birlikte olup olmayacağını belirtin."
      },
      {
        "type": "h2",
        "text": "Hangi belgeler elinizde olsun?"
      },
      {
        "type": "ul",
        "items": [
          "Ruhsat veya mevcut tescil belgesi. Araç ve kayıt sahibinin bilgilerinin teyidi için.",
          "Kimlik. İşleme katılacak kişinin resmî işlem aşamasında kullanması için.",
          "Varsa ekspertiz veya hasar raporu. Hasar tespitlerinin incelemeye dahil edilmesi için."
        ]
      },
      {
        "type": "p",
        "text": "Resmî hurda kaydıyla ilgili elinizde bir belge bulunuyorsa bunu görüşmede söyleyin. Siz aracın yanında olsanız da ruhsat sahibi başka bir yerde olabilir. Aracı kimin göstereceğini ve resmî işlemi kimin takip edeceğini baştan ayırmak, teslim randevusunu doğru planlamayı sağlar."
      },
      {
        "type": "h2",
        "text": "Trabzon’da araç teslimi için hangi konumu paylaşmalısınız?"
      },
      {
        "type": "p",
        "text": "Ortahisar’daki Değirmendere ve Sanayi Mahallesi çevresinde bekleyen araç için iş yerinin girişini ve açık konumu yazın. Araç dükkân önünde, girişten içeride veya bir arka avludaysa bunu belirtin. Araç başka bir ilçeye taşındıysa eski servis adresi yerine son konumu gönderin."
      },
      {
        "type": "p",
        "text": "Akçaabat’ta bir sokakta veya Yomra’da kapalı otoparkta duran araç için eğim, kapı yüksekliği ve çekicinin dönüş alanı gibi bildiğiniz ayrıntılar işe yarar. Arsin gibi başka bir ilçedeyse araca kimlerin erişebildiğini de ekleyin. [Araç alım bölgelerimizi](/hizmet-bolgeleri) inceleyin ve adresi paylaşarak o konumda hizmet uygunluğunu birlikte teyit edin."
      },
      {
        "type": "h2",
        "text": "Bireysel alıcı, galeri ve alım firması nasıl karşılaştırılır?"
      },
      {
        "type": "p",
        "text": "Bireysel alıcı belirli bir modelle ilgilenebilir. Galeri, kendi alım ölçütlerine ve aracın durumuna göre teklif verebilir. Araç alım firması ekspertizi, belge kontrolünü ve taşıma planını aynı görüşmede ele alabilir. Her birine önce kayıt durumunu kabul edip etmediğini ve aracı nerede inceleyeceğini sorun."
      },
      {
        "type": "p",
        "text": "Bizimle ücretsiz ekspertiz ve çekici planını aynı görüşmede başlatabilirsiniz. Alım gerçekleştiğinde çekici masrafını biz karşılarız. Noter devri uygulanabilen satışlarda noter masrafını da üstleniriz. Böylece teklifi değerlendirirken aracı kimin alacağını ve masrafları kimin karşılayacağını bilirsiniz."
      },
      {
        "type": "h2",
        "text": "Alıcıyla anlaşmadan önce hangi koşulları teyit etmelisiniz?"
      },
      {
        "type": "p",
        "text": "İlk olarak alıcıya aracın elinizdeki kaydını söyleyin ve hangi teslim yöntemini önerdiğini sorun. Araç hâlâ tescilliyse kayıt sahibi ve uygulanacak işlem konuşulur. Hurdaya çıkarma işlemi tamamlanmışsa alıcının hangi belgeyi esas aldığını ve aracın hangi koşulla teslim edileceğini öğrenin. Bir teslim noktasının uygunluğunu teyit etmek gerekiyorsa bunu çekici randevusundan önce yapın."
      },
      {
        "type": "p",
        "text": "Sonra teklif ve teslimi aynı görüşmede özetleyin. Bedel ekspertizden önce mi konuşuldu, aracı kim alacak, ödeme hangi aşamada yapılacak ve anahtarı kim teslim edecek? Birden fazla alıcıyla görüştüyseniz cevapları ayrı ayrı not edin. Örneğin bir alıcı yalnızca fotoğraftan ön teklif verdiyse, ekspertiz yapmış başka bir alıcıyla kıyaslarken değerlendirme aşamasını da hesaba katın."
      },
      {
        "type": "p",
        "text": "Araç Değirmendere’de bir iş yerinde duruyorsa iş yeriyle teslim saatini baştan konuşun. Arsin’de bir sahadaysa aracın arka kapıdan mı ana girişten mi alınacağını öğrenin. Basit bir konum ve erişim teyidi, farklı kişilerin farklı teslim noktalarına gitmesini önler."
      },
      {
        "type": "p",
        "text": "Aracın genel görünümünü ve hasarını gösteren fotoğrafları, varsa plaka ve model bilgisiyle WhatsApp’tan gönderin. Dilerseniz telefonla Trabzon’daki konumunu ve elinizdeki kayıt durumunu anlatarak Hasarlı Araç Alan’dan teklif isteyin."
      }
    ],
    "faqs": [
      {
        "q": "Hurda belgesi ile çekme belgesi aynı işlemi mi gösterir?",
        "a": "Çekme belgesi aracın trafikten çekildiğini, hurda belgesi resmî olarak hurdaya çıkarıldığını gösterir. Elinizdeki kayıt hangisiyse görüşmede onu belirtin. Teslim ve işlem aşamasını buna göre belirleyelim."
      },
      {
        "q": "Rehin bilgisi görüyorsam yine de teklif isteyebilir miyim?",
        "a": "Evet, aracı değerlendirirken rehin bilgisini de bildirin. Bir teslim veya devir randevusu oluşturmadan önce kaydın yapılacak işleme etkisini noterde teyit edin."
      },
      {
        "q": "Aracım yokuşta veya dar bir girişteyse ne yapmalıyım?",
        "a": "Aracın ve girişin fotoğrafını güvenli bir noktadan çekip konumla birlikte paylaşın. Çekici erişimi ve taşıma planı hakkında bu bilgiler üzerinden görüşebiliriz."
      },
      {
        "q": "Araç Trabzon’da, ben başka şehirdeyim. Nasıl başlayabilirim?",
        "a": "İlçe, mahalle, güncel fotoğraflar ve aracı kimin gösterebileceğiyle başlayın. Evrak ve resmî işlem için kimin hazır bulunacağını ayrıca konuşalım."
      }
    ],
    "sample": false
  },
  {
    "slug": "hasarli-arac-alanlar",
    "title": "Hasarlı Araç Alanlar Kimler ve Satış Nasıl İlerler?",
    "excerpt": "Hasarlı araç alanlar kimler, hangi alıcı aracınıza uygun? Bireysel alıcıları, galerileri ve alım firmalarını karşılaştırın, ücretsiz ekspertiz isteyin.",
    "metaDescription": "Hasarlı araç alanlar kimler, hangi alıcı aracınıza uygun? Bireysel alıcıları, galerileri ve alım firmalarını karşılaştırın, ücretsiz ekspertiz isteyin.",
    "metaKeywords": "hasarlı araç alanlar, hasarlı araç alan firmalar, hasarlı araç alan yerler, hasarlı aracımı satmak istiyorum",
    "category": "Hasarlı Araç",
    "date": "2026-11-13",
    "readingMinutes": 5,
    "image": "/images/blog/hasarli-arac-alanlar-kapak.webp",
    "imageAlt": "Hasarlı aracın ekspertiz için incelenmesi",
    "body": [
      {
        "type": "p",
        "text": "Hasarlı araç alanlar arasında bireysel alıcılar, galeriler ve araç alım firmaları bulunur. Aracınızı satmaya hazırlanırken kimin aracın mevcut durumuyla ilgilendiğini, incelemeyi nerede yapacağını ve çekici ihtiyacı varsa teslimi nasıl düzenleyeceğini öğrenmek kararınızı kolaylaştırır."
      },
      {
        "type": "p",
        "text": "Hasarlı Araç Alan olarak aracı, hasarı ve evrak durumuyla birlikte inceliyoruz. Aşağıda alıcı seçeneklerini, ruhsat ve hasar belgelerinde karşılaşabileceğiniz ifadeleri ve tekliften ödemeye kadar bizimle satışın nasıl ilerlediğini bulabilirsiniz."
      },
      {
        "type": "h2",
        "text": "Hasarlı araç alanlar arasında hangi seçenekler var?"
      },
      {
        "type": "p",
        "text": "Bireysel alıcı, belirli bir marka veya modelle ilgilenebilir. Görüşmede aracın bulunduğu yere gelip gelemeyeceğini ve hareket etmeyen araç için teslimi nasıl planladığını sorun. Alıcı aracın fotoğraflarını gördükten sonra bir inceleme ayarlamak isteyebilir."
      },
      {
        "type": "p",
        "text": "Galeri, aracın durumuna ve kendi alım ölçütlerine göre karar verir. İlk görüşmede hasarın nerede olduğunu ve aracın çalışıp çalışmadığını söyleyin. Aracı görmeden değerlendirme yapıp yapamayacağını ve ekspertiz için aracın bulunduğu yere gelip gelemeyeceğini öğrenin."
      },
      {
        "type": "p",
        "text": "Araç alım firması, hasarlı araç incelemesini ve teslim planını birlikte ele alabilir. Hangi araç ve belge durumlarını değerlendirdiğini, noter masrafını ve çekici ihtiyacını nasıl karşıladığını sorun. Hasarlı Araç Alan olarak ücretsiz ekspertizden noter ve çekici planına kadar bu adımları tek görüşmede başlatabiliyoruz."
      },
      {
        "type": "h2",
        "text": "Hangi hasarlı araçları değerlendiriyoruz?"
      },
      {
        "type": "p",
        "text": "Kaporta darbesi olan, önü veya arkası hasarlı, birden fazla noktası etkilenmiş ve kaza sonrası çalışmayan araçları inceliyoruz. Hasarı tarif ederken aracın hangi tarafının etkilendiğini ve o anda hareket edip edemediğini paylaşabilirsiniz. Varsa ekspertiz raporundaki tespitler de aracın durumunu anlamamıza yardımcı olur."
      },
      {
        "type": "p",
        "text": "Kazalı, pert, hurda, yanık, ağır hasarlı, çekme belgeli ve motor arızalı araçları da evrak ve işlem uygunluğuna göre değerlendiriyoruz. [Hasarlı araç alımı](/arac-alimi/hasarli-arac-alimi) sayfamızda hizmeti inceleyebilir, ilk görüşmede aracın elinizdeki belgelerde nasıl tanımlandığını bize bildirebilirsiniz."
      },
      {
        "type": "h2",
        "text": "Pert, ağır hasar ve belge adları neyi ifade eder?"
      },
      {
        "type": "ul",
        "items": [
          "Pert, günlük dilde ağır bir kaza geçirmiş ya da tam hasarlı olduğu belirtilen araçlar için kullanılan bir ifadedir.",
          "Ağır hasar, ilgili değerlendirmede aracın ağır hasarlı olarak sınıflandırıldığını gösteren bir tespittir.",
          "Çekme belgesi, aracın trafikten çekildiğini gösteren kayda veya belgeye verilen yaygın addır.",
          "Hurda belgesi, aracın hurdaya ayrıldığını gösteren belgedir."
        ]
      },
      {
        "type": "p",
        "text": "Görüşmede kullandığınız ifade ile belgede yazan durum farklı olabilir. Örneğin bir araç hakkında günlük dilde “pert” denmişse, elinizdeki belge veya raporda hangi tanımın yer aldığını kontrol edin. Teklifi ve sonraki işlemleri mevcut evrak üzerinden değerlendirelim."
      },
      {
        "type": "img",
        "src": "/images/blog/hasarli-arac-alanlar-1.webp",
        "alt": "Hasarlı aracın satışı için alıcıyla birlikte değerlendirilmesi",
        "width": 1200,
        "height": 800
      },
      {
        "type": "h2",
        "text": "Bizimle tekliften ödemeye satış nasıl ilerler?"
      },
      {
        "type": "ol",
        "items": [
          "Ön teklif alın. Aracın fotoğraflarını, plakasını, marka ve modelini, bulunduğu yeri ve çalışır durumunu paylaşın. İlk değerlendirmeyi bu bilgilerle yapıyoruz.",
          "Ücretsiz ekspertizi planlayın. Aracı bulunduğu yerde inceleyebileceğimiz zamanı ve erişimi konuşuyoruz. Hasarı ve araçla ilgili bilgileri yerinde değerlendiriyoruz.",
          "Bedel ve teslim üzerinde anlaşın. Ekspertiz sonrasında teklifimizi ve teslim planını konuşuyoruz. Aracın çekiciyle alınması gerekiyorsa nereden alınacağını belirliyoruz.",
          "Noter işlemini tamamlayın. Aracın evrakı devre uygunsa noter satışını gerçekleştiriyoruz. Güvenli Ödeme Sistemi kapsamındaki satışlarda ödeme kaydı ve bedelin sisteme aktarılması noter devrinden önce yapılır.",
          "Ödemeyi alın ve aracı teslim edin. Noter devri tamamlandığında sistem satış bedelini satıcıya aktarır. Anahtar ve aracın teslimini görüşmede kararlaştırdığımız plana göre tamamlıyoruz."
        ]
      },
      {
        "type": "p",
        "text": "Araç başka bir ildeyse [araç alım bölgelerimizi](/hizmet-bolgeleri) inceleyin ve aracın bulunduğu ilçeyi bize bildirin. Servis, otopark veya konut gibi bulunduğu yerin türünü de belirtmeniz, inceleme ve teslimin aynı konum üzerinden planlanmasına yardımcı olur."
      },
      {
        "type": "h2",
        "text": "Teklifleri farklılaştıran araç bilgileri nelerdir?"
      },
      {
        "type": "p",
        "text": "Marka, model, yıl ve kilometre, hasar incelenmeden önce aracın temel özelliklerini ortaya koyar. Hasarın yeri ve büyüklüğü ikinci aşamada değerlendirilir. Örneğin benzer yaştaki iki araçtan birinin yalnızca yan bölgesi, diğerinin hem önü hem yanı hasarlıysa inceleme bulguları değişebilir."
      },
      {
        "type": "p",
        "text": "Aracın çalışması ve kendi başına hareket etmesi de teklif açısından önemlidir. Elinizdeki fotoğraflar aracın kazadan hemen sonraki hâlini gösteriyorsa, o tarihten bu yana araç başka yere taşındı mı veya farklı bir durum ortaya çıktı mı, görüşmede söyleyin. Ekspertizi güncel konum ve durum üzerinden yapalım."
      },
      {
        "type": "p",
        "text": "Evrak durumu, görüşmenin işlem aşamasını etkiler. Ruhsat sahibini, belge durumunu ve varsa bildiğiniz rehin ya da devir kısıtını baştan belirtin. Fotoğraflar aracın fiziksel durumunu anlamamızı, bu bilgiler ise sonraki adımı planlamamızı sağlar."
      },
      {
        "type": "h2",
        "text": "Aynı araç için farklı alıcılardan teklif alırken neyi karşılaştırmalısınız?"
      },
      {
        "type": "p",
        "text": "Önce her alıcıya aynı güncel fotoğrafları ve evrak bilgisini verin. Bir alıcı aracın çalıştığını, diğeri çalışmadığını düşünüyorsa tekliflerin dayanağı farklı olur. İki görüşmede de aracın nerede durduğunu ve teslim için çekici gerekip gerekmediğini belirtin."
      },
      {
        "type": "p",
        "text": "Ardından alıcının inceleme sonrasında hangi koşulları tekrar değerlendireceğini sorun. Bir galeri aracı görmeden ön görüşme yapabilir, bir bireysel alıcı ise yalnızca aracı yerinde gördüğünde karar vermek isteyebilir. Araç alım firmasına da ücretsiz ekspertizin nerede yapılacağını ve masrafların ne zaman netleşeceğini sorun."
      },
      {
        "type": "p",
        "text": "Son olarak satış koşullarını görüşmenin sonunda tekrar edin. Örneğin araç yerinde incelenecek, çekici alıcı tarafından ayarlanacak ve noter planı incelemeden sonra konuşulacaksa, bu üç adımın aynı teklif için geçerli olduğunu teyit edin. Böylece değerlendirdiğiniz bedeli teslim süreciyle birlikte anlayabilirsiniz."
      },
      {
        "type": "h2",
        "text": "Satış görüşmesi için hangi belgeleri hazırlamalısınız?"
      },
      {
        "type": "ul",
        "items": [
          "Ruhsat. Araç bilgilerini ve kayıt sahibini teyit etmek için.",
          "Kimlik. Satışı yapacak kişinin noter aşamasında kullanması için.",
          "Varsa ekspertiz veya hasar raporu. Hasar tespitlerini incelemeye dahil etmek için."
        ]
      },
      {
        "type": "p",
        "text": "Bir raporunuz yoksa mevcut fotoğraflar ve araç bilgileriyle bize ulaşabilirsiniz. Ruhsat sahibinin ekspertiz sırasında araç başında bulunup bulunamayacağını da konuşalım. Böylece aracı gösterecek kişi ile satışa katılacak kişinin kim olduğunu önceden biliriz."
      },
      {
        "type": "h2",
        "text": "Hasarlı Araç Alan ile satış nasıl kolaylaşır?"
      },
      {
        "type": "p",
        "text": "Ücretsiz ekspertizle aracın durumunu yerinde inceliyoruz. Satış gerçekleşirse çekici ve noter masraflarını biz karşılıyoruz. Evrak ve noter devri tamamlandığında ödeme aynı gün yapılır."
      },
      {
        "type": "p",
        "text": "Özellikle araç çalışmıyorsa, alıcıyla görüşmenin yanında taşıma işini de çözmeniz gerekir. Bizimle teklif isterken aracın konumunu ve erişim koşullarını paylaşmanız, ücretsiz ekspertiz ve çekici planını aynı görüşmede ele almamızı sağlar."
      },
      {
        "type": "p",
        "text": "Görüşmenin sonunda satış kararınız için hâlâ hangi bilgiyi beklediğinizi belirleyin. Örneğin araç için teklif belli, teslim zamanı açıkta kaldıysa yalnızca teslim koşulunu teyit edin. Her iki tarafın da aynı konumu ve saati anladığından emin olun."
      },
      {
        "type": "p",
        "text": "Aracınızın genel görünümünü ve hasarlı bölgesini gösteren fotoğrafları, plaka ve model bilgisiyle birlikte WhatsApp’tan gönderin. İsterseniz telefonla aracın durumunu anlatıp Hasarlı Araç Alan’dan teklif isteyin."
      }
    ],
    "faqs": [
      {
        "q": "Her alıcı çekme belgeli aracı değerlendirir mi?",
        "a": "Alıcının kabul ettiği belge ve araç durumları değişebilir. Çekme bilgisini baştan paylaşın ve satış için izlenecek adımları belge üzerinden netleştirin."
      },
      {
        "q": "Aracın çalışmaması teklif almama engel olur mu?",
        "a": "Çalışmayan araçları değerlendiriyoruz. Çalışma durumunu, aracın bulunduğu yeri ve varsa çekicinin erişimini etkileyen koşulları belirtmeniz yeterli bir başlangıçtır."
      },
      {
        "q": "Teklifi kabul edersem aracı hemen teslim etmeli miyim?",
        "a": "Araç tesliminin zamanı ve yeri anlaşma sırasında belirlenir. Anahtarın kimde olduğunu ve aracı kimin göstereceğini önceden konuşursak teslimi buna göre planlarız."
      },
      {
        "q": "Üzerinde rehin bulunan araç için nasıl ilerlenir?",
        "a": "Rehin bilgisini ilk görüşmede bildirin. Satışı planlamadan önce kaydın devir işlemine etkisini noterle netleştirin."
      }
    ],
    "sample": false
  },
  {
    slug: "hasarli-aracimi-nasil-satarim",
    title: "Hasarlı Aracımı Nasıl Satarım? Adım Adım Rehber",
    excerpt:
      "Hasarlı aracınızı en yüksek fiyata nasıl satarsınız? Değerleme, ücretsiz çekici, noter devri ve ödeme süreci adım adım bu rehberde.",
    metaDescription:
      "Hasarlı aracınızı en yüksek fiyata nasıl satarsınız? Değerleme, ücretsiz çekici, noter devri ve ödeme süreci adım adım bu rehberde.",
    metaKeywords:
      "hasarlı araç satmak, hasarlı araç nasıl satılır, hasarlı araç alan, hasarlı araç değerleme, araç satış rehberi",
    category: "Hasarlı Araç",
    date: "2026-06-26",
    readingMinutes: 7,
    image: "/images/blog/az-hasarli-arac.webp",
    imageAlt: "Satışa hazırlanan, ön tamponu hafif hasarlı beyaz otomobil",
    body: [
      { type: "p", text: "Hasarlı bir aracı satmak, ilk bakışta karmaşık görünebilir. Ekspertiz, değer kaybı, noter devri, hasar kaydı… Aklınızda birçok soru olması çok normal. Bu rehberde, hasarlı aracınızı en yüksek fiyata ve sorunsuz bir şekilde nasıl satabileceğinizi adım adım anlatıyoruz." },
      { type: "h2", text: "Hasarlı Araç Satışında İlk Adım: Doğru Değerlendirme" },
      { type: "p", text: "Hasarlı araç satmadan önce yapmanız gereken ilk şey, aracınızın gerçek değerini öğrenmektir. Birçok kişi hasarlı aracının değerini olduğundan düşük tahmin eder ve bu yüzden hak ettiğinden az fiyata satar." },
      { type: "p", text: "Aracınızın değerini etkileyen başlıca faktörler şunlardır:" },
      { type: "ul", items: [
        "Marka, model ve yaşı — Daha yeni ve talep gören modeller, hasarlı olsa bile yüksek değer korur.",
        "Hasarın türü ve boyutu — Ön, arka, yan hasar veya motor hasarı; her biri değeri farklı etkiler.",
        "Aracın çalışır durumda olup olmadığı — Çalışan bir araç, çalışmayana göre daha değerlidir.",
        "Belgelerin durumu — Ruhsat, hasar kaydı ve varsa ekspertiz raporu süreci hızlandırır.",
      ] },
      { type: "p", text: "En sağlıklı yöntem, aracınızın fotoğraflarını çekip profesyonel bir değerlendirme almaktır. Böylece pazarlık masasına gerçek bir rakamla oturursunuz." },
      { type: "h2", text: "Adım Adım Hasarlı Araç Satış Süreci" },
      { type: "h3", text: "1. Aracınızın Fotoğraflarını Çekin" },
      { type: "p", text: "Hasarlı araç alımında ilk değerlendirme genellikle fotoğraf üzerinden yapılır. Aracın dört bir yanını, hasarlı bölgeleri, iç mekânı ve kilometre göstergesini net bir şekilde çekin. İyi çekilmiş fotoğraflar, daha doğru ve daha yüksek bir teklif almanızı sağlar." },
      { type: "h3", text: "2. Ücretsiz Değerlendirme Talep Edin" },
      { type: "p", text: "Fotoğraflarınızı gönderdikten sonra, aracınız için ücretsiz bir değerlendirme alın. Güvenilir bir alıcı, aracınızı görmeden önce bile size yaklaşık bir fiyat aralığı sunabilir." },
      { type: "h3", text: "3. Teklifi Değerlendirin" },
      { type: "p", text: "Gelen teklifi acele etmeden değerlendirin. Şeffaf bir alıcı, fiyatın nasıl belirlendiğini açıklar ve gizli kesintiler içermez. Aklınıza takılan her soruyu sormaktan çekinmeyin." },
      { type: "h3", text: "4. Anlaşma ve Çekici" },
      { type: "p", text: "Anlaşma sağlandığında, çalışmayan veya ağır hasarlı araçlar için ücretsiz çekici hizmetinden yararlanabilirsiniz. Aracınızın bulunduğu yerden alınması, sizi ekstra masraftan ve uğraştan kurtarır." },
      { type: "h3", text: "5. Noter Devri ve Ödeme" },
      { type: "p", text: "Son adım, noterde resmi satış işlemidir. Devir tamamlandığında ödemenizi alırsınız. Güvenilir alıcılar, devir işlemiyle eş zamanlı olarak nakit veya banka havalesiyle ödeme yapar." },
      { type: "h2", text: "Hasarlı Araç Satarken Dikkat Edilmesi Gerekenler" },
      { type: "ul", items: [
        "Acele etmeyin, ama oyalanmayın. Aracın değeri zamanla düşebilir; özellikle açık alanda bekleyen hasarlı araçlar daha da yıpranır.",
        "Birden fazla teklif almak mantıklıdır, ancak çok düşük tekliflere de itibar etmeyin.",
        "Belgelerinizi hazır bulundurun. Ruhsat ve kimlik, devir işlemi için gereklidir.",
        "Ödeme almadan aracı teslim etmeyin. Güvenilir işlemlerde ödeme ve devir aynı anda yapılır.",
      ] },
      { type: "h2", text: "Hangi Hasarlı Araçlar Alınır?" },
      { type: "p", text: "Çoğu kişi yalnızca hafif hasarlı araçların alındığını düşünür, ama durum böyle değildir. Ağır hasarlı, motor arızalı, çalışmayan, yanmış, sel hasarlı, pert kayıtlı ve hurda belgeli araçlar dahil olmak üzere her durumdaki araç için değerlendirme yapılabilir. Aracınız ne durumda olursa olsun, bir değerleme almadan \"satılmaz\" diye düşünmeyin." },
      { type: "h2", text: "Sonuç" },
      { type: "p", text: "Hasarlı aracınızı satmak, doğru adımlarla hem hızlı hem de kârlı bir süreç olabilir. Özetle: aracınızın fotoğraflarını çekin, ücretsiz bir değerlendirme alın, teklifi şeffaf bir şekilde inceleyin ve noter güvencesiyle satışı tamamlayın." },
      { type: "p", text: "Aracınızın değerini merak ediyorsanız, fotoğraflarını göndererek 30 dakika içinde ücretsiz teklifinizi alabilirsiniz. Hasarlı aracınız, düşündüğünüzden daha değerli olabilir." },
    ],
    sample: false,
  },
  {
    slug: "pert-arac-nedir",
    title: "Pert Araç Nedir? Pert Kayıtlı Aracın Satışı",
    excerpt:
      "Pert araç ne demek, pert kayıtlı araç satılır mı, değeri ne olur? Pert total ve pert muhtemel farkı ile satış süreci bu yazıda.",
    metaDescription:
      "Pert araç ne demek, pert kayıtlı araç satılır mı, değeri ne olur? Pert total ve pert muhtemel farkı ile satış süreci bu yazıda.",
    metaKeywords:
      "pert araç nedir, pert araç satılır mı, pert kayıtlı araç, pert araç alan, pert total pert muhtemel",
    category: "Pert ve Ağır Hasar",
    date: "2026-06-26",
    readingMinutes: 7,
    image: "/images/blog/pert-arac.webp",
    imageAlt: "Pert kayıtlı, ön tarafı ağır hasarlı otomobil",
    body: [
      { type: "p", text: "Aracınız bir kaza sonrası \"pert\" olarak kaydedildiyse veya sigorta şirketiniz size \"pert\" kelimesini söylediyse, kafanızda birçok soru oluşmuş olabilir. Pert ne demek? Pert araç satılır mı? Değeri ne olur? Bu yazıda, pert araçlarla ilgili merak ettiğiniz her şeyi sade bir dille açıklıyoruz." },
      { type: "h2", text: "Pert Araç Ne Demek?" },
      { type: "p", text: "\"Pert\", bir aracın onarım maliyetinin, aracın piyasa değerine yaklaşması veya onu aşması durumunda kullanılan bir terimdir. Yani sigorta şirketi, aracı onarmanın ekonomik olmadığına karar verdiğinde araç \"pert\" olarak kaydedilir." },
      { type: "p", text: "Pert kavramı genellikle ikiye ayrılır:" },
      { type: "ul", items: [
        "Pert Total (Tam Pert): Aracın onarımı teknik veya ekonomik olarak mümkün değildir. Bu araçlar genellikle hurdaya ayrılır veya parça değeri için alınır.",
        "Pert Muhtemel (Ekonomik Pert): Onarım mümkündür, ancak maliyeti aracın değerine çok yakındır. Bu araçlar onarılıp tekrar trafiğe çıkabilir veya olduğu gibi satılabilir.",
      ] },
      { type: "h2", text: "Pert Kaydı Aracın Değerini Nasıl Etkiler?" },
      { type: "p", text: "Pert kaydı, aracın ruhsatına ve tramer kaydına işlenir. Bu kayıt, aracın ikinci el piyasa değerini düşürür çünkü gelecekteki alıcılar aracın ciddi bir hasar geçmişi olduğunu görür." },
      { type: "p", text: "Ancak şunu unutmamak gerekir: pert kaydı, aracın değersiz olduğu anlamına gelmez. Pert bir aracın bile;" },
      { type: "ul", items: [
        "Sağlam parçaları,",
        "Motoru ve şanzımanı,",
        "Elektronik aksamı,",
        "Lastikleri ve iç donanımı",
      ] },
      { type: "p", text: "hâlâ ciddi bir değer taşıyabilir. Bu yüzden pert aracınızı \"nasılsa hurda\" diye düşünüp yok pahasına elden çıkarmamalısınız." },
      { type: "h2", text: "Pert Araç Satılır mı?" },
      { type: "p", text: "Evet, pert kayıtlı araçlar satılabilir. Üstelik bu tür araçlar için özel olarak değerlendirme yapan alıcılar vardır. Pert bir aracı satmanın birkaç yolu vardır:" },
      { type: "ol", items: [
        "Olduğu gibi satmak: Aracı onarmadan, mevcut durumuyla satarsınız. En hızlı ve en pratik yöntemdir.",
        "Onarıp satmak: Pert muhtemel araçlarda, onarım maliyeti düşükse araç onarılıp satılabilir. Ancak bu, zaman ve sermaye gerektirir.",
        "Parça değeri için satmak: Pert total araçlarda, aracın sağlam parçaları ayrı ayrı değer taşır.",
      ] },
      { type: "p", text: "Çoğu kişi için en mantıklı seçenek, aracı olduğu gibi, tek seferde ve nakit ödemeyle satmaktır. Böylece onarım riskine ve uzun bekleme sürecine girmeden aracınızı nakde çevirirsiniz." },
      { type: "h2", text: "Pert Araç Satışında Süreç Nasıl İşler?" },
      { type: "p", text: "Pert aracınızı satarken süreç, diğer hasarlı araçlarla benzerdir:" },
      { type: "ol", items: [
        "Fotoğraf gönderin: Aracın hasarlı bölgelerini ve genel durumunu net bir şekilde fotoğraflayın.",
        "Pert raporunu paylaşın: Varsa sigorta ekspertiz raporu ve pert kaydı bilgisi, daha doğru bir teklif almanızı sağlar.",
        "Ücretsiz değerlendirme alın: Aracınız için şeffaf ve gerçekçi bir fiyat teklifi alın.",
        "Anlaşıp teslim edin: Çalışmayan pert araçlar için ücretsiz çekici ile aracınız bulunduğu yerden alınır.",
        "Noter devri ve ödeme: Resmi devir işlemiyle birlikte ödemenizi anında alırsınız.",
      ] },
      { type: "h2", text: "Pert Araç Satarken Nelere Dikkat Etmelisiniz?" },
      { type: "ul", items: [
        "Pert kaydını gizlemeyin. Şeffaf bir satış, hem yasal açıdan doğru hem de güvenilir bir süreç sağlar.",
        "Aracın gerçek değerini öğrenin. Pert olması, aracı bedavaya vermeniz gerektiği anlamına gelmez.",
        "Belgelerinizi hazırlayın. Ruhsat ve pert/ekspertiz raporu, süreci hızlandırır.",
        "Güvenilir bir alıcı seçin. Ödemeyi devir ile aynı anda yapan, gizli kesinti uygulamayan alıcılarla çalışın.",
      ] },
      { type: "h2", text: "Sonuç" },
      { type: "p", text: "Pert araç, onarımı ekonomik olmayan ancak hâlâ ciddi bir değer taşıyan bir araçtır. Pert kaydı aracınızın değerini düşürse de, doğru alıcıyla aracınızı hak ettiği fiyata satabilirsiniz." },
      { type: "p", text: "Pert kayıtlı aracınızın güncel değerini merak ediyorsanız, fotoğraflarını ve varsa pert raporunu göndererek ücretsiz bir teklif alabilirsiniz. Aracınızı olduğu gibi, ücretsiz çekici ve anında nakit ödeme ile satmak mümkün." },
    ],
    sample: false,
  },
  {
    slug: "hasarli-arac-noter-devri-gerekli-belgeler",
    title: "Hasarlı Araç Noter Devri: Adım Adım Gerekli Belgeler (2026)",
    excerpt:
      "Hasarlı bir aracın satışı da sağlam araçlar gibi noterde tek işlemde tamamlanır. Devir öncesi hazırlamanız gereken belgeleri, borç sorgusunu ve sürecin işleyişini adım adım anlattık.",
    metaDescription:
      "Hasarlı bir aracın satışı da sağlam araçlar gibi noterde tek işlemde tamamlanır. Devir öncesi hazırlamanız gereken belgeleri, borç sorgusunu ve sürecin...",
    category: "Noter ve Devir",
    date: "2026-06-18",
    readingMinutes: 7,
    image: "/images/blog/az-hasarli-arac.webp",
    imageAlt: "Devir için hazırlanan, ön tamponu hasarlı beyaz Renault",
    body: [
      { type: "p", text: "Türkiye'de araç satışı 2019'dan bu yana doğrudan noterde yapılıyor. Noter, satış sözleşmesini düzenlerken devri elektronik olarak tescil sistemine işler; ayrıca trafik tescil müdürlüğüne gitmenize gerek kalmaz. Bu kural hasarlı, pert kayıtlı veya çalışmayan araçlar için de aynıdır." },
      { type: "h2", text: "Devir öncesi mutlaka kontrol edilmesi gerekenler" },
      { type: "p", text: "Noter, devir anında aracın üzerindeki borçları sistemden sorgular. Aşağıdaki kalemlerde borç görünürse devir yapılamaz; bu nedenle randevudan önce kontrol etmek zaman kaybını önler:" },
      { type: "ul", items: [
        "Ödenmemiş Motorlu Taşıtlar Vergisi (MTV) — yılda iki taksit (Ocak ve Temmuz) hâlinde tahakkuk eder.",
        "Trafik idari para cezaları (hız, muayene gecikmesi vb.).",
        "Geçerli bir Zorunlu Trafik Sigortası (ZMSS) poliçesi — devir için araçta geçerli poliçe aranır.",
        "Araç üzerinde haciz, rehin veya yakalama şerhi bulunup bulunmadığı.",
      ] },
      { type: "note", text: "MTV ve trafik cezası borcunuzu, devirden önce e-Devlet üzerinden Gelir İdaresi Başkanlığı (GİB) ve İçişleri Bakanlığı sorgu ekranlarından ücretsiz kontrol edebilirsiniz." },
      { type: "h2", text: "Satıcının hazırlaması gereken belgeler" },
      { type: "ul", items: [
        "Araç Tescil Belgesi (ruhsat) — yeni tip belge tek parçadır.",
        "Geçerli kimlik belgesi (yeni T.C. kimlik kartı veya nüfus cüzdanı).",
        "Geçerli Zorunlu Trafik Sigortası poliçesi.",
        "Araç gerçek kişi adına değilse imza sirküleri / yetki belgesi.",
      ] },
      { type: "h2", text: "Alıcının hazırlaması gerekenler" },
      { type: "p", text: "Alıcı için geçerli kimlik belgesi yeterlidir. Vergi kimlik numarası ayrıca istenmez; T.C. kimlik numarası bu işlevi görür. Aracı devraldıktan sonra Zorunlu Trafik Sigortası'nı kendi adına yeniletmek alıcının sorumluluğundadır." },
      { type: "h2", text: "Noter devri adım adım nasıl ilerler?" },
      { type: "ol", items: [
        "Alıcı ve satıcı bir noterde buluşur (online randevu çoğu noterde mümkündür).",
        "Noter, plakadan aracı ve üzerindeki borç/şerh durumunu sorgular.",
        "Satış bedeli ve araç bilgileri sözleşmeye işlenir; taraflar imzalar.",
        "Noter devri tescil sistemine kaydeder ve yeni ruhsatı düzenler.",
        "Ödeme güvenli biçimde (genellikle banka havalesi/EFT ile) tamamlanır.",
      ] },
      { type: "h3", text: "Hasarlı araçta farklı olan ne?" },
      { type: "p", text: "Hasarın kendisi devri engellemez. Ancak araç kendi gücüyle hareket edemiyorsa veya plakaları teslim edilmişse, satış 'çekme belgesi' ile yapılır. Pert (ağır hasar) kaydı varsa bu kayıt ruhsatta görünür ve devir yine noterde tamamlanır." },
      { type: "note", text: "Bu içerik genel bilgilendirme amaçlıdır; hukuki veya mali tavsiye niteliği taşımaz. Güncel ücret ve uygulama için ilgili noter ve resmi kurumlardan teyit alınız." },
    ],
    faqs: [
      { q: "Hasarlı aracı noterde satarken plakam değişir mi?", a: "Aynı il içinde yapılan devirlerde plaka değişmez; plaka araçla birlikte alıcıya geçer." },
      { q: "MTV borcu varken devir yapılır mı?", a: "Hayır. Noter, ödenmemiş MTV veya trafik cezası borcu varsa devri tamamlayamaz. Borcun devir öncesi kapatılması gerekir." },
      { q: "Çalışmayan aracı da noterde satabilir miyim?", a: "Evet. Araç hareket edemiyorsa çekme belgesiyle satış yapılabilir; süreç yine noterde tamamlanır." },
    ],
    sample: false,
  },
  {
    slug: "arac-hasar-kaydi-sorgulama-edevlet-tramer",
    title: "Araç Hasar Kaydı Nasıl Sorgulanır? e-Devlet ve TRAMER Rehberi",
    excerpt:
      "Bir aracın geçmiş hasar kayıtlarını e-Devlet (SBM/TRAMER) üzerinden nasıl sorgularsınız? Hasar kaydı ile hasar/değer kaybının farkını ve sorgu adımlarını açıkladık.",
    metaDescription:
      "Bir aracın geçmiş hasar kayıtlarını e-Devlet (SBM/TRAMER) üzerinden nasıl sorgularsınız? Hasar kaydı ile hasar/değer kaybının farkını ve sorgu adımlarını...",
    category: "Belgeler ve Sorgulama",
    date: "2026-06-05",
    readingMinutes: 6,
    image: "/images/blog/kazali-arac-egea-on.webp",
    imageAlt: "Ön sol tarafı hasarlı gri sedan otomobil",
    body: [
      { type: "p", text: "Araç hasar kaydı, o araç için sigorta şirketlerince ödenmiş hasarların kayıt altına alındığı veridir. Bu kayıtlar Sigorta Bilgi ve Gözetim Merkezi (SBM) bünyesindeki TRAMER sisteminde tutulur ve hem alıcı hem satıcı için aracın geçmişini şeffaf hâle getirir." },
      { type: "h2", text: "Hasar kaydı tam olarak neyi gösterir?" },
      { type: "p", text: "Hasar kaydı, sigortadan ödeme yapılmış olayları ve ödenen tutarı gösterir. Önemli ayrımlar şunlardır:" },
      { type: "ul", items: [
        "Sigortadan ödeme alınmadan, cepten yaptırılan onarımlar hasar kaydına genellikle yansımaz.",
        "Hasar kaydının yüksek olması her zaman ağır hasar anlamına gelmez; cam, far gibi küçük kalemler de kayda girer.",
        "'Pert/ağır hasar' kaydı ayrı bir durumdur ve aracın ruhsatına işlenir; bu, hasar tutarından farklı ve daha kritik bir bilgidir.",
      ] },
      { type: "h2", text: "e-Devlet üzerinden adım adım hasar sorgulama" },
      { type: "ol", items: [
        "turkiye.gov.tr adresine T.C. kimlik ve şifrenizle giriş yapın.",
        "Arama kutusuna 'Hasar' veya 'SBM' yazın; Sigorta Bilgi ve Gözetim Merkezi hizmetlerini seçin.",
        "'Araç Hasar Geçmişi / Hasar Bilgisi Sorgulama' hizmetini açın.",
        "Genellikle kendi adınıza kayıtlı araçları doğrudan sorgulayabilirsiniz; başkasının aracında satıcının onayı/paylaşımı gerekebilir.",
        "Sonuçta tarih, hasar tipi ve ödenen tutar bilgilerini görüntüleyin.",
      ] },
      { type: "note", text: "e-Devlet üzerindeki hizmet adları ve menü konumları zaman zaman güncellenebilir. Hizmeti bulamazsanız 'SBM' anahtar kelimesiyle aratmanız en hızlı yoldur." },
      { type: "h2", text: "Hasar kaydı satışı nasıl etkiler?" },
      { type: "p", text: "Şeffaflık, hasarlı araç satışında en güçlü pazarlık aracınızdır. Hasar geçmişini önceden bilmek; alıcıya doğru bilgi vermenizi, sürpriz değer düşüşlerinin önüne geçmenizi ve değerleme sürecini hızlandırmanızı sağlar. Kayıtları gizlemek yerine açıkça paylaşmak, güveni ve dolayısıyla teklifin netleşme hızını artırır." },
      { type: "note", text: "Bu içerik genel bilgilendirme amaçlıdır. Sorgu sonuçlarının resmi yorumu için SBM ve sigorta kuruluşlarına başvurunuz." },
    ],
    faqs: [
      { q: "Başkasının aracının hasar kaydını sorgulayabilir miyim?", a: "Kişisel verilerin korunması nedeniyle hasar geçmişi genellikle araç sahibine açıktır. Satın almadan önce satıcıdan kendi e-Devlet hesabından çıktı/ekran görüntüsü istemek en güvenli yoldur." },
      { q: "Hasar kaydı silinebilir mi?", a: "Sigortadan ödenmiş gerçek hasar kayıtları silinmez. 'Kayıt sildirme' vaadi veren tekliflere itibar etmeyin." },
      { q: "Hasar kaydı ile pert kaydı aynı şey mi?", a: "Hayır. Hasar kaydı ödenen onarımların geçmişidir; pert/ağır hasar kaydı ise aracın ruhsatına işlenen ve değeri belirgin etkileyen ayrı bir kayıttır." },
    ],
    sample: false,
  },
  {
    slug: "pert-kayitli-arac-nasil-satilir",
    title: "Pert Kayıtlı (Ağır Hasarlı) Araç Nasıl Satılır?",
    excerpt:
      "Pert ile ağır hasar kaydı arasındaki fark nedir, hangi araç tekrar trafiğe çıkabilir ve pert kayıtlı bir araç satarken nelere dikkat etmelisiniz? Süreci sade biçimde açıkladık.",
    metaDescription:
      "Pert ile ağır hasar kaydı arasındaki fark nedir, hangi araç tekrar trafiğe çıkabilir ve pert kayıtlı bir araç satarken nelere dikkat etmelisiniz? Süreci...",
    category: "Pert ve Ağır Hasar",
    date: "2026-05-22",
    readingMinutes: 7,
    image: "/images/blog/kazali-arac-agir-hasar.webp",
    imageAlt: "Ön tarafı ağır hasarlı beyaz sedan otomobil",
    body: [
      { type: "p", text: "Halk arasında 'pert' denilen kavram, onarım maliyetinin aracın rayiç (piyasa) değerine yaklaştığı veya geçtiği durumu ifade eder. Sigorta tekniği açısından iki ana durumu birbirinden ayırmak önemlidir." },
      { type: "h2", text: "Tam hasarlı (pert-total) ile ağır hasarlı farkı" },
      { type: "ul", items: [
        "Tam hasarlı (pert-total): Onarımı teknik olarak mümkün/güvenli değildir. Bu araçlar genellikle hurdaya ayrılır ve yeniden trafiğe çıkamaz.",
        "Ağır hasarlı (onarılabilir pert): Maliyetli olsa da onarılabilir. Usulüne uygun onarım ve denetim sonrası tekrar trafiğe çıkabilir; ancak ruhsata 'ağır hasar kaydı' işlenir.",
      ] },
      { type: "p", text: "Bu ayrım kritik çünkü satılabilirliği ve hangi belgeyle satılacağını doğrudan belirler." },
      { type: "h2", text: "Pert/ağır hasar kaydı ruhsata işlenir" },
      { type: "p", text: "Ağır hasar kaydı bir kez işlendiğinde araçla birlikte kalır; araç onarılsa bile kayıt silinmez. Bu nedenle alıcı, aracın geçmişini her zaman görebilir. Şeffaf davranmak hem yasal hem de güveni artıran doğru yaklaşımdır." },
      { type: "h2", text: "Pert kayıtlı aracı satarken adımlar" },
      { type: "ol", items: [
        "Kaydın türünü netleştirin: tam hasarlı mı, onarılabilir ağır hasar mı?",
        "Ruhsattaki kaydı ve varsa sigorta eksper raporunu hazır bulundurun.",
        "Aracın güncel fiziki durumunu (çalışıyor/çalışmıyor, hareket ediyor/etmiyor) doğru aktarın.",
        "Hareket edemeyen araçlarda satışın çekme belgesiyle mi yapılacağını belirleyin.",
        "Değerlemeyi; aracın bütünü, çalışan parçaları ve hurda/parça değeri üzerinden isteyin.",
      ] },
      { type: "note", text: "Pert kayıtlı bir aracı 'kayıtsız' gibi göstermek hem alıcıyı yanıltır hem de hukuki sorumluluk doğurur. Doğru bilgi, en sağlıklı satıştır." },
      { type: "h2", text: "Pert araç ne kadar değer kaybeder?" },
      { type: "p", text: "Net bir yüzde vermek doğru olmaz; değer; marka, model, yaş, hasarın kapsamı ve parçaların kullanılabilirliğine göre değişir. Onarılabilir ağır hasarlı araçlarda kayıp, tam hasarlı (hurda) araçlara göre genellikle daha sınırlıdır. Gerçekçi bir rakam ancak aracın incelenmesiyle ortaya çıkar." },
    ],
    faqs: [
      { q: "Pert kayıtlı araç tekrar trafiğe çıkabilir mi?", a: "Onarılabilir 'ağır hasarlı' kayıtlı araçlar, usulüne uygun onarım ve denetim sonrası trafiğe çıkabilir. 'Tam hasarlı' (pert-total) araçlar çıkamaz." },
      { q: "Ağır hasar kaydı sonradan silinir mi?", a: "Hayır. Kayıt araçla birlikte kalıcıdır ve onarım sonrası da görünmeye devam eder." },
      { q: "Pert aracı parça parça mı yoksa bütün hâlde mi satmalıyım?", a: "Çoğu durumda bütün hâlde, kurumsal alıcıya satmak daha pratik ve güvenlidir. Hangisinin avantajlı olduğu aracın durumuna göre değişir." },
    ],
    sample: false,
  },
  {
    slug: "cekme-belgesi-nedir-nasil-alinir",
    title: "Çekme Belgesi Nedir, Nasıl Alınır? Trafiğe Çıkamayan Araçlar",
    excerpt:
      "Çalışmayan veya trafiğe çıkamayacak durumdaki araçlar için çekme belgesi nasıl alınır, plakalar ne olur ve bu araç nasıl satılır? Tüm süreci özetledik.",
    category: "Hurda ve Çekme Belgeli",
    date: "2026-05-08",
    readingMinutes: 6,
    image: "/images/blog/cekici-citroen-c4.webp",
    imageAlt: "Çekici üzerine yüklenmiş, ön tarafı hasarlı kırmızı otomobil",
    body: [
      { type: "p", text: "Çekme belgesi; kendi gücüyle güvenli biçimde trafiğe çıkamayacak durumdaki araçlar için düzenlenen, aracın yalnızca çekici ile taşınabileceğini gösteren resmi belgedir. Ağır hasarlı, motor/şanzıman arızalı veya uzun süre kullanılmayacak araçlar için tercih edilir." },
      { type: "h2", text: "Çekme belgesi ne işe yarar?" },
      { type: "ul", items: [
        "Trafiğe çıkamayan aracı yasal zeminde elde tutmanızı veya satmanızı sağlar.",
        "Plakalar tescil birimine iade edilir; araç trafikten çekilmiş sayılır.",
        "Bu süreçte aracın trafikte kullanılmadığı için bazı yükümlülükler farklılaşır.",
      ] },
      { type: "h2", text: "Trafikten çekme ile hurdaya ayırma farkı" },
      { type: "p", text: "İki işlemi karıştırmamak gerekir:" },
      { type: "ul", items: [
        "Trafikten çekme (çekme belgesi): Araç fiziken vardır, onarılıp tekrar tescil ettirilmesi mümkün olabilir.",
        "Hurdaya ayırma: Araç bir daha trafiğe çıkamaz; tescil kaydı tamamen kapatılır ve genellikle yetkili hurda tesisine teslim edilir.",
      ] },
      { type: "h2", text: "Çekme belgesi için izlenen adımlar" },
      { type: "ol", items: [
        "Aracın güncel durumunu (çalışmıyor/hareket edemiyor) belirleyin.",
        "İlgili trafik tescil birimi / vergi dairesi işlemleri için gerekli belgeleri (ruhsat, kimlik) hazırlayın.",
        "Bazı işlemler e-Devlet üzerinden başlatılabilir; güncel yöntemi kontrol edin.",
        "Plakaları teslim edin ve çekme belgesini alın.",
        "Satış yapacaksanız devri çekme belgesiyle noterde tamamlayın.",
      ] },
      { type: "note", text: "Çekme/hurda işlemlerinin adımları ve istenen belgeler dönemsel olarak değişebilir. İşleme başlamadan önce ilgili vergi dairesi veya trafik tescil müdürlüğünden güncel bilgiyi teyit edin." },
      { type: "h2", text: "Çekme belgeli aracı satarken" },
      { type: "p", text: "Çekme belgeli araçlar genellikle kurumsal alıcılar tarafından bütün hâlde alınır; aracın taşınması için çekici hizmeti çoğu zaman alıcı tarafından üstlenilir. Satıştan önce belgenin ve aracın durumunun net olması, sürecin sorunsuz ilerlemesini sağlar." },
    ],
    faqs: [
      { q: "Çekme belgeli araç tekrar trafiğe çıkabilir mi?", a: "Çoğu durumda araç onarılıp gerekli denetimlerden geçtikten sonra yeniden tescil ettirilebilir. Hurdaya ayrılan araçlar ise çıkamaz." },
      { q: "Çekme belgeli aracın MTV'si öderim mi?", a: "Trafikten çekme işlemi vergi yükümlülüklerini etkileyebilir. Güncel durumu ilgili vergi dairesinden teyit etmeniz önerilir." },
      { q: "Plakalarımı teslim etmek zorunda mıyım?", a: "Trafikten çekme işleminde plakalar tescil birimine iade edilir; bu, işlemin doğal bir parçasıdır." },
    ],
    sample: false,
  },
  {
    slug: "hasarli-arac-degerleme-faktorleri",
    title: "Hasarlı Araç Değerini Belirleyen 7 Faktör",
    excerpt:
      "Hasarlı bir aracın gerçek değeri neye göre belirlenir? Marka-modelden hasarın kapsamına, pert kaydından parça değerine kadar fiyatı etkileyen 7 ana faktörü açıkladık.",
    metaDescription:
      "Hasarlı bir aracın gerçek değeri neye göre belirlenir? Marka-modelden hasarın kapsamına, pert kaydından parça değerine kadar fiyatı etkileyen 7 ana faktörü...",
    category: "Araç Değerleme",
    date: "2026-04-19",
    readingMinutes: 6,
    image: "/images/blog/hasarli-arac-on-hasar.webp",
    imageAlt: "Ön tamponu ve farı hasarlı beyaz otomobil",
    body: [
      { type: "p", text: "Hasarlı araç değerlemesi, sağlam araç fiyatından belirli kalemlerin düşülmesiyle değil; aracın bütünü, onarım maliyeti ve kullanılabilir parça değeri birlikte değerlendirilerek yapılır. Aşağıdaki 7 faktör, teklifi en çok etkileyen unsurlardır." },
      { type: "h2", text: "1. Marka, model ve yaş" },
      { type: "p", text: "Yedek parçası bol ve ikinci el talebi yüksek modeller, hasarlı hâlde bile daha kolay değer bulur. Aracın yaşı ve jenerasyonu, parça uyumu açısından belirleyicidir." },
      { type: "h2", text: "2. Kilometre" },
      { type: "p", text: "Düşük kilometre, motor ve aktarma organları sağlamsa değeri yukarı çeker. Özellikle hasar gövdede ise, mekanik aksamın sağlamlığı önemli bir artıdır." },
      { type: "h2", text: "3. Hasarın kapsamı ve yeri" },
      { type: "ul", items: [
        "Kaput, tampon, çamurluk gibi dış panel hasarları çoğunlukla daha sınırlı etki yapar.",
        "Şasi/taşıyıcı yapı, airbag ve motor bölmesi hasarları değeri belirgin düşürür.",
        "Yan/devrilme hasarları ile su (sel) hasarı ayrı değerlendirilir.",
      ] },
      { type: "h2", text: "4. Aracın çalışır ve hareket eder durumda olması" },
      { type: "p", text: "Kendi gücüyle hareket edebilen bir araç, çekiciyle taşınması gereken araca göre lojistik açıdan avantajlıdır ve bu durum değerlemeye olumlu yansır." },
      { type: "h2", text: "5. Pert / ağır hasar kaydı" },
      { type: "p", text: "Ruhsata işlenmiş ağır hasar kaydı, aracın gelecekteki satılabilirliğini etkilediği için değerlemede dikkate alınır. Kaydın türü (tam hasarlı / onarılabilir) sonucu doğrudan değiştirir." },
      { type: "h2", text: "6. Kullanılabilir parça değeri" },
      { type: "p", text: "Ağır hasarlı araçlarda değer çoğu zaman bütün araçtan değil, sağlam kalan parçalardan gelir. Talep gören orijinal parçalara sahip bir araç, hasarlı olsa da iyi değer bulabilir." },
      { type: "h2", text: "7. Belgelerin eksiksizliği ve piyasa koşulları" },
      { type: "p", text: "Ruhsat, anahtar, varsa eksper raporu ve borçsuz olma durumu süreci hızlandırır. Ayrıca ikinci el ve yedek parça piyasasının genel seyri de o günkü teklifi etkiler." },
      { type: "note", text: "Bu içerik genel bilgilendirme amaçlıdır. Aracınıza özel net değer, ancak fotoğraf ve belgelerin incelenmesiyle ortaya çıkar; ilk değerlendirme bağlayıcı değildir." },
    ],
    faqs: [
      { q: "Fotoğrafla verilen ilk değer bağlayıcı mı?", a: "Hayır. Fotoğraf ve bilgilere göre yapılan ilk değerlendirme bir ön tahmindir; nihai teklif, aracın ve belgelerin kontrolünden sonra netleşir." },
      { q: "Hasarı kendim onarsam daha mı çok kazanırım?", a: "Her zaman değil. Onarım maliyeti çoğu zaman sağlayacağı değer artışını aşar; özellikle ağır hasarda olduğu gibi satmak daha avantajlı olabilir." },
    ],
    sample: false,
  },
  {
    slug: "trafik-kazasi-deger-kaybi-tazminati",
    title: "Trafik Kazası Sonrası Değer Kaybı Tazminatı Nasıl Alınır?",
    excerpt:
      "Kusurlu olmadığınız bir kazada aracınız onarılsa bile ikinci el değeri düşer. Bu 'değer kaybını' karşı tarafın sigortasından nasıl talep edebileceğinizi ve süreci anlattık.",
    metaDescription:
      "Kusurlu olmadığınız bir kazada aracınız onarılsa bile ikinci el değeri düşer. Bu 'değer kaybını' karşı tarafın sigortasından nasıl talep edebileceğinizi ve...",
    category: "Sigorta ve Tazminat",
    date: "2026-03-27",
    readingMinutes: 7,
    image: "/images/blog/yan-kaza-egea.webp",
    imageAlt: "Yan tarafı kaza geçirmiş gri sedan otomobil yol kenarında",
    body: [
      { type: "p", text: "Araç değer kaybı; kusurlu olmadığınız bir trafik kazasında aracınız onarılsa dahi, kaza ve onarım geçmişi nedeniyle ikinci el piyasasındaki değerinin düşmesidir. Bu kayıp, kusurlu tarafın Zorunlu Trafik Sigortası'ndan (ZMSS) talep edilebilir." },
      { type: "h2", text: "Değer kaybı talebinin temel koşulları" },
      { type: "ul", items: [
        "Kazada kusursuz veya kısmen kusurlu olmanız (tazminat kusur oranına göre belirlenir).",
        "Aracın onarılmış ya da onarılabilir durumda olması.",
        "Aracın çok eski/yüksek kilometreli olmaması gibi sigortacılık ölçütlerinin sağlanması.",
      ] },
      { type: "h2", text: "Başvuru adımları" },
      { type: "ol", items: [
        "Kaza tespit tutanağı, fotoğraflar, onarım faturaları ve ruhsat gibi belgeleri toplayın.",
        "Önce kusurlu tarafın sigorta şirketine yazılı başvuru yapın.",
        "Sigortacı süresinde olumsuz yanıt verir veya teklifi yetersizse, Sigorta Tahkim Komisyonu'na başvurabilirsiniz.",
        "Gerekirse bağımsız eksper raporu ile değer kaybı tutarını belgeleyin.",
      ] },
      { type: "note", text: "Trafik kazasından doğan tazminat taleplerinde zamanaşımı süreleri vardır; hak kaybı yaşamamak için başvuruyu geciktirmeyin. Süreler ve uygulama için bir hukuk danışmanına veya Sigorta Tahkim Komisyonu'na başvurmanız önerilir." },
      { type: "h2", text: "Değer kaybı nasıl hesaplanır?" },
      { type: "p", text: "Standart tek bir formül yoktur; aracın kaza öncesi değeri, yaşı, kilometresi, hasarın ağırlığı ve onarım niteliği birlikte değerlendirilir. Yeni, az kilometreli ve ağır onarım görmüş araçlarda değer kaybı tutarı genellikle daha yüksek olur." },
      { type: "h2", text: "Aracı satmaya karar verdiyseniz" },
      { type: "p", text: "Onarım sonrası aracı elde tutmak istemiyorsanız, değer kaybı tazminatı süreciyle aracın satışını ayrı ayrı değerlendirebilirsiniz. Hasar kaydı bulunan bir aracı satarken geçmişi şeffaf paylaşmak, en sağlıklı ve hızlı sonuç veren yoldur." },
    ],
    faqs: [
      { q: "Kazada kusurluysam değer kaybı alabilir miyim?", a: "Tam kusurluysanız genellikle alamazsınız. Kısmen kusurluysanız tazminat, karşı tarafın kusur oranıyla orantılı olarak değerlendirilir." },
      { q: "Değer kaybı için sigorta şirketim mi öder?", a: "Hayır. Değer kaybı, kusurlu tarafın Zorunlu Trafik Sigortası'ndan talep edilir; kendi kasko/sigortanızdan değil." },
      { q: "Sigorta reddederse ne yapmalıyım?", a: "Sigorta Tahkim Komisyonu'na başvurabilirsiniz. Bağımsız eksper raporu, talebinizi güçlendirir." },
    ],
    sample: false,
  },
  {
    slug: "hasarli-arac-satarken-dikkat-edilmesi-gerekenler",
    title: "Hasarlı Araç Satarken Nelere Dikkat Edilmelidir?",
    excerpt:
      "Hasarlı aracınızı satmadan önce bilmeniz gereken hazırlık, değerleme ve devir adımlarını derledik.",
    category: "Hasarlı Araç",
    date: "2026-05-12",
    readingMinutes: 6,
    image: "/images/blog/cekme-belgeli-arac.webp",
    imageAlt: "Ön sol tarafı hasarlı gri otomobil",
    body: [
      { type: "p", text: "[Hasarlı bir aracı satmak](/arac-alimi/hasarli-arac-alimi), sağlam bir aracı satmaktan farklı bir süreçtir. Aracın gerçek durumunu doğru aktarmak hem değerlemeyi hem de devir sürecini hızlandırır." },
      { type: "h2", text: "1. Aracın durumunu net belirleyin" },
      { type: "p", text: "Hasarın kapsamını, aracın çalışıp çalışmadığını ve varsa hasar kayıtlarını önceden netleştirin. Bu bilgiler değerlendirmenin temelini oluşturur." },
      { type: "h2", text: "2. Doğru fotoğrafları hazırlayın" },
      { type: "ul", items: [
        "Aracın dört bir yönden genel görünümü",
        "Hasarlı bölgelerin yakın çekimi",
        "Motor bölmesi ve iç mekân",
        "Kilometre ve ruhsat bilgileri",
      ] },
      { type: "h2", text: "3. İlk değerlendirme ile nihai teklifi ayırın" },
      { type: "p", text: "Fotoğraf ve bilgilere göre yapılan ilk değerlendirme bağlayıcı değildir. Nihai teklif, aracın ve belgelerin kontrolünden sonra netleşir." },
      { type: "note", text: "Bu içerik genel bilgilendirme amaçlıdır; hukuki veya mali tavsiye niteliği taşımaz." },
      { type: "h2", text: "4. Noter ve ödeme adımlarını planlayın" },
      { type: "p", text: "Anlaşma sağlandığında devir noterde yapılır ve ödeme imza ile eş zamanlı gerçekleşir. Ruhsat sahibinin randevuda bulunması ya da noterden satış vekâleti vermesi gerekir." },
      { type: "note", text: "Devirden önce kapora, nakliye avansı veya dosya masrafı isteyen alıcılara karşı dikkatli olun; ciddi alıcı ödemeyi devirle birlikte yapar." },
      { type: "h2", text: "5. Rehin, haciz ve MTV kontrolü" },
      { type: "p", text: "Araç üzerinde kredi rehni veya haciz şerhi varsa devir öncesinde kaldırılmalıdır. Ödenmemiş MTV ve trafik cezaları da devri engeller; bu kalemleri randevu öncesi kontrol etmek süreci tek seferde bitirir." },
      { type: "h2", text: "Sık yapılan hatalar" },
      { type: "ul", items: [
        "Hasarı olduğundan küçük göstermek — teklif yerinde görüşte düşer",
        "Aracı aylarca bekletmek; hasarlı araç bekledikçe değer kaybeder",
        "Çekici ve noter masraflarının kime ait olduğunu baştan netleştirmemek",
        "Devir belgesinin bir nüshasını saklamamak",
      ] },
    ],
    faqs: [
      { q: "Hasarlı aracı ekspertizsiz satabilir miyim?", a: "Evet. Ekspertiz zorunlu değildir; ancak elinizde varsa değerlendirmeyi hızlandırır ve teklifin isabetini artırır." },
      { q: "Aracım çalışmıyor, yine de satabilir miyim?", a: "Satabilirsiniz. Çalışmayan araçlar için çekici organize edilir; aracı çalıştırmanız veya bir yere getirmeniz gerekmez." },
      { q: "Kredisi devam eden aracı satabilir miyim?", a: "Evet, ancak devirden önce kalan borcun kapatılıp rehin şerhinin kaldırılması gerekir. Bu adım devir randevusu planlanırken birlikte çözülür." },
    ],
    sample: false,
  },
  {
    slug: "pert-arac-nedir-nasil-degerlenir",
    title: "Pert Araç Nedir ve Nasıl Değerlenir?",
    excerpt:
      "Pert kaydı, ağır hasarlı araçların değerlemesini nasıl etkiler? Pert araç satışında dikkat edilmesi gerekenler.",
    category: "Pert ve Ağır Hasar",
    date: "2026-04-28",
    readingMinutes: 5,
    image: "/images/blog/pert-arac.webp",
    imageAlt: "Lastikler arasında bekleyen, ön tarafı ağır hasarlı pert araç",
    body: [
      { type: "p", text: "[Pert araç](/arac-alimi/pert-arac-alimi), onarım maliyetinin aracın değerine yakın veya üzerinde olması nedeniyle ekonomik onarımı uygun görülmeyen araçtır." },
      { type: "h2", text: "Pert kaydının değerlemeye etkisi" },
      { type: "p", text: "Pert kaydı, aracın değerini etkileyen önemli bir faktördür. Ancak nihai değer, aracın bütünü ve kullanılabilir parçaları dikkate alınarak belirlenir." },
      { type: "h2", text: "Pert araç satışında belge süreci" },
      { type: "p", text: "Pert kaydının türü devir adımlarını doğrudan belirler. Onarımı ekonomik görülmeyen ancak trafiğe çıkabilecek araçlarda normal noter devri yapılırken, ağır hasar kaydı işlenmiş araçlarda çekme belgesi veya hurda süreci gündeme gelir." },
      { type: "h2", text: "Pert türleri arasındaki fark" },
      { type: "table", header: ["Durum", "Trafiğe çıkabilir mi?", "Satış yolu"], rows: [
        ["Onarımı ekonomik olmayan (kısmi)", "Evet, onarım sonrası", "Noterde normal devir"],
        ["Ağır hasar kaydı", "Hayır", "Çekme belgesi ile devir"],
        ["Hurdaya ayrılan", "Hayır", "Hurda belgesi süreci"],
      ] },
      { type: "h2", text: "Sigortadan kalan araç (sovtaj) ne olur?" },
      { type: "p", text: "Kasko pert ödemesi sonrası aracı sigorta şirketine bırakmayıp kendinizde tutmayı seçtiyseniz, o araç hâlâ sizindir ve ayrıca satılabilir. Bu araçlar parça ve metal değeri üzerinden değerlenir; birçok araç sahibi bu kalemin farkında olmadığı için gelir kaybeder." },
      { type: "note", text: "Pert kaydı olan bir aracın satılamayacağı yaygın bir yanlış bilgidir. Kayıt, satışı engellemez; yalnızca izlenecek resmi yolu değiştirir." },
    ],
    faqs: [
      { q: "Pert kayıtlı araç satılabilir mi?", a: "Satılabilir. Kaydın türüne göre noter devri, çekme belgesi veya hurda süreci uygulanır; hangisinin geçerli olduğu değerlendirme sırasında netleştirilir." },
      { q: "Pert aracın değeri nasıl hesaplanır?", a: "Değer; aracın kullanılabilir parçaları, motor ve şanzıman durumu, model yılı ve metal değeri birlikte hesaplanarak belirlenir. Kaydın tutarı tek başına belirleyici değildir." },
    ],
    sample: false,
  },
  {
    slug: "calismayan-araci-satmanin-yollari",
    title: "Çalışmayan Aracı Satmanın Yolları",
    excerpt:
      "Marş almayan veya uzun süredir çalışmayan aracınızı değerlendirmek için izleyebileceğiniz adımlar.",
    category: "Araç Değerleme",
    date: "2026-04-10",
    readingMinutes: 4,
    image: "/images/blog/motor-arizali-arac.webp",
    imageAlt: "Motor arızası nedeniyle çalışmayan beyaz otomobil",
    body: [
      { type: "p", text: "[Çalışmayan araçlar](/arac-alimi/calismayan-arac-alimi) da değerlendirilebilir. Önemli olan aracın mevcut durumunu doğru aktarmaktır." },
      { type: "h2", text: "Arıza kaynağını bilmiyorsanız" },
      { type: "p", text: "Aracın neden çalışmadığını bilmeseniz dahi değerlendirme talebi oluşturabilirsiniz; arızayı tespit ettirmek satıcının yükümlülüğü değildir. Marş denemesinin kısa bir videosu, teklifin isabetini artırmak için genellikle yeterlidir." },
      { type: "h2", text: "Yaygın çalışmama nedenleri ve değere etkisi" },
      { type: "table", header: ["Neden", "Onarım maliyeti", "Değere etkisi"], rows: [
        ["Akü bitmiş / şarj tutmuyor", "Düşük", "Çok sınırlı"],
        ["Marş motoru veya alternatör", "Orta", "Sınırlı"],
        ["Debriyaj / şanzıman", "Yüksek", "Belirgin"],
        ["Motor arızası (hararet, sarma)", "Çok yüksek", "En yüksek etki"],
      ] },
      { type: "h2", text: "Tamir ettirip satmak mantıklı mı?" },
      { type: "p", text: "Genellikle hayır. Yüksek maliyetli onarımlar (motor, şanzıman) ikinci el fiyatına nadiren aynı oranda yansır; 60 bin liralık bir motor yenilemesi aracın satış değerini çoğu zaman o kadar artırmaz. Düşük maliyetli kalemlerde (akü, marş) ise onarım kendini amorti edebilir." },
      { type: "h2", text: "Uzun süre bekleyen araçlar" },
      { type: "p", text: "Aylarca hareketsiz kalan araçlarda akü, lastik, fren ve yakıt sistemi sorunları birikir; bekleme süresi uzadıkça değer düşer. Kullanmayacağınız bir aracı bekletmek yerine erken değerlendirmek, çoğu durumda daha yüksek getiri sağlar." },
      { type: "note", text: "Çalışmayan araçlarda çekici organizasyonu alıcıya aittir; aracı çalıştırmanız veya bir yere götürmeniz gerekmez." },
    ],
    faqs: [
      { q: "Marş almayan aracı çekiciye yüklemek zorunda mıyım?", a: "Hayır. Çekici bizim tarafımızdan organize edilir ve aracın bulunduğu adrese gelir; sizin bir işlem yapmanız gerekmez." },
      { q: "Motoru yanmış aracın değeri kalır mı?", a: "Kalır. Gövde, şanzıman, elektronik aksam ve iç donanım kullanılabilir durumdaysa aracın ciddi bir parça değeri vardır." },
    ],
    sample: false,
  },

  // --- Phase 6: question-title posts. Titles match real search queries
  // verbatim (İnsanlar Ayrıca Soruyor / AI Overview data, research pass
  // 2026-09-14 — see ~/MyRestProjects/ArabaAnahtarKelimeler/google-serp-*.md).
  // Each answers the question directly in the first paragraph, then links to
  // the matching Phase 3 cluster page.
  {
    slug: "hasarli-aracimi-satmak-istiyorum-nereye-satabilirim",
    title: "Hasarlı Aracımı Satmak İstiyorum — Nereye Satabilirim?",
    excerpt:
      "Hasarlı aracınızı ilan açmadan, doğrudan bir alıcıya satabilirsiniz. Seçenekleriniz, süreç adımları ve hazır bulundurmanız gereken bilgiler bu yazıda.",
    metaDescription:
      "Hasarlı aracınızı nereye satabileceğinizi mi merak ediyorsunuz? İlan siteleri, ihale platformları ve doğrudan alım yapan firmalar arasındaki farkı ve süreci anlatıyoruz.",
    metaKeywords:
      "hasarlı aracımı satmak istiyorum, hasarlı araç nereye satılır, hasarlı araç alan, hasarlı araç alım yapan yerler",
    category: "Hasarlı Araç",
    date: "2026-09-14",
    readingMinutes: 3,
    image: "/images/blog/hasarli-arac-online-teklif-sureci.webp",
    imageAlt: "Hasarlı aracını fotoğraflayıp online teklif sürecine başlayan kullanıcı",
    body: [
      { type: "p", text: "Hasarlı aracınızı doğrudan alım yapan firmalara satabilirsiniz; ilan açıp alıcı beklemenize gerek kalmaz. Araç bilgilerinizi ve fotoğraflarınızı paylaştığınızda değerlendirme yapılır, teklif iletilir ve anlaşma sağlanırsa noter devri ile süreç aynı gün tamamlanabilir." },
      { type: "h2", text: "Hangi Seçenekleriniz Var?" },
      { type: "p", text: "İkinci el ilan siteleri sağlam araçlar için uygundur ama hasarlı bir aracı bu platformlarda satmak zordur: alıcı kitlesi dardır, süreç yavaş ilerler ve pazarlık ilan üzerinden, yabancı kişilerle birebir yürür. Sigorta şirketleriyle çalışan ihale/eşleştirme platformları ise genellikle bireysel satıcıya değil kurumsal tarafa hizmet verir. Hasarlı araç alan firmalar, üçüncü bir seçenek olarak doğrudan alıcı rolünü üstlenir." },
      { type: "ul", items: [
        "İlan siteleri — geniş kitleye açık ama hasarlı araçta yavaş ve belirsiz",
        "İhale / eşleştirme platformları — çoğunlukla kurumsal tarafa hizmet eder",
        "Doğrudan alım yapan firmalar — tek muhatap, aracı bulunduğu yerden alır",
      ] },
      { type: "h2", text: "İlan Sitelerinde Neden Zorlanırsınız?" },
      { type: "p", text: "Sağlam bir aracı ilan sitesinde satmak günler sürebilir; hasarlı bir aracı satmaksa çoğu zaman haftalarca sürer. Fotoğrafları gören ilgililerin büyük kısmı hasarı öğrenince vazgeçer, geriye kalanlar ise yerinde görüşte fiyatı aşağı çekmeye çalışır. Her görüşme için ayrı randevu planlamak, aracı defalarca göstermek ve her seferinde pazarlığı baştan yapmak, özellikle aracınızı bir an önce elden çıkarmak istiyorsanız yıpratıcı bir süreçtir." },
      { type: "h2", text: "Doğrudan Satışta Süreç Nasıl İşler?" },
      { type: "ol", items: [
        "Araç bilgisi ve güncel fotoğrafların paylaşılması",
        "Bu bilgilere dayanan ön değerlendirme ve teklif",
        "Teklifin incelenip kabul edilmesi",
        "Noter devri ve ödemenin eş zamanlı tamamlanması",
        "Gerekiyorsa ücretsiz çekici ile teslim alma",
      ] },
      { type: "p", text: "Bu adımların hiçbiri aracın hasarsız veya çalışır olmasını şart koşmaz. Süreç, aracın mevcut durumuna göre şekillenir; sürülemeyen bir araç için taşıma planlaması, ilk değerlendirmeyle birlikte yapılır." },
      { type: "h2", text: "Hangi Bilgileri Hazır Bulundurmalısınız?" },
      { type: "p", text: "Değerlendirmenin isabetli olması, paylaştığınız bilginin eksiksizliğine bağlıdır. Aşağıdaki bilgiler elinizin altındaysa ön teklif çoğu zaman aynı gün gelir:" },
      { type: "ul", items: [
        "Marka, model, model yılı ve güncel kilometre",
        "Hasarın türü ve kapsamı (kaza, yangın, su baskını, mekanik arıza)",
        "Aracın çalışır durumda olup olmadığı",
        "Ruhsat durumu ve varsa ekspertiz/hasar kaydı",
      ] },
      { type: "note", text: "Hasar seviyesi ne olursa olsun değerlendirme yapılır; küçük çiziklerden ağır hasara kadar geniş bir aralık kapsam dahilindedir." },
      { type: "h2", text: "Teklifi Değerlendirirken Nelere Dikkat Etmelisiniz?" },
      { type: "p", text: "Gelen teklifi acele etmeden inceleyin. Şeffaf bir alıcı, fiyatın hangi bilgilere dayandığını açıklar ve rakamın nasıl oluştuğunu sorduğunuzda net cevap verir. Devirden önce kapora, dosya masrafı veya nakliye avansı isteyen bir muhatapla karşılaşırsanız temkinli olun." },
      { type: "ul", items: [
        "Ödeme, noter devriyle eş zamanlı yapılmalı — önce imza sonra ödeme değil",
        "Çekici ücreti kime ait, baştan netleşmeli",
        "Teklifin bağlayıcı olup olmadığı açıkça belirtilmeli",
      ] },
      { type: "p", text: "Noter devri sırasında yanınızda araç ruhsatı ve kimliğinizin bulunması yeterlidir; devir tek işlemde tamamlanır ve ödemeniz aynı anda elinize geçer. Aracınız sürülemiyor durumdaysa, teslim için çekici planlaması bu görüşmede netleşir ve masrafı standart olarak alıcıya aittir." },
      { type: "h2", text: "Hangi Hasar Türleri Kapsam Dahilinde?" },
      { type: "p", text: "\"Hasarlı araç\" tek bir kategori değildir; aracınızın durumu ne olursa olsun değerlendirme yapılır:" },
      { type: "ul", items: [
        "Kazalı — trafik kazası sonucu gövde veya mekanik hasar",
        "Ağır hasarlı — şase, tavan veya hava yastığı gibi kritik hasar",
        "Pert kayıtlı — sigortanın ekonomik olarak pert ilan ettiği araçlar",
        "Motor veya mekanik arızalı — çalışmayan, tutuk çalışan veya aktarma organı arızalı araçlar",
        "Yanmış veya sel hasarlı — kısmi/tam yangın veya su hasarı görmüş araçlar",
        "Hurda veya çekme belgeli — ekonomik ömrünü tamamlamış araçlar",
      ] },
      { type: "p", text: "Aracınızın durumu bu listede tam olarak karşılığını bulmuyorsa da başvurmaktan çekinmeyin; birden fazla hasar türü bir arada bulunan araçlar da normal bir başvuru gibi değerlendirilir. Örneğin hem kaza hasarı hem de motor arızası bulunan bir araç, iki ayrı başvuru gerektirmeden tek bir değerlendirmede ele alınır." },
      { type: "p", text: "Değerlendirme talebi oluşturmanın herhangi bir ön koşulu veya ücreti yoktur. Aracınızın markasını, modelini ve durumunu net şekilde anlattığınız sürece, süreç aynı gün içinde ilerleyebilir; fotoğrafların net ve aracın gerçek durumunu yansıtır olması, ilk teklifin yerinde görüşte değişmeden kalmasını sağlar." },
      { type: "p", text: "Aracınızın hasar türüne özel daha fazla bilgi ve sık sorulan sorular için [hasarlı araç alan](/) sayfamıza göz atabilir, ya da doğrudan fotoğraf göndererek değerlendirme talebi oluşturabilirsiniz." },
    ],
    faqs: [
      { q: "Ekspertiz raporum yok, yine de satabilir miyim?", a: "Evet. Ekspertiz raporu zorunlu değildir; varsa süreci hızlandırır ama olmadan da değerlendirme talebi oluşturabilirsiniz." },
      { q: "Sigorta süreci bitmeden aracımı satabilir miyim?", a: "Çoğu hasar türünde evet. Yalnızca pert kaydı söz konusuysa, sigortanın resmi kararı ve mülkiyetin netleşmesi beklenir." },
    ],
    sample: false,
  },

  {
    slug: "agir-hasarli-aracimi-nasil-satarim",
    title: "Ağır Hasarlı Aracımı Nasıl Satarım?",
    excerpt:
      "Ağır hasarlı, sürülemeyen bir aracı satmak sağlam bir araçtan farklı işler. Taşıma, değerlendirme ve devir adımlarını bu yazıda anlattık.",
    metaDescription:
      "Ağır hasarlı aracınızı nasıl satabileceğinizi mi merak ediyorsunuz? Sürülemeyen araçlarda taşıma, değerlendirme ve noter devri adımlarını anlatıyoruz.",
    metaKeywords:
      "ağır hasarlı aracımı nasıl satarım, ağır hasarlı araç alan, ağır hasarlı araç satmak, pert araç satmak",
    category: "Pert ve Ağır Hasar",
    date: "2026-09-14",
    readingMinutes: 3,
    image: "/images/blog/kazali-arac-agir-hasar.webp",
    imageAlt: "Gövdesi ağır şekilde deforme olmuş, sürülemeyen otomobil",
    body: [
      { type: "p", text: "Ağır hasarlı aracınızı, tıpkı sağlam bir araç gibi doğrudan bir alıcıya satabilirsiniz; tek fark, aracın sürülemiyor olması durumunda taşımanın da sürece dahil edilmesidir. Fotoğraf ve bilgi paylaşımının ardından değerlendirme yapılır, teklif verilir ve anlaşma sağlanırsa aracınız bulunduğu yerden alınır." },
      { type: "h2", text: "Ağır Hasarlı Araç Ne Demek?" },
      { type: "p", text: "Ağır hasarlı araç; gövdesinde, şasisinde veya ana mekanik aksamında ciddi düzeyde zarar oluşmuş, çoğu zaman sürülemeyecek durumdaki araçtır. Onarımı teknik olarak mümkün olsa bile maliyeti genellikle ekonomik değildir; bu da satmayı, onarıp kullanmaya kıyasla daha mantıklı bir seçenek hâline getirir. Tavan, şasi veya hava yastığı gibi kritik noktalarda hasar bulunması, aracı bu kategoriye sokan en tipik durumdur." },
      { type: "h2", text: "Onarım mı, Satış mı Daha Mantıklı?" },
      { type: "p", text: "Ağır hasarlı bir aracın onarımı, genellikle parça ve işçilik maliyeti aracın piyasa değerine yaklaştığı için ekonomik çıkmaz. Onarıp sattığınızda bile harcadığınız tutarı satış fiyatına aynı oranda yansıtmanız zordur. Bu nedenle çoğu araç sahibi için, aracı olduğu hâliyle değerlendirip satmak — hem zaman hem maliyet açısından — daha isabetli bir tercih olur." },
      { type: "p", text: "Onarım yolunu seçseniz bile, parça tedariki ve işçilik süresi belirsizlik taşır; bu süre boyunca araç kullanılamaz durumda kalır ve değer kaybetmeye devam eder. Satış tarafında ise süreç günler içinde, çoğu zaman aynı hafta tamamlanır." },
      { type: "p", text: "Bu karşılaştırmayı yapmak için yalnızca birkaç fotoğraf ve temel araç bilgisi yeterlidir; onarım teklifi almadan önce, satış durumunda ne kadar bir rakamla karşılaşacağınızı görmüş olursunuz. Bu, hiçbir şekilde sizi bağlayan bir adım değildir." },
      { type: "h2", text: "Sürülemeyen Aracı Nasıl Teslim Edersiniz?" },
      { type: "p", text: "Aracınız hareket etmiyor olsa bile bir yere götürmenize gerek yoktur. Taşıma seçenekleri, değerlendirme aşamasında konuma göre planlanır ve genellikle çekici masrafı alıcı tarafından karşılanır." },
      { type: "ul", items: [
        "Aracın bulunduğu adresten alınması",
        "Site veya kapalı otoparklardan çıkarma dahil planlama",
        "Çekici ücretinin alıcıya ait olması (standart uygulama)",
      ] },
      { type: "h2", text: "Hangi Durumlar Ağır Hasarlı Sayılır?" },
      { type: "ul", items: [
        "Tavan veya şaside deformasyon",
        "Hava yastığının açılmış olması",
        "Çoklu bölge hasarı (ön + yan, arka + tavan gibi)",
        "Aracın kendi gücüyle hareket edememesi",
      ] },
      { type: "h2", text: "Değerlendirme Sürecinde Nelere Bakılır?" },
      { type: "ul", items: [
        "Şase veya karoser deformasyon derecesi",
        "Aracın sürülebilir olup olmadığı",
        "Ana mekanik aksamın etkilenip etkilenmediği",
        "Parça bütünlüğü ve kullanılabilir donanım",
      ] },
      { type: "p", text: "Fiyatı en çok bu dört unsur birlikte belirler. Sabit bir yüzde veya formül kullanılmaz; hasarın şase/taşıyıcı yapıya ulaşıp ulaşmadığı ile aracın sürülüp sürülemediği, aynı hasar seviyesindeki iki aracı bile farklı bir bant aralığına taşıyabilir." },
      { type: "h2", text: "Pert Kaydı Varsa Ne Değişir?" },
      { type: "p", text: "Ağır hasarlı bir araç, sigorta tarafından resmi olarak pert de ilan edilmiş olabilir. Bu durumda satış hâlâ mümkündür, ancak sigortanın pert kararı ve araç mülkiyetinin netleşmiş olması gerekir. Bu iki koşul netleşmeden nihai teklif verilemez; sürecin doğal bir parçasıdır." },
      { type: "note", text: "Pert kaydı bulunan araçlar hakkında daha fazla bilgi için [pert araç alan](/pert-arac-alan) sayfamıza göz atabilirsiniz." },
      { type: "h2", text: "Satış Sürecinde Sizden Ne İstenir?" },
      { type: "p", text: "Süreç, sağlam bir aracın satışından belge açısından farklı değildir: araç ruhsatı ve devir sırasında kimlik yeterlidir. Varsa ekspertiz raporu veya sigorta hasar dosyası, değerlendirmeyi daha isabetli hâle getirir ama şart değildir. Aracın rehinli olması durumunda, devirden önce borcun kapatılması ve şerhin kaldırılması gerekir; bu adım devir randevusu planlanırken birlikte çözülür." },
      { type: "p", text: "Aracınız sürülemiyor, gövdesi ağır hasarlı veya pert kayıtlı olsa bile değerlendirme talebi oluşturmanız için hiçbir engel yok. Fotoğraf ve bilgi paylaşımıyla süreç başlar, taşıma ihtiyacı da aynı görüşmede netleşir." },
      { type: "p", text: "Onarım kararını vermeden önce, olduğu hâliyle alacağınız teklifi görmenizde fayda var: bazı durumlarda satış, onarım masrafına girmekten daha kârlı çıkar. Bu karşılaştırmayı yapabilmeniz için ön değerlendirme her zaman ücretsizdir ve sizi hiçbir şekilde bağlamaz." },
      { type: "p", text: "Aracınızın fotoğraflarını ve bilgilerini paylaştığınızda, gövdenin hangi bölgesinin etkilendiğini ve aracın sürülüp sürülemediğini belirtmeniz değerlendirmeyi hızlandırır. Bu bilgiler ne kadar net olursa, ilk teklif de gerçek duruma o kadar yakın çıkar." },
      { type: "p", text: "Fotoğraf çekerken aracın dört köşesini, hasarlı bölgelerin yakın çekimini ve motor bölmesini kadraja alın; şase numarasının okunaklı bir görüntüsü de ilk değerlendirmeyi güçlendirir. Araç sürülemiyorsa bile, mevcut hâliyle çekilmiş net fotoğraflar isabetli bir teklif almanız için yeterlidir." },
    ],
    faqs: [
      { q: "Aracım çekiciyle taşınması gereken durumda, yine de teklif alabilir miyim?", a: "Evet. Taşıma ihtiyacı değerlendirmeyi engellemez; çekici planlaması konuma göre ayrıca yapılır." },
      { q: "Şasesi hasarlı araçları da alıyor musunuz?", a: "Evet. Şase veya karoser hasarı olan araçlar da kapsam dahilindedir; hasarın derecesi değerlendirmeye yansıtılır." },
    ],
    sample: false,
  },

  {
    slug: "pert-aracimi-satabilir-miyim",
    title: "Pert Aracımı Satabilir Miyim?",
    excerpt:
      "Evet, pert kayıtlı bir aracı satmak mümkün. Hangi koşulların netleşmesi gerektiğini ve satış sürecinin nasıl işlediğini anlattık.",
    metaDescription:
      "Pert aracımı satabilir miyim? Evet — sigorta kaydı ve mülkiyet netleştikten sonra pert aracınızı doğrudan satabilirsiniz. Süreç ve koşullar bu yazıda.",
    metaKeywords:
      "pert aracımı satabilir miyim, pert araç satılır mı, pert araç alan, pert araç alım yapan yerler",
    category: "Pert ve Ağır Hasar",
    date: "2026-09-14",
    readingMinutes: 3,
    image: "/images/blog/pert-arac-sigorta-belgeleri-kapak.webp",
    imageAlt: "Sigorta belgeleriyle birlikte değerlendirmeye hazırlanan pert kayıtlı araç",
    body: [
      { type: "p", text: "Evet, pert kayıtlı aracınızı satabilirsiniz. Tek koşul, sigorta şirketinin aracı resmi olarak pert ilan etmiş olması ve araç mülkiyetinin netleşmiş olmasıdır; bu iki şart sağlandığında doğrudan bir alıcıya satış yapabilir, onarıma veya uzun bir ihale sürecine girmeden aracınızı nakde çevirebilirsiniz." },
      { type: "h2", text: "Pert Kaydı Satışı Neden Engellemez?" },
      { type: "p", text: "Pert, aracın kullanılamaz olduğu anlamına gelmez; sigorta şirketinin onarım maliyetini ekonomik bulmadığı anlamına gelir. Motor, şanzıman, elektronik aksam ve iç donanım gibi kullanılabilir parçalar çoğu zaman hâlâ değer taşır. Bu nedenle pert kayıtlı araçlar için özel olarak değerlendirme yapan alıcılar vardır." },
      { type: "p", text: "Pert kaydını satıştan önce gizlemeye çalışmak da gereksizdir: kayıt zaten TRAMER sisteminde görünür ve şeffaf bir alıcı bunu zaten sorgular. Kaydı açıkça paylaşmak, hem yasal açıdan doğru hem de sürecin daha hızlı ilerlemesini sağlayan bir yaklaşımdır." },
      { type: "p", text: "Bazı araç sahipleri pert kaydını gördüklerinde aracı hemen hurdaya yönlendirmeyi düşünür; oysa pert ile hurda farklı kategorilerdir ve pert bir aracın çoğu zaman hurdadan daha yüksek bir değeri vardır. Bu ayrımı netleştirmeden karar vermek, elinizdeki değeri gözden kaçırmanıza yol açabilir." },
      { type: "p", text: "Karar vermeden önce her iki yolu da (hurdaya ayırma ve pert olarak satış) karşılaştırmanız, doğru seçim için en sağlıklısıdır; ikisi için de değerlendirme talebi oluşturmak ücretsizdir ve sizi bağlamaz." },
      { type: "h2", text: "Pert Total ile Pert Muhtemel Farkı" },
      { type: "p", text: "Pert kaydı genellikle iki alt kategoriye ayrılır ve bu ayrım satış seçeneklerinizi etkiler:" },
      { type: "ul", items: [
        "Pert Total (Tam Pert): Onarımı teknik veya ekonomik olarak mümkün değildir; araç genellikle olduğu gibi veya parça değeri üzerinden değerlendirilir.",
        "Pert Muhtemel (Ekonomik Pert): Onarım teknik olarak mümkündür ama maliyeti aracın değerine yakındır; bu araçlar olduğu gibi satılabileceği gibi onarılıp da değerlendirilebilir.",
      ] },
      { type: "p", text: "Hangi kategoride olursanız olun, aracı olduğu hâliyle ve tek seferde satmak — onarım riskine ve uzun bekleme sürecine girmeden — çoğu araç sahibi için en pratik seçenektir." },
      { type: "h2", text: "Satmadan Önce Netleşmesi Gereken İki Şey" },
      { type: "ul", items: [
        "Sigorta şirketinin resmi pert kararı — kaza sonrası süreç henüz tamamlanmadıysa beklenmesi gerekir",
        "Araç mülkiyetinin netliği — rehin, haciz veya ortak sahiplik gibi durumların çözülmüş olması",
      ] },
      { type: "p", text: "Bu iki koşul netleşmeden nihai teklif verilemez; ön değerlendirme yine de yapılabilir, ancak devir ve ödeme bu netleşmenin ardından planlanır." },
      { type: "h2", text: "Sovtaj Bedeli Düşülmüşse Ne Olur?" },
      { type: "p", text: "Sigortanız, pert araç için tazminat öderken hurda/hasarlı değerini (sovtaj bedelini) tazminattan düşmüş olabilir. Bu durum satışınızı engellemez; sovtaj bedeli düşülerek ödeme almış araçlar da aynı şekilde değerlendirmeye alınır." },
      { type: "h2", text: "Satış Süreci Nasıl İşler?" },
      { type: "ol", items: [
        "Araç bilgisi ve fotoğrafların paylaşılması",
        "Varsa pert tutanağı veya eksper raporunun iletilmesi",
        "Sigorta kararı ve mülkiyet netleştikten sonra nihai teklifin verilmesi",
        "Noter devri ve ödemenin eş zamanlı tamamlanması",
      ] },
      { type: "note", text: "Pert araçlarla ilgili daha fazla bilgi, tanım ve sık sorulan sorular için [pert araç alan](/pert-arac-alan) sayfamıza göz atabilirsiniz." },
      { type: "h2", text: "Pert Aracın Değeri Nasıl Belirlenir?" },
      { type: "p", text: "Sabit bir yüzde veya formül kullanılmaz. Aracın markası, modeli, pert kaydındaki hasar kapsamı ve kullanılabilir parça/mekanik değeri birlikte değerlendirilir. Sovtaj bedeli düşülerek sigortadan ödeme almış araçlar da bu kapsamda, mevcut fiziki durumuna göre teklif alır." },
      { type: "h2", text: "Pert Aracınızı Kime Satmalısınız?" },
      { type: "p", text: "İlan sitelerinde pert bir araca alıcı bulmak zordur; çoğu bireysel alıcı pert kaydından çekinir ve süreç uzar. Sigorta şirketleriyle çalışan ihale platformları ise genellikle bireysel satıcıya değil kurumsal tarafa hizmet verir. Pert araçlar için özel olarak değerlendirme yapan doğrudan alıcılar, bu iki seçeneğin ortasında kalan, hızlı ve tek muhataplı bir yol sunar." },
      { type: "h2", text: "Devir Aşamasında Nelere İhtiyacınız Olur?" },
      { type: "p", text: "Standart bir devirde araç ruhsatı ve kimlik yeterlidir. Pert kayıtlı araçlarda ek olarak sigorta şirketinin pert kararını gösteren belge veya eksper raporu istenebilir; bu belge, teklifin gerçekçi ve sigorta süreciyle uyumlu olmasını sağlar. Aracın rehinli olması durumunda, devirden önce borcun kapatılması ve şerhin kaldırılması gerekir." },
      { type: "p", text: "Ödemenin devir imzasıyla eş zamanlı yapılması esastır; önce imza sonra ödeme gibi düzenler risklidir. Ciddi bir alıcı, devir tamamlanırken ödemeyi elinize ulaştırır ve öncesinde sizden kapora veya dosya masrafı talep etmez." },
      { type: "p", text: "Özetle: pert kaydı bir aracı satılamaz hâle getirmez, yalnızca süreci sigorta tarafıyla uyumlu şekilde planlamanızı gerektirir. Bu iki koşul sağlandığında, aracınızı olduğu gibi ve tek seferde satmak mümkündür." },
    ],
    faqs: [
      { q: "Pert aracımı onarmadan satabilir miyim?", a: "Evet. Aracınızı mevcut durumuyla, onarmadan satabilirsiniz; bu en hızlı ve en pratik yöntemdir." },
      { q: "Pert kaydı aracın değerini tamamen sıfırlar mı?", a: "Hayır. Pert kaydı değeri düşürür ama sıfırlamaz; kullanılabilir parça ve mekanik değer üzerinden gerçekçi bir teklif oluşturulur." },
    ],
    sample: false,
  },

  {
    slug: "hurda-aracimi-nereye-satabilirim",
    title: "Hurda Aracımı Nereye Satabilirim?",
    excerpt:
      "Hurda aracınızı resmi belgeli bir işlemle doğrudan satabilirsiniz. Hurdaya ayırmadan önce netleştirmeniz gereken tek koşulu ve süreci anlattık.",
    metaDescription:
      "Hurda aracınızı nereye satabileceğinizi mi merak ediyorsunuz? Resmi hurda belgeli işlem, MTV borcu şartı ve satış süreci bu yazıda.",
    metaKeywords:
      "hurda aracımı nereye satabilirim, hurda araç alan, hurda araç alım yapan yerler, hurdaya araç satmak",
    category: "Hurda ve Çekme Belgeli",
    date: "2026-09-14",
    readingMinutes: 3,
    image: "/images/blog/hurda-arac-fiyatlari-kapak.webp",
    imageAlt: "Hurdaya ayrılmayı bekleyen, ekonomik ömrünü tamamlamış eski araç",
    body: [
      { type: "p", text: "Hurda aracınızı doğrudan hurda araç alan firmalara satabilirsiniz; resmi hurda belgeli işlem süreç boyunca sizinle birlikte planlanır. Tek koşul, hurdaya ayırmadan önce aracın MTV (Motorlu Taşıtlar Vergisi) borcunun ve varsa trafik cezalarının kapatılmış olmasıdır." },
      { type: "h2", text: "Hurdaya Ayırmadan Önce Ne Yapmalısınız?" },
      { type: "p", text: "Hurda devri resmi bir işlemdir ve aracın üzerinde MTV borcu veya trafik cezası varken tamamlanamaz. Bu borçları devir öncesinde kapatmak, süreci hızlandıran ilk adımdır." },
      { type: "ul", items: [
        "MTV borcunuzu e-Devlet üzerinden Gelir İdaresi Başkanlığı sorgu ekranından kontrol edin",
        "Varsa trafik cezalarını İçişleri Bakanlığı sorgu ekranından görüntüleyip kapatın",
        "Borç kalmadığını gösteren belgeyi devir randevusuna götürün",
      ] },
      { type: "note", text: "Bu sorgular e-Devlet üzerinden ücretsizdir; hizmet adı zaman zaman güncellenebilir, bulamazsanız \"MTV borç sorgulama\" anahtar kelimesiyle aratmanız en hızlı yoldur." },
      { type: "p", text: "Borç durumunu önceden netleştirmek yalnızca devri hızlandırmaz; teklif aşamasında da netlik sağlar. Borcu belirsiz bir araç için verilen ön değerlendirme, borç kapatıldıktan sonra değişebilir; bu yüzden mümkünse sorguyu başvurudan önce yapmanız önerilir." },
      { type: "h2", text: "Hurda Araç Alan Firma ile Hurdacı Arasındaki Fark Nedir?" },
      { type: "p", text: "\"Hurdacı\" günlük dilde sık kullanılan bir terimdir ve hurda araç alan firmalarla aynı ihtiyacı karşılar. Fark, sürecin resmi belgeli ve şeffaf ilerlemesidir: hurda araç alan firmalar, aracın hurda belgesini düzenli olarak çıkarır ve trafikten çıkış işlemini sizinle birlikte tamamlar." },
      { type: "h2", text: "Hurda Belgesi Düzenlendikten Sonra Ne Olur?" },
      { type: "p", text: "Hurda devri resmi olarak tamamlandığında araç trafikten çıkar ve sizinle ilgili yükümlülükler sona erer: MTV mükellefiyetiniz kapanır, trafik sigortası yenileme zorunluluğunuz kalmaz. Devir belgesinin bir nüshasını saklamanız, ileride araçla ilgili bir bildirim gelmesi ihtimaline karşı yeterlidir." },
      { type: "h2", text: "Hurda Aracın Diğer Satış Seçenekleri" },
      { type: "p", text: "Hurda aracınızı mahalledeki bir hurdacıya, yetkili geri dönüşüm tesisine veya doğrudan alım yapan bir firmaya satabilirsiniz. Mahalle hurdacıları genellikle metal ağırlığına göre hızlı ama düşük bir rakam sunar ve resmi belge süreciyle ilgilenmeyebilir; bu durumda hurda devrini kendinizin takip etmesi gerekebilir. Doğrudan alım yapan firmalar ise hem değerlendirmeyi hem resmi devri tek elden yürütür, böylece MTV ve trafikten çıkış sürecini ayrıca takip etmek zorunda kalmazsınız." },
      { type: "h2", text: "Satış Süreci Nasıl İşler?" },
      { type: "ol", items: [
        "Araç bilgisi ve fotoğrafların paylaşılması",
        "Parça ve metal değerine göre değerlendirme ve teklif",
        "MTV borcu / trafik cezası kontrolü",
        "Hurda belgeli devrin tamamlanması ve ödeme",
      ] },
      { type: "p", text: "Fiyatı en çok aracın kullanılabilir parça ve metal değeri belirler; marka, model ve ağırlık bu değeri doğrudan etkiler. Sabit bir rakam yoktur — güncel fotoğraf ve bilgi paylaşarak aracınıza özel bir değerlendirme alabilirsiniz." },
      { type: "h2", text: "Çekme Belgeli Hurda Araçlar İçin Fark Var mı?" },
      { type: "p", text: "Trafikten çekilmiş, çekme belgeli bir aracı hurdaya ayırmak istiyorsanız süreç aynıdır; tek fark, çekme belgesinin devir sırasında ruhsatla birlikte ibraz edilmesidir. Belgenin düzenlenme nedeni (hasar, arıza veya kayıt sorunu) değerlendirmeyi etkilemez, yalnızca başvuru sırasında paylaşmanız faydalı bir bilgidir." },
      { type: "p", text: "Aracınız uzun süredir bir yerde atıl duruyorsa, hurdaya ayırma kararını geciktirmemekte fayda var: açık alanda bekleyen araçlarda korozyon ve parça kaybı zamanla artar, bu da kullanılabilir değeri düşürür. MTV ve ceza durumunu netleştirip erken başvurmak, genellikle daha yüksek bir teklifle sonuçlanır." },
      { type: "p", text: "Aracın bulunduğu yerden alınması standart uygulamadır; sizin bir yere götürmeniz gerekmez. Çekici, değerlendirme ve anlaşma sonrası konuma göre planlanır ve masrafı alıcı tarafından karşılanır." },
      { type: "h2", text: "Aracın Ruhsatı Kayıpsa Ne Olur?" },
      { type: "p", text: "Ruhsatın kaybolmuş olması hurda başvurusunu engellemez; kayıp ruhsat için trafik tescil kuruluşundan veya e-Devlet üzerinden yeni bir nüsha çıkarılabilir. Bu adım, devir randevusu planlanmadan önce tamamlanması gereken bir detaydır ve değerlendirme aşamasında size hatırlatılır." },
      { type: "p", text: "Benzer şekilde araç sizin adınıza değil, örneğin bir yakınınızın adına kayıtlıysa da satış mümkündür; bu durumda ruhsat sahibinin kendisinin devir randevusunda bulunması ya da noterden düzenlenmiş bir satış vekâletiyle işlem yapılması gerekir." },
      { type: "p", text: "Tüm bu belge ve borç kontrollerini tek tek takip etmek zorunda değilsiniz; başvurunuzu oluşturduğunuzda hangi adımın ne zaman gerektiği size açıkça anlatılır ve süreç birlikte planlanır." },
      { type: "p", text: "Atıl durumda uzun süre bekleyen araçlar zamanla daha da yıpranır ve değer kaybeder. Aracınızı hurdaya ayırmaya karar verdiyseniz, MTV/ceza durumunu netleştirip erken değerlendirmek genellikle daha yüksek getiri sağlar." },
    ],
    faqs: [
      { q: "MTV borcum varken değerlendirme talebi oluşturabilir miyim?", a: "Evet. Değerlendirme ve teklif aşamasında borç şart değildir; yalnızca hurda devrinin resmi olarak sonuçlanabilmesi için devir öncesinde kapatılması gerekir." },
      { q: "Hurda belgesi kim tarafından düzenlenir?", a: "Hurda belgesi, resmi hurda devri sırasında düzenlenir; süreç ve gerekli adımlar değerlendirme aşamasında size açıklanır." },
    ],
    sample: false,
  },

  {
    slug: "hurdaci-arabayi-kaca-alir",
    title: "Hurdacı Arabayı Kaça Alır?",
    excerpt:
      "Hurda araç fiyatı için sabit bir rakam yoktur; fiyatı belirleyen gerçek etkenler ve gerçekçi bir teklif nasıl alınır, bu yazıda anlattık.",
    metaDescription:
      "Hurdacı arabayı kaça alır? Sabit bir fiyat yoktur — marka, model, ağırlık ve parça değeri fiyatı nasıl belirler, bu yazıda anlatıyoruz.",
    metaKeywords:
      "hurdacı arabayı kaça alır, hurda araç fiyatları, hurda araç değeri, hurda araç alan firmalar",
    category: "Hurda ve Çekme Belgeli",
    date: "2026-09-14",
    readingMinutes: 3,
    image: "/images/blog/hurda-metal-parca-bazli-degerleme-infografik.webp",
    imageAlt: "Hurda aracın parça ve metal değerine göre fiyatlandırılmasını gösteren infografik",
    body: [
      { type: "p", text: "Sabit bir rakam yoktur; hurdacının bir aracı kaça aldığı, aracın markası, model yılı, ağırlığı ve kullanılabilir parça durumuna göre değişir. Aynı yaştaki iki araç bile, birinin motoru veya elektronik aksamı sağlam kaldıysa farklı fiyat alabilir." },
      { type: "h2", text: "Fiyatı Belirleyen Gerçek Etkenler" },
      { type: "ul", items: [
        "Aracın ağırlığı ve metal değeri — daha ağır araçlar genellikle daha yüksek hurda değeri taşır",
        "Kullanılabilir parça durumu — motor, şanzıman, elektronik aksam sağlamsa değeri artırır",
        "Marka ve model — bazı parçalara ikinci el piyasada talep daha yüksektir",
        "Güncel hurda metal fiyatları — piyasa koşullarına göre dalgalanabilir",
      ] },
      { type: "p", text: "Bu yüzden telefonda veya internette gördüğünüz \"kilogram başına şu kadar\" gibi genel rakamlar gerçek bir teklifi yansıtmaz; aracınızın gerçek durumu görülmeden verilen her rakam yaklaşıktır." },
      { type: "p", text: "Bölgeye göre de küçük farklar olabilir; hurda metal fiyatları ve taşıma mesafesi, aracın bulunduğu konuma göre teklifi bir miktar etkileyebilir. Yine de belirleyici olan, aracın markası ve kullanılabilir parça durumudur — konum bu tabloda ikincil bir etkendir." },
      { type: "h2", text: "Fiyatı Artıran Durumlar" },
      { type: "ul", items: [
        "Motor, şanzıman ve elektronik aksamın büyük ölçüde sağlam olması",
        "Lastik, akü veya cam gibi parçaların kullanılabilir durumda olması",
        "Aracın kapalı veya korunaklı bir alanda bekletilmiş olması",
        "Belgelerin (ruhsat, varsa servis kayıtları) eksiksiz olması",
      ] },
      { type: "p", text: "Bu etkenlerin hiçbiri tek başına belirleyici değildir; hepsi bir arada değerlendirilir. Bu yüzden aracınızda bu maddelerden biri veya birkaçı eksik olsa da başvurmaktan çekinmeyin — değerlendirme yine de yapılır." },
      { type: "p", text: "Net bir rakam öğrenmenin en hızlı yolu, aracın fotoğraflarını ve temel bilgilerini paylaşmaktır; bu şekilde tahmini bir aralık yerine, aracınıza özel, gerçek durumunu yansıtan bir teklifle karşılaşırsınız ve süreç genellikle aynı gün içinde ilerler." },
      { type: "h2", text: "Fiyatı Düşüren Durumlar" },
      { type: "ul", items: [
        "Eksik veya sökülmüş parçalar (motor, şanzıman, elektronik aksam)",
        "Ağır korozyon veya gövde çürümesi",
        "Uzun süre açık alanda, korunmasız bekletilmiş olması",
        "MTV borcu veya trafik cezası bulunması (devri geciktirir, teklifi değil ama süreci etkiler)",
      ] },
      { type: "h2", text: "Online Sorgu ile Gerçek Teklif Arasındaki Fark" },
      { type: "p", text: "İnternette dolaşan hurda fiyat hesaplayıcıları, yalnızca güncel metal fiyatına ve ortalama ağırlığa dayanır; aracınızın markasını, kullanılabilir parçalarını veya genel durumunu hesaba katmaz. İki farklı araç aynı ağırlıkta olsa bile, biri motor ve elektronik aksamını koruyorsa çok daha yüksek bir teklif alabilir. Bu nedenle online bir hesaplayıcının verdiği rakamı kesin kabul etmek yerine, gerçek bir değerlendirme talep etmek daha sağlıklıdır." },
      { type: "h2", text: "Gerçekçi Bir Teklif Nasıl Alırsınız?" },
      { type: "p", text: "En sağlıklı yöntem, aracın güncel fotoğraflarını ve bilgilerini paylaşarak değerlendirme talebi oluşturmaktır. Bu şekilde, aracınızın gerçek durumuna göre hesaplanmış bir rakamla karşılaşırsınız — genel bir tahminle değil." },
      { type: "ol", items: [
        "Marka, model, model yılı bilgisini paylaşın",
        "Aracın güncel fotoğraflarını gönderin (dört köşe + iç mekân)",
        "Varsa eksik veya sökülmüş parçaları belirtin",
        "Değerlendirme sonrası net teklifi inceleyin",
      ] },
      { type: "h2", text: "Hurdaya Ayırmadan Önce Unutmayın" },
      { type: "p", text: "Hurda devri resmi bir işlemdir ve aracın MTV borcu ile varsa trafik cezalarının kapatılmış olmasını gerektirir. Bu adım tamamlanmadan hurda devri resmi olarak sonuçlandırılamaz; teklif aşamasında bu konuda da bilgilendirilirsiniz." },
      { type: "h2", text: "Çekme Belgeli Araçlarda Fiyat Değişir mi?" },
      { type: "p", text: "Trafikten çekilmiş, çekme belgeli bir aracın hurda değeri de aynı kriterlerle belirlenir; belgenin kendisi fiyatı doğrudan değiştirmez, önemli olan aracın fiziki durumu ve kullanılabilir parça değeridir. Çekme belgesinin düzenlenme nedeni (hasar mı, arıza mı, kayıt sorunu mu) değerlendirme sırasında sorulan bir bilgidir." },
      { type: "note", text: "Hurda araç değerlendirmesi ve süreç hakkında daha fazla bilgi için [hurda araç alan](/hurda-arac-alan) sayfamıza göz atabilirsiniz." },
      { type: "p", text: "Fiyat teklifini kabul etmeden önce, rakamın neyi kapsadığını sorun: çekici masrafı dahil mi, ödeme devirle aynı anda mı yapılıyor? Şeffaf bir alıcı bu sorulara net cevap verir ve devirden önce sizden herhangi bir ücret talep etmez." },
      { type: "p", text: "Birden fazla yerden teklif almak mantıklıdır, ancak aşırı düşük veya aşırı yüksek görünen tekliflere de temkinli yaklaşın; gerçekçi bir teklif, aracın markası, model yılı ve fiziki durumuyla tutarlı bir aralıkta olur." },
      { type: "p", text: "Kısacası: hurdacının bir arabayı kaça alacağını önceden, aracı görmeden kesin olarak söylemek mümkün değildir, ama aracınızın markasını, model yılını ve fiziki durumunu paylaştığınızda size özel, gerçekçi bir rakamla karşılaşırsınız." },
    ],
    faqs: [
      { q: "Hurda araç fiyatı kilogram üzerinden mi hesaplanır?", a: "Ağırlık bir etkendir ama tek etken değildir; kullanılabilir parça durumu ve marka/model de fiyatı doğrudan etkiler." },
      { q: "Eksik parçalı bir aracın hurda değeri düşer mi?", a: "Evet. Eksik veya sökülmüş parçalar, aracın toplam kullanılabilir değerini azaltır; bu durumu başvuru sırasında belirtmeniz değerlendirmeyi netleştirir." },
    ],
    sample: false,
  },

  {
    slug: "pert-araclarin-satisi-yasaklandi-mi",
    title: "Pert Araçların Satışı Yasaklandı Mı?",
    excerpt:
      "Hayır, pert araçların satışı yasak değildir. Sigorta kaydı ve mülkiyet netleştikten sonra pert bir aracı satmak tamamen mümkündür.",
    metaDescription:
      "Pert araçların satışı yasaklandı mı? Hayır — sigorta kaydı ve mülkiyet netleştikten sonra pert aracınızı satmanız yasal olarak mümkündür.",
    metaKeywords:
      "pert araçların satışı yasaklandı mı, pert araç satışı yasak mı, pert araç satılır mı, pert araç alan",
    category: "Pert ve Ağır Hasar",
    date: "2026-09-14",
    readingMinutes: 3,
    image: "/images/blog/pert-arac-hizli-teklif-infografik.webp",
    imageAlt: "Pert kayıtlı aracın satış ve teklif sürecini gösteren infografik",
    body: [
      { type: "p", text: "Hayır, pert araçların satışı yasaklanmadı. Sigorta şirketi tarafından resmi olarak pert kaydı düşülmüş bir aracı, mülkiyet netleştikten sonra satmak tamamen yasal ve mümkündür. Bu konudaki karışıklık genellikle pert kaydının aracı \"satılamaz\" hâle getirdiği yanılgısından kaynaklanır." },
      { type: "h2", text: "Bu Yanılgı Nereden Geliyor?" },
      { type: "p", text: "Pert kelimesi, onarım maliyetinin aracın değerine yaklaştığı veya onu aştığı durumlarda kullanılır; bu bir yasak değil, sigortanın ekonomik bir değerlendirmesidir. Araç fiziken hâlâ mevcuttur, ruhsatı vardır ve mülkiyeti size aittir — dolayısıyla satma hakkınız devam eder." },
      { type: "p", text: "Karışıklık genellikle \"pert\" ile \"trafiğe çıkamaz\" kavramlarının birbirine karıştırılmasından kaynaklanır. Pert, sigortanın araç hakkında verdiği ekonomik bir karardır; aracın trafiğe çıkıp çıkamayacağı ayrı bir konudur ve yalnızca aracın fiziken sürülebilir olup olmadığına bağlıdır. Sürülemeyen bir araç çekme belgesiyle satılır, sürülebilen pert bir araç ise normal şekilde devredilir." },
      { type: "p", text: "Böyle bir yasağı öngören resmi bir düzenleme bulunmuyor. Konuyla ilgili güncel ve doğru bilgi için, herhangi bir mevzuat değişikliği iddiasında resmi kurumların duyurularına bakmak her zaman en sağlıklı yoldur." },
      { type: "h2", text: "Pert Kaydı ile Hasar Kaydı Aynı Şey mi?" },
      { type: "p", text: "Hayır. Hasar kaydı, sigortadan ödeme yapılmış her olayı kapsayan geniş bir kategoridir ve küçük bir cam veya far hasarı bile bu kayda girebilir. Pert ise çok daha kritik, ayrı bir sınıflandırmadır ve yalnızca onarım maliyeti aracın değerine yaklaştığında veya kritik bölgelerde hasar oluştuğunda uygulanır. Bir aracın hasar kaydı olması, o aracın pert olduğu anlamına gelmez." },
      { type: "p", text: "Bu ayrımı bilmek, aracınızın gerçek durumunu doğru aktarmanız açısından önemlidir: yalnızca hasar kaydı olan bir araç ile resmi pert kaydı bulunan bir araç, değerlendirme sürecinde farklı ele alınır ve farklı bir bant aralığında teklif alır." },
      { type: "p", text: "Aracınızın hangi kategoriye girdiğinden emin değilseniz, elinizdeki bilgi ve belgeleri (varsa sigorta yazışmaları, ekspertiz raporu) paylaşmanız yeterlidir; hangi durumda olduğunuz değerlendirme sırasında netleştirilir." },
      { type: "h2", text: "Satmadan Önce Hangi İki Şey Netleşmeli?" },
      { type: "ul", items: [
        "Sigorta şirketinin resmi pert kararının kesinleşmiş olması",
        "Araç mülkiyetinin net olması (rehin, haciz veya ortak sahiplik gibi durumların çözülmüş olması)",
      ] },
      { type: "p", text: "Bu iki koşul sağlandığında satış önünde hiçbir engel kalmaz. Süreç, sigorta tarafıyla uyumlu şekilde ilerlediği için biraz daha fazla belge gerektirebilir, ama yasal bir kısıtlama söz konusu değildir." },
      { type: "h2", text: "Ağır Hasarlı (Pert) ile Hurda Belgeli Arasındaki Fark" },
      { type: "p", text: "Pert araçlar, hurda belgeli araçlarla sık karıştırılır ama ikisi farklı kategorilerdir:" },
      { type: "ul", items: [
        "Ağır Hasarlı (Pert): Onarımı teknik olarak mümkün olan, ancak maliyeti aracın değerine yaklaşan ya da tavan/şasi/hava yastığı gibi kritik noktalarında hasar bulunan araçlar.",
        "Hurda Belgeli: Onarımı teknik olarak mümkün olmayan, yalnızca parça veya hurda değeri taşıyan araçlar.",
      ] },
      { type: "p", text: "İki kategori de satılabilir; yalnızca süreç ve düzenlenecek belge farklıdır." },
      { type: "h2", text: "Peki Hangi Araçlar Gerçekten Satılamaz?" },
      { type: "p", text: "Pert kaydı satışı engellemez, ama bazı durumlar gerçekten satışı durdurur: araç üzerinde çözülmemiş bir haciz veya rehin şerhi varsa, mülkiyet birden fazla kişi arasında anlaşmazlıksa ya da sigortanın pert kararı henüz kesinleşmediyse devir tamamlanamaz. Bunlar pert kaydından kaynaklanan değil, herhangi bir araç satışında geçerli olan genel kısıtlamalardır." },
      { type: "h2", text: "Pert Aracınızı Nasıl Satarsınız?" },
      { type: "ol", items: [
        "Araç bilgisi ve fotoğrafların paylaşılması",
        "Sigorta pert kararı ve mülkiyet durumunun netleştirilmesi",
        "Nihai teklifin verilmesi",
        "Noter devri ve ödemenin eş zamanlı tamamlanması",
      ] },
      { type: "note", text: "Pert araçlar, tanımlar ve satış süreci hakkında daha fazla bilgi için [pert araç alan](/pert-arac-alan) sayfamıza göz atabilirsiniz." },
      { type: "h2", text: "Sigorta Pert Kararı Ne Kadar Sürer?" },
      { type: "p", text: "Süre, sigorta şirketinin eksper değerlendirmesine ve dosyanın kapsamına göre değişir; kesin bir gün sayısı verilemez. Karar netleşmeden de ön değerlendirme yapılabilir, ancak nihai teklif ve devir, sigortanın resmi kararı çıktıktan sonra planlanır. Bu bekleme süresi, satışın yasaklandığı anlamına gelmez — yalnızca sürecin doğal bir adımıdır." },
      { type: "p", text: "Bu süreyi beklerken aracınızı olduğu yerde bekletmek zorunda değilsiniz; ön değerlendirme ve fotoğraf paylaşımı sigorta kararından bağımsız olarak başlatılabilir, böylece karar çıktığında devir adımına doğrudan geçilir." },
      { type: "p", text: "Sürecin her adımında hangi belgenin ne zaman gerektiği size önceden açıklanır; sürpriz bir şart veya ek ücretle karşılaşmazsınız. Aracınızın pert kaydı ve mevcut durumu hakkında elinizdeki bilgiyi paylaşmanız, sürecin baştan sağlıklı ilerlemesini sağlar." },
      { type: "p", text: "Özetle: pert kaydı bir yasak değil, bir sınıflandırmadır. Sigorta kararı ve mülkiyet netleştikten sonra pert aracınızı istediğiniz zaman, olduğu gibi satabilirsiniz." },
    ],
    faqs: [
      { q: "Pert araç sigortasız satılabilir mi?", a: "Zorunlu trafik sigortası, devir için geçerli olmalıdır; pert kaydı bu şartı ortadan kaldırmaz." },
      { q: "Pert aracı satmak için avukat gerekir mi?", a: "Hayır. Standart bir araç satışında olduğu gibi süreç noterde tamamlanır; ekstra bir hukuki işlem gerekmez." },
    ],
    sample: false,
  },
  {
    slug: "istanbul-kocaeli-sakarya-antalya-sel-hasarli-arac-14-ekim-2026",
    title: "14 Ekim 2026 Seli: İstanbul, Kocaeli, Sakarya, Antalya'da Hasarlı Araç Sahipleri Ne Yapmalı?",
    excerpt:
      "14 Ekim 2026'da İstanbul, Kocaeli, Sakarya ve Antalya'yı vuran selde hasar gören araç sahipleri için ilk 24 saat kontrol listesi ve satış süreci.",
    metaDescription:
      "14 Ekim 2026'daki sel felaketinde İstanbul, Kocaeli, Sakarya ve Antalya'da hasar gören araçlar için yapılması gerekenler ve değerlendirme süreci.",
    metaKeywords:
      "sel hasarlı araç, sel hasarlı araç alan, İstanbul sel araç hasarı, Kocaeli sel araç, Sakarya sel araç, Antalya Demre sel araç",
    category: "Hasarlı Araç",
    date: "2026-10-15",
    readingMinutes: 6,
    image: "/images/blog/sel-hasarli-arac-deger-tespiti-kapak.webp",
    imageAlt: "Sel sularının ulaştığı seviyeyi gösteren hasarlı bir otomobil",
    body: [
      { type: "p", text: "14 Ekim 2026'da etkili olan şiddetli sağanak, İstanbul başta olmak üzere Kocaeli, Sakarya ve Antalya'da yüzlerce aracın sel sularına kapılmasına veya su altında kalmasına neden oldu. Aracınız bu felaketten etkilendiyse, hasarın boyutunu doğru değerlendirmek ve doğru adımları hızlıca atmak hem güvenliğiniz hem de aracın kalan değeri için kritik." },
      { type: "h2", text: "Hangi Bölgeler Etkilendi?" },
      { type: "ul", items: [
        "İstanbul: Sarıyer, Kemerburgaz, Kağıthane ve Eyüpsultan başta olmak üzere birçok ilçede dere taşkınları yaşandı; AFAD ve 112 Acil Çağrı Merkezi'ne 76 araca ilişkin hasar ihbarı ulaştı, aynı dönemde 808 konut ve 280 iş yeri için de bildirim yapıldı.",
        "Kocaeli: Kandıra'nın Taraklı Kışla mevkii dahil birçok noktada sağanak su baskınlarına yol açtı; bazı araçlar taşkın suyuna kapılarak hareket edemez hale geldi.",
        "Sakarya: Adapazarı-Mekece arasındaki D-650 karayolu su altında kaldı, Adatepe mevkiinde çok sayıda araç su birikintilerine takıldı.",
        "Antalya (Demre): Sel nedeniyle araçlar su altında kaldı; AFAD, DSİ, Karayolları ve belediye ekipleri bölgede hasar tespiti yürüttü.",
      ] },
      { type: "h2", text: "Sel Hasarlı Aracınızla İlk 24 Saatte Ne Yapmalısınız?" },
      { type: "ol", items: [
        "Aracı tekrar çalıştırmayı denemeyin. Motor ve elektronik sistemlere giren su, çalıştırma denemesiyle daha büyük hasara yol açabilir.",
        "Su seviyesinin aracın neresine kadar çıktığını gösteren fotoğraf ve video çekin.",
        "Kasko poliçeniz varsa sigorta şirketinizi bilgilendirin ve sel/su baskını teminatının kapsamını kontrol edin.",
        "Bağımsız bir ekspertiz yaptırın; görünen hasarın yanı sıra motor, şanzıman ve elektronik aksamdaki gizli hasar da değerlendirilmeli.",
      ] },
      { type: "h2", text: "Sel Hasarlı Araç Neden Farklı Değerlendirilir?" },
      { type: "p", text: "Su baskınına giren bir araçta hasar yalnızca görünen kaporta veya döşemeyle sınırlı kalmaz. Motor yağına, şanzımana ve elektronik kontrol ünitelerine sızan su, kısa vadede çalışır görünse dahi orta-uzun vadede ciddi arızalara yol açabilir. Bu nedenle sel hasarlı araçlar, kazalı araçlardan farklı bir değerlendirme yaklaşımı gerektirir." },
      { type: "note", text: "Sel hasarlı aracınızı olduğu durumda, ücretsiz ekspertiz sonrası değerinde satın alıyoruz. [İstanbul](/hizmet-bolgeleri/istanbul), [Kocaeli](/hizmet-bolgeleri/kocaeli) ve [Antalya](/hizmet-bolgeleri/antalya) için şehir sayfalarımıza göz atabilir veya doğrudan [sel hasarlı araç alımı](/arac-alimi/sel-hasarli-arac-alimi) sayfamızdan başvurabilirsiniz. Satın alma kararı vermeden önce nelere dikkat etmeniz gerektiğini [sel hasarlı araç alınır mı?](/blog/sel-hasarli-arac-alinir-mi) rehberimizde ayrıntılı bulabilirsiniz." },
      { type: "h2", text: "Sonuç" },
      { type: "p", text: "Sel felaketinden etkilenen araç sahiplerinin önceliği güvenlik, ikinci önceliği ise hasarın büyümesini önlemek olmalı. Aracınızın fotoğraflarını paylaşarak ücretsiz değerlendirme talep edebilir, ücretsiz çekici ve noter devriyle eş zamanlı ödeme sürecinden yararlanabilirsiniz." },
    ],
    faqs: [
      { q: "Sel hasarlı aracımı sigortaya mı, doğrudan alıcıya mı satmalıyım?", a: "Kasko poliçeniz ve sel/su baskını teminatınız varsa önce sigorta şirketinize başvurmanız gerekir. Sigorta süreci sonuçlanmadan veya sigorta kapsamı yoksa, aracı olduğu durumda doğrudan değerlendirmeye sunabilirsiniz." },
      { q: "Sel sularında kalan araç tekrar trafiğe çıkabilir mi?", a: "Su seviyesi ve hasarın kapsamına bağlıdır. Motor ve elektronik sisteme ulaşan su varsa bağımsız ekspertiz olmadan karar vermemeniz önerilir; bazı araçlar onarılabilir, bazıları ekonomik olarak onarıma uygun olmayabilir." },
    ],
    sample: false,
  },
  {
    slug: "sel-hasarli-arac-alinir-mi",
    title: "Sel Hasarlı Araç Alınır mı? Riskleri, Kontrolleri ve Satış Seçenekleri (2026)",
    excerpt:
      "Sel hasarlı araç alınır mı? Motor, elektronik, kasko ve pert risklerini öğrenin. Selde kalan araç için kontrol listesi ve güvenli satış rehberi.",
    metaDescription:
      "Sel hasarlı araç alınır mı? Motor, elektronik, kasko ve pert risklerini öğrenin. Selde kalan araç için kontrol listesi ve güvenli satış rehberi.",
    metaKeywords:
      "sel hasarlı araç alınır mı, sel hasarlı araç, sel hasarlı araç nedir, sel hasarlı araçlar, sel hasarlı araç neden alınmaz, sel hasarlı araç satışı, sel hasarlı araç nasıl anlaşılır, sel hasarlı araç pert midir",
    category: "Hasarlı Araç",
    date: "2026-10-18",
    readingMinutes: 9,
    image: "/images/blog/sel-hasarli-arac-alinir-mi-kapak.webp",
    imageAlt: "Su baskını sonrası çamur ve su izleri bulunan bir otomobilin hasarının değerlendirilmesi",
    body: [
      { type: "p", text: "Kısa cevap: Evet, sel hasarlı araçlar alınıp satılabilir; ancak her sel hasarlı araç güvenle kullanılabilir demek doğru değildir. Aracın ne kadar süre ve hangi seviyeye kadar suya maruz kaldığı, motorun çalıştırılıp çalıştırılmadığı, elektrik-elektronik sistemlerin durumu, onarım maliyeti ve kayıtları birlikte incelenmelidir. Satın alacak kişi için bağımsız ekspertiz ve hasarın açıkça bildirilmesi önemlidir. Aracını satmak isteyen kişi ise hasarı gizlemeden teklif almalıdır." },
      { type: "note", text: "Önce güvenlik: Aracınız hâlâ sel bölgesindeyse öncelik araç değil insan güvenliğidir. Araç su aldıysa uzman kontrolünden önce marşa basmayın veya aracı kullanmayın. Elektrikli ve hibrit araçlarda yüksek voltaj tehlikesi bulunabilir; akü ve yüksek voltaj bileşenlerine müdahale etmeyin." },
      { type: "p", text: "İstanbul'da Ekim 2026'da yaşanan yoğun yağışlarda su altında kalan ve yolda mahsur kalan araçların görüntüleri kamuoyuna yansıdı. Ancak sel suyundan çıkartılan iki aracın aynı görünmesi, aynı hasara sahip oldukları anlamına gelmez. Birinin yalnızca halı ve döşemesi ıslanmış olabilir; diğerinde motor, kablo tesisatı ve kontrol modülleri suya maruz kalmış olabilir." },
      { type: "p", text: "Bu rehberde neler var? Sel hasarının tanımı, neden riskli olduğu, satın almadan önce kontrol listesi, tamir mi satış mı karşılaştırması, kasko ve pert konusundaki temel ayrım, araç sahiplerine yönelik güvenli satış adımları." },
      { type: "cta_banner", heading: "Aracınız selden etkilendiyse önce bizi arayın", text: "Rehberi okumadan önce hızlı bir ön bilgi almak isterseniz, bulunduğunuz il ve aracın durumuyla hemen ilgilenelim.", whatsappMessage: "Merhaba, aracım selden etkilendi, hızlı bir ön bilgi almak istiyorum." },
      { type: "h2", text: "Sel hasarlı araç nedir?" },
      { type: "p", text: "Sel hasarlı araç, sel, taşkın, su baskını veya yoğun su temasından dolayı mekanik, elektrik-elektronik, iç mekân veya diğer bileşenlerinde zarar ya da zarar şüphesi oluşan araçtır. Hasarın düzeyi yalnızca dışarıdan görünen çamurla belirlenemez. Özellikle koltuk altları, taban döşemesi, kablo bağlantıları, kontrol modülleri ve motor hava emiş bölgesi uzman incelemesi gerektirebilir." },
      { type: "p", text: "Sık karıştırılan üç durum:" },
      { type: "table", header: ["Durum", "Örnek", "Ne anlama gelir?"], rows: [
        ["Yüzeysel su teması", "Lastik ve dış alt aksamın suya temas etmesi", "Hasar olmayabilir; güvenlik ve teknik kontrol yine gerekebilir."],
        ["Kabine su girmesi", "Taban halısı veya koltuk raylarında su/çamur", "Nem, korozyon, hijyen ve elektronik bağlantı riski artar."],
        ["Derin suya maruz kalma", "Motor bölümü, ECU veya elektrik aksamının su altında kalması", "Gizli arıza ve yüksek onarım maliyeti olasılığı artabilir."],
      ] },
      { type: "p", text: "Bu sınıflandırma resmî hasar derecelendirmesi değildir; aracı değerlendirirken dikkat edilecek alanları anlatır." },
      { type: "img", src: "/images/blog/sel-hasari-su-seviyesi-risk-bolgeleri.webp", alt: "Sel suyunun araç tabanı, kabin, motor ve elektronik aksam üzerindeki olası etkilerini gösteren şema", width: 1200, height: 1500 },
      { type: "h2", text: "Sel hasarlı araç alınır mı, alınmaz mı?" },
      { type: "p", text: "Satın alınması bazı koşullarda değerlendirilebilir, fakat karar tek başına fiyat avantajına göre verilmemelidir. Aşağıdaki sorulara yazılı ve doğrulanabilir yanıt alınmalıdır:" },
      { type: "ul", items: [
        "Su nereden ve ne kadar yükseldi? Kabin, motor emiş hattı ve elektrik bağlantıları su gördü mü?",
        "Araç su içindeyken çalışıyor muydu? Su emişiyle motorun zarar görmesi söz konusu olabilir.",
        "Onarım geçmişi belgeli mi? Yapılan işlemlere, değişen parçalara ve faturalara ulaşılabiliyor mu?",
        "Bağımsız ekspertiz ne diyor? Sadece normal ikinci el ekspertizi değil, gerektiğinde elektrik/elektronik ve mekanik uzman incelemesi yapıldı mı?",
        "Hasar, kayıt ve ilan açıklaması tutarlı mı? Satıcının beyanları, mevcut belgeler ve fiziki durum birbirini destekliyor mu?",
      ] },
      { type: "note", text: "Karar ipucu: \"Araba çalışıyor\" bilgisi, su hasarının ortadan kalktığını göstermez. Elektrik bağlantılarında korozyon ve iç mekânda kalıcı nem gibi sorunlar zamanla ortaya çıkabilir." },
      { type: "h3", text: "Sel hasarlı araç neden alınmaz?" },
      { type: "p", text: "Alıcıları en fazla düşündüren konu ilk bakışta görünmeyen risklerdir. Yıkama, kurutma veya döşeme değişimi aracın daha temiz görünmesini sağlayabilir; ancak suyla temas eden tesisat, elektronik birim veya diğer bileşenler teknik inceleme gerektirebilir. Yetersiz onarım, tekrarlayan arızalara ve öngörülmeyen masraflara yol açabilir." },
      { type: "p", text: "Bu, bütün sel hasarlı araçların kesinlikle alınmaması gerektiği anlamına gelmez. Hasarın boyutu belgelenebiliyorsa, uzman raporuyla güvenlik ve onarım durumu doğrulanıyorsa ve fiyat riskleri karşılıyorsa araç değerlendirilebilir." },
      { type: "h2", text: "Sel hasarlı araç nasıl anlaşılır? 7 noktalı kontrol listesi" },
      { type: "p", text: "Alıcılar için ön kontrol — aşağıdaki bulgular tek başına kesin kanıt değildir; bulgu varsa profesyonel inceleme isteyin." },
      { type: "ul", items: [
        "Kabin kokusu: Kalıcı rutubet, küf veya kokuyu gizleyebilecek yoğun parfüm kullanımı var mı?",
        "Halı ve döşeme altları: Normal dışı nem, çamur kalıntısı veya renk farkı görülüyor mu?",
        "Koltuk rayları ve metal bağlantılar: Araç yaşıyla açıklanamayan paslanma var mı?",
        "Bagaj ve stepne yuvası: Çamur, tortu veya eski su izleri mevcut mu?",
        "Gösterge ve kumandalar: Aydınlatma, cam, kilit, multimedya veya ikaz sistemlerinde düzensizlik var mı?",
        "Tesisat ve konnektörler: Uygun uzman kontrolünde oksitlenme veya müdahale izi tespit edildi mi?",
        "Hasar geçmişi: Ekspertiz, sigorta evrakları ve satıcı açıklaması birbiriyle uyumlu mu?",
      ] },
      { type: "note", text: "Not: Airbag, elektronik modül ve yüksek voltaj bileşenlerini kendiniz sökmeyin. Özellikle elektrikli ve hibrit araçta müdahaleyi yetkili ve eğitimli personele bırakın." },
      { type: "img", src: "/images/blog/sel-hasarli-arac-7-kontrol-noktasi.webp", alt: "Sel hasarlı araç alırken kontrol edilmesi gereken yedi bölüm", width: 1200, height: 1500 },
      { type: "cta_banner", heading: "Aracınızı kendiniz kontrol etmek istemiyorsanız, biz bakalım", text: "Fotoğrafları WhatsApp'tan gönderin, 30 dakika içinde ön değerlendirme alın — bağlayıcı değildir.", whatsappMessage: "Merhaba, sel hasarlı aracım için değerlendirme almak istiyorum." },
      { type: "h2", text: "Video: İstanbul'daki selde araçlar nasıl mahsur kaldı?" },
      { type: "video_link", title: "Kağıthane–Kemerburgaz Cendere yolunda mahsur kalan araçlar (havadan görüntü)", source: "GZT", date: "15 Ekim 2026", href: "https://www.gzt.com/gundem/istanbulda-kemerburgaz-cendere-yolunda-kalan-araclar-havadan-goruntulendi-4269772" },
      { type: "p", text: "Bu görüntüler, sel sırasında yolda ilerlemeye çalışmanın ve su seviyesini olduğundan düşük tahmin etmenin neden tehlikeli olabileceğini gösteriyor. Görüntüler belirli araçların mekanik durumunun veya hasar derecesinin ekspertiz kanıtı değildir." },
      { type: "video_link", title: "Sarıyer Ayazağa'da selde mahsur kalan otobüs ve araçlar", source: "GZT", date: "14 Ekim 2026", href: "https://www.gzt.com/gundem/iett-otobusunde-can-pazari-selde-mahsur-kalan-yolcular-kurtarilmayi-boyle-bekledi-4269659" },
      { type: "h2", text: "Aracım selde kaldı: Şimdi ne yapmalıyım?" },
      { type: "ol", items: [
        "Güvenli yerde kalın. Su devam ediyorsa araç almak için tehlikeli alana girmeyin; gerekiyorsa 112 ve yerel yetkililerden destek isteyin.",
        "Aracı çalıştırmaya kalkışmayın. Suya maruz kalan motor ve elektrik sistemlerinin kontrolünü bekleyin.",
        "Güvenliyse hasarı belgeleyin. Aracın konumunu, su izlerini, iç mekânı ve görünen zararları fotoğraflayın; güvenli değilse yaklaşmayın.",
        "Sigortanızı arayın. Poliçenizdeki sel ve su baskını teminatını, hasar ihbarı yöntemini ve varsa anlaşmalı hizmet ağını teyit edin.",
        "Çekici ve inceleme planlayın. Araç için uygun taşıma yöntemi ve ekspertiz gereksinimini uzmanla belirleyin.",
        "Onarım ve mevcut hâliyle satış tekliflerini karşılaştırın. Her iki seçenekte de toplam masrafı ve riskleri hesaba katın.",
      ] },
      { type: "p", text: "Kaynak: [AFAD'ın sel güvenliği rehberi](https://canakkale.afad.gov.tr/sel) ve [NHTSA'nın sel hasarlı araçlar hakkında tüketici rehberi](https://www.nhtsa.gov/hurricane-and-flood-damaged-vehicles)." },
      { type: "img", src: "/images/blog/sel-sonrasi-arac-6-adim.webp", alt: "Sel sonrası aracın güvenli şekilde belgelenmesi ve değerlendirilmesi için altı adım", width: 1200, height: 1200 },
      { type: "cta_banner", heading: "Sigorta süreci uzun mu sürecek? Beklemeden konuşalım", text: "Sigorta kararını beklerken de ön değerlendirme başlatabilirsiniz; karar çıktığında doğrudan devir adımına geçilir.", whatsappMessage: "Merhaba, aracım selde kaldı, sigorta süreci devam ederken ön değerlendirme almak istiyorum." },
      { type: "h2", text: "Sel hasarlı araç tamir edilir mi, yoksa satmak mı mantıklı?" },
      { type: "p", text: "Tek bir doğru cevap yoktur. Onarımı etkileyen faktörler arasında suyun ulaştığı seviye, motor-elektronik hasarı, parça maliyetleri, marka-modelin piyasa değeri ve sonradan çıkabilecek sorunlar yer alır." },
      { type: "table", header: ["Karar ölçütü", "Onarımı araştırın", "Mevcut hâliyle satış teklifini karşılaştırın"], rows: [
        ["Hasarın kapsamı", "Sınırlı, tespit edilebilir ve belgeli", "Geniş veya belirsiz, çoklu sistemleri etkiliyor"],
        ["Elektronik durum", "Uzman tarafından kontrol ve test edilmiş", "Kontrol modülleri ve tesisat için belirsizlik yüksek"],
        ["Bütçe", "Yazılı onarım teklifi makul ve öngörülebilir", "Toplam maliyet ve ek riskler yüksek"],
        ["Kullanım planı", "Onarım sonrası araç için güvenli kullanım doğrulanabiliyor", "Uzun süreli kullanım ve güvenlik belirsiz"],
        ["Zaman", "Onarım süresi kabul edilebilir", "Aracı mevcut hâliyle devretmek öncelikli"],
      ] },
      { type: "note", text: "Önemli: Bu tablo bir fiyat hesabı değildir. \"Sel hasarlı araç %X değer kaybeder\" gibi sabit oranlar, araç özelinde veri olmadan güvenilir değildir. Değer; model, yıl, kilometre, hasar kapsamı, kullanılabilir parçalar, kayıt durumu ve onarım riskine göre belirlenir." },
      { type: "cta_banner", heading: "Onarım mı, satış mı net değil mi?", text: "Aracınızın marka, model ve hasar bilgilerini paylaşın; onarım ve mevcut hâliyle satış seçeneklerini birlikte değerlendirelim.", whatsappMessage: "Merhaba, sel hasarlı aracım için onarım mı satış mı daha mantıklı öğrenmek istiyorum." },
      { type: "h2", text: "Sel hasarlı araç pert midir? Ağır hasarlı olur mu?" },
      { type: "p", text: "Hayır, sel hasarı tek başına otomatik olarak \"pert\" demek değildir. Sel hasarının yoğunluğu, onarımın teknik güvenliği, maliyeti, aracın piyasa değeri, ekspertiz ve sigorta süreci birlikte değerlendirilir. Hasar kaydının nasıl oluşturulduğu da somut dosyaya bağlıdır." },
      { type: "p", text: "Bu nedenle \"aracı sel bastıysa kesin ağır hasarlı kaydı çıkar\" veya \"çalışıyorsa pert olmaz\" şeklindeki kesin ifadeler yanlıştır. Araç özelindeki resmî ve teknik belgeleri kontrol edin." },
      { type: "h2", text: "Sel hasarını kasko karşılar mı?" },
      { type: "p", text: "Poliçede ilgili teminatın bulunmasına bağlıdır. Kara Araçları Kasko Sigortası Genel Şartları'nın A.4.5 maddesinde sel ve su baskını zararları, ek sözleşmeyle teminata alınabilen riskler arasında düzenlenir. Sigorta şirketinden, poliçenizin güncel teminatlarını, istisnalarını ve hasar bildirim adımlarını yazılı olarak isteyin." },
      { type: "p", text: "[Resmî genel şartlar — Türkiye Sigorta Birliği (PDF)](https://www.tsb.org.tr/content/Legislations/Kara_Araclar%C4%B1_Kasko_Sigortas%C4%B1_Genel_Sartlar%C4%B1.pdf)." },
      { type: "h2", text: "Sel hasarlı araç satışı nasıl yapılır?" },
      { type: "p", text: "Selde zarar gören aracınızı onarmadan da, mevcut hasarını açıkça belirterek ve araç durumuna uygun teklif alarak satış ihtimalini değerlendirebilirsiniz. Başvuru yapmak satış zorunluluğu doğurmaz." },
      { type: "ol", items: [
        "Marka, model, model yılı ve kilometreyi not edin.",
        "Güvenli ortamda fotoğraf çekin; suyun ulaştığı nokta ve görünen hasarı gösterin.",
        "Araç çalışmıyorsa bunu belirtin; kontrol etmek için tekrar çalıştırmayın.",
        "Varsa ekspertiz, servis, çekici ve sigorta evraklarını hazırlayın.",
        "Hasarı gizlemeden ön değerlendirme talebi oluşturun.",
        "Teklif ve devir koşullarını yazılı netleştirin. Anlaşma varsa noter ve Güvenli Ödeme Sistemi sürecini tamamlayın.",
      ] },
      { type: "note", text: "Ödeme güvenliği: İkinci el taşıt satışlarında Güvenli Ödeme Sistemi kullanımı zorunludur. Uygulama şartları için [Ticaret Bakanlığı açıklamasına](https://aydin.ticaret.gov.tr/yayinlar/kurum-islemleri/ikinci-el-motorlu-kara-tasiti-ticareti-yetki-belgesi-islemleri) bakın." },
      { type: "cta_banner", heading: "Sel hasarlı araç için hemen iletişime geçin", text: "Marka-model bilgilerini, bulunduğu ili ve güvenle çekilmiş hasar fotoğraflarını paylaşın; durumuna göre ücretsiz ön değerlendirme için size dönelim. Başvuru bağlayıcı değildir.", whatsappMessage: "Merhaba, sel hasarlı aracım için ücretsiz ön değerlendirme almak istiyorum." },
      { type: "p", text: "Hizmet detayları için [sel hasarlı araç alım sayfamızı](/arac-alimi/sel-hasarli-arac-alimi) veya doğrudan [ücretsiz teklif formunu](/teklif-al) inceleyebilirsiniz. Aracınız [İstanbul](/hizmet-bolgeleri/istanbul), [Kocaeli](/hizmet-bolgeleri/kocaeli) veya [Antalya](/hizmet-bolgeleri/antalya)'da ise şehrinize özel sayfamıza da göz atabilirsiniz. 14 Ekim 2026'daki selin hangi bölgeleri etkilediğine dair ayrıntılar için [İstanbul, Kocaeli, Sakarya, Antalya seli üzerine yazımıza](/blog/istanbul-kocaeli-sakarya-antalya-sel-hasarli-arac-14-ekim-2026) bakabilirsiniz." },
      { type: "img", src: "/images/blog/sel-hasarli-arac-onarim-mi-satis-mi.webp", alt: "Sel hasarlı araçta onarım ve satış kararını etkileyen maliyet ve güvenlik kriterleri", width: 1600, height: 900 },
    ],
    faqs: [
      { q: "Sel hasarlı araç alınır mı?", a: "Alınabilir; ancak araçta suyun bıraktığı izler, motor, elektrik tesisatı, kontrol modülleri, güvenlik sistemleri ve kayıtlar uzmanlarca kontrol edilmelidir. Hasar ve maliyet belirsizse satın alma kararı ertelenmelidir." },
      { q: "Sel hasarlı araç neden alınmaz?", a: "Bazı alıcılar; gizli elektronik arıza, korozyon, hijyen problemi, tekrar eden bakım giderleri ve ilerideki değer kaybı riskleri nedeniyle bu araçlardan kaçınır." },
      { q: "Sel hasarlı araç nasıl anlaşılır?", a: "Kabin ve bagajdaki eski su izleri, normal dışı pas, rutubet kokusu ve elektronik düzensizlik şüphe oluşturabilir; kesin değerlendirme için profesyonel kontrol ve belge incelemesi gerekir." },
      { q: "Sel hasarlı araç ağır hasarlı olur mu?", a: "Olabilir; fakat her sel hasarlı araç otomatik olarak ağır hasarlı veya tam hasarlı sayılmaz. Teknik ve sigorta değerlendirmesinin sonucu belirleyicidir." },
      { q: "Su basmış araba çalışıyorsa sorun yok mudur?", a: "Hayır. Çalışması, özellikle suya maruz kalmış elektrik bağlantıları ve iç mekân bileşenlerinin sorunsuz olduğu anlamına gelmez. Uzman incelemesi gerekir." },
      { q: "Sel hasarlı aracı tamir ettirmeden satabilir miyim?", a: "Hasar açıkça beyan edilerek, resmî devir şartları karşılanarak ve alıcıyla koşullar netleştirilerek mevcut hâliyle satılması değerlendirilebilir. Sigorta işlemleri veya mülkiyet durumuna ilişkin belirsizlik varsa öncelikle bunları netleştirin." },
      { q: "Kısmi su hasarlı ne demek?", a: "Günlük dilde, suyun aracın tüm sistemlerine değil belirli bölümlerine temas ettiği durum için kullanılır. Tek başına standartlaşmış bir resmî hasar derecesi ya da güvenlik garantisi değildir." },
      { q: "İstanbul'da sel hasarlı araç için nereden teklif alabilirim?", a: "Araç bilgileri ve hasar fotoğraflarıyla ücretsiz ön değerlendirme formunu doldurarak başvurabilirsiniz. Aracın bulunduğu il ve teslim koşulları değerlendirme sırasında netleştirilir." },
    ],
    sample: false,
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
