import { useEffect, useMemo, useState, type FormEvent, type SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const Icon = ({ children, ...props }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);

const Search = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4-4" />
  </Icon>
);
const Bag = (props: IconProps) => (
  <Icon {...props}>
    <path d="M5 8h14l-1 12H6L5 8Z" />
    <path d="M9 9V6a3 3 0 0 1 6 0v3" />
  </Icon>
);
const Menu = (props: IconProps) => (
  <Icon {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icon>
);
const Arrow = (props: IconProps) => (
  <Icon {...props}>
    <path d="M5 12h14m-5-5 5 5-5 5" />
  </Icon>
);
const ChevronLeft = (props: IconProps) => (
  <Icon {...props}>
    <path d="m15 18-6-6 6-6" />
  </Icon>
);
const ChevronRight = (props: IconProps) => (
  <Icon {...props}>
    <path d="m9 18 6-6-6-6" />
  </Icon>
);
const Close = (props: IconProps) => (
  <Icon {...props}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Icon>
);
const Plus = (props: IconProps) => (
  <Icon {...props}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);
const Minus = (props: IconProps) => (
  <Icon {...props}>
    <path d="M5 12h14" />
  </Icon>
);
const Shield = (props: IconProps) => (
  <Icon {...props}>
    <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
    <path d="m9 12 2 2 4-4" />
  </Icon>
);
const Needle = (props: IconProps) => (
  <Icon {...props}>
    <path d="m18 2 4 4L8 20l-6 2 2-6L18 2Z" />
    <path d="m15 5 4 4M4 16l4 4" />
  </Icon>
);
const Leaf = (props: IconProps) => (
  <Icon {...props}>
    <path d="M20 4C11 4 5 8 5 15c0 3 2 5 5 5 7 0 10-7 10-16Z" />
    <path d="M4 21c2-5 6-9 12-12" />
  </Icon>
);
const Instagram = (props: IconProps) => (
  <Icon {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5h.01" />
  </Icon>
);
const TikTok = (props: IconProps) => (
  <Icon {...props}>
    <path d="M14 4v9.1a4.35 4.35 0 1 1-3-4.13" />
    <path d="M14 4c.78 2.34 2.54 3.88 5 4.08" />
  </Icon>
);

const IMG = {
  logo: "/assets/RevenLogo.png",
  hero: "/assets/marquee.JPG",
  story: "/assets/person1.JPG",
  philosophy: "/assets/brand-philo.JPG",
  commitment: "/assets/bertumbuh-bersama.JPG",
};

// Leave the base empty in local development to use Vite's /api proxy.
// In production, VITE_API_URL points to the separately deployed Express server.
const apiBaseUrl = (import.meta.env.VITE_API_URL ?? "").trim().replace(/\/+$/, "");
const apiUrl = (path: string) => `${apiBaseUrl}${path}`;

const BrandLogo = ({ alt = "Reven Leather" }: { alt?: string }) => (
  <img className="brand-logo" src={IMG.logo} alt={alt} width={300} height={137} />
);

type Product = {
  id: string;
  name: string;
  type: string;
  price: number;
  image: string;
  color: string;
  badge: string;
  material?: string;
  dimensions?: string;
  warranty?: string;
  description?: string[];
  features?: string[];
  overview?: Array<{ label: string; value: string }>;
  includes?: string[];
  notes?: string[];
  gallery?: ProductMedia[];
};

type ProductMedia = {
  image: string;
  color: string;
  swatch: string;
  alt: string;
};

const formatPrice = (value: number) => `Rp ${new Intl.NumberFormat("id-ID").format(value)}`;
const MAX_QUANTITY = 99;
const galleryFor = (product: Product): ProductMedia[] =>
  product.gallery?.length
    ? product.gallery
    : [
        {
          image: product.image,
          color: product.color,
          swatch: "#7b4d32",
          alt: product.name,
        },
      ];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [products, setProducts] = useState<Product[]>([]);
  const [catalogStatus, setCatalogStatus] = useState<"loading" | "ready" | "error">("loading");
  const [selected, setSelected] = useState<Product | null>(null);
  const [galleryIndexes, setGalleryIndexes] = useState<Record<string, number>>({});
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<Product[]>([]);
  const [qty, setQty] = useState(1);
  const [careOpen, setCareOpen] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);

  const filtered = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = category === "Semua" || product.type.includes(category);
        const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase());
        return matchesCategory && matchesQuery;
      }),
    [category, products, query],
  );

  useEffect(() => {
    document.body.style.overflow = selected || cartOpen || menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected, cartOpen, menuOpen]);

  useEffect(() => {
    const controller = new AbortController();

    const loadProducts = async () => {
      try {
        const response = await fetch(apiUrl("/api/products"), { signal: controller.signal });
        if (!response.ok) throw new Error("Katalog tidak dapat dimuat.");

        const data: unknown = await response.json();
        if (!Array.isArray(data)) throw new Error("Format katalog tidak valid.");

        setProducts(data as Product[]);
        setCatalogStatus("ready");
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setCatalogStatus("error");
      }
    };

    loadProducts();
    return () => controller.abort();
  }, []);

  const addToCart = (product: Product) => {
    setCart((current) => [...current, ...Array(qty).fill(product)]);
    setSelected(null);
    setQty(1);
    setCartOpen(true);
  };

  const galleryIndexFor = (product: Product) => {
    const gallery = galleryFor(product);
    return Math.min(galleryIndexes[product.id] ?? 0, gallery.length - 1);
  };

  const selectGalleryImage = (product: Product, index: number) => {
    setGalleryIndexes((current) => ({ ...current, [product.id]: index }));
    if (selected?.id === product.id) setSelectedImageIndex(index);
  };

  const openProduct = (product: Product) => {
    setSelectedImageIndex(galleryIndexFor(product));
    setSelected(product);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const subscribeToNewsletter = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNewsletterMessage("");
    setIsSubscribing(true);

    try {
      const response = await fetch(apiUrl("/api/newsletter"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      const data: unknown = await response.json();
      const message =
        typeof data === "object" && data !== null && "message" in data
          ? String(data.message)
          : "Permintaan tidak dapat diproses.";

      if (!response.ok) throw new Error(message);

      setNewsletterMessage(message);
      setNewsletterEmail("");
    } catch (error) {
      setNewsletterMessage(
        error instanceof Error ? error.message : "Koneksi ke server sedang bermasalah.",
      );
    } finally {
      setIsSubscribing(false);
    }
  };

  const selectedGallery = selected ? galleryFor(selected) : [];
  const selectedMedia = selectedGallery[selectedImageIndex] ?? selectedGallery[0];

  return (
    <div className="site-shell">
      <header className="header">
        <button className="mobile-menu" aria-label="Buka menu" onClick={() => setMenuOpen(true)}>
          <Menu />
        </button>
        <button
          className="brand-home"
          onClick={() => scrollTo("home")}
          aria-label="Reven Leather — kembali ke beranda"
        >
          <BrandLogo alt="" />
        </button>
        <nav className="nav" aria-label="Navigasi utama">
          <button onClick={() => scrollTo("home")}>Beranda</button>
          <button onClick={() => scrollTo("catalog")}>Katalog</button>
          <button onClick={() => scrollTo("story")}>Cerita Kami</button>
          <button onClick={() => scrollTo("care")}>Leather Care</button>
        </nav>
        <div className="header-actions">
          <button aria-label="Cari produk" onClick={() => setSearchOpen((value) => !value)}>
            <Search />
          </button>
          <button
            className="bag-button"
            aria-label={`Tas belanja, ${cart.length} barang`}
            onClick={() => setCartOpen(true)}
          >
            <Bag />
            <span>{cart.length}</span>
          </button>
        </div>
        {searchOpen && (
          <div className="search-panel">
            <Search />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari tas, dompet, atau koleksi..."
            />
            <button aria-label="Tutup pencarian" onClick={() => setSearchOpen(false)}>
              <Close />
            </button>
          </div>
        )}
      </header>

      <main>
        <section className="hero" id="home">
          <img src={IMG.hero} alt="Tas kulit Reven di depan panel kayu" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow light">Handcrafted in Malang · Est. 2014</p>
            <h1>
              Lebih dari kulit.
              <br />
              <em>Ini karakter.</em>
            </h1>
            <p className="hero-copy">
              Dibuat oleh tangan pengrajin lokal untuk menemani perjalanan dan tumbuh menua bersama
              Anda.
            </p>
            <button className="button button-light" onClick={() => scrollTo("catalog")}>
              Jelajahi Koleksi <Arrow />
            </button>
          </div>
          <div className="hero-index">
            <span>01</span>
            <i />
            <span>03</span>
          </div>
        </section>

        <section className="manifesto section-pad">
          <p className="eyebrow">Nilai yang kami pegang</p>
          <h2>
            Dirancang untuk hari ini.
            <br />
            <em>Dibuat untuk bertahan lama.</em>
          </h2>
          <div className="values">
            <article>
              <Needle />
              <div>
                <h3>Handcrafted Detail</h3>
                <p>
                  Setiap potongan dijahit dengan teliti oleh tangan-tangan terampil pengrajin lokal.
                </p>
              </div>
            </article>
            <article>
              <Shield />
              <div>
                <h3>Quality Guaranteed</h3>
                <p>Material kulit asli pilihan dengan garansi pemakaian untuk ketenangan Anda.</p>
              </div>
            </article>
            <article>
              <Leaf />
              <div>
                <h3>Conscious Craft</h3>
                <p>
                  Produksi terbatas, minim limbah, dan dirancang untuk semakin indah seiring waktu.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="catalog section-pad" id="catalog">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Pilihan Reven</p>
              <h2>Koleksi unggulan</h2>
            </div>
            <button className="text-link" onClick={() => setCategory("Semua")}>
              Lihat semua produk <Arrow />
            </button>
          </div>
          <div className="filters" aria-label="Filter produk">
            {["Semua", "Tas", "Dompet"].map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          {catalogStatus === "loading" && <p className="empty-state">Memuat koleksi Reven…</p>}
          {catalogStatus === "error" && (
            <p className="empty-state">Katalog belum dapat dimuat. Pastikan server API sedang berjalan.</p>
          )}
          {catalogStatus === "ready" && (
            <div className="product-grid">
              {filtered.map((product) => {
                const gallery = galleryFor(product);
                const activeImageIndex = galleryIndexFor(product);
                const activeMedia = gallery[activeImageIndex];

                return (
                  <article className="product-card" key={product.id}>
                    <div className="product-image">
                      <button
                        className="product-preview"
                        onClick={() => openProduct(product)}
                        aria-label={`Lihat ${product.name}`}
                      >
                        <img
                          src={activeMedia.image}
                          alt={activeMedia.alt}
                          loading="lazy"
                          decoding="async"
                        />
                        {product.badge && <span className="product-badge">{product.badge}</span>}
                        <span className="quick-view">
                          Lihat detail <Arrow />
                        </span>
                      </button>
                      {activeImageIndex > 0 && (
                        <button
                          className="card-gallery-control previous"
                          onClick={() => selectGalleryImage(product, activeImageIndex - 1)}
                          aria-label={`Foto sebelumnya ${product.name}`}
                        >
                          <ChevronLeft />
                        </button>
                      )}
                      {activeImageIndex < gallery.length - 1 && (
                        <button
                          className="card-gallery-control next"
                          onClick={() => selectGalleryImage(product, activeImageIndex + 1)}
                          aria-label={`Foto berikutnya ${product.name}`}
                        >
                          <ChevronRight />
                        </button>
                      )}
                    </div>
                    <div className="product-info">
                      <div>
                        <p>{product.type}</p>
                        <h3>{product.name}</h3>
                      </div>
                      <strong>{formatPrice(product.price)}</strong>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
          {catalogStatus === "ready" && filtered.length === 0 && (
            <p className="empty-state">Produk yang Anda cari belum ditemukan.</p>
          )}
        </section>

        <section className="story" id="story">
          <div className="story-image">
            <img
              src={IMG.story}
              alt="Dua pria melihat produk kulit Reven di Malang"
              loading="lazy"
            />
            <p>Malang, Jawa Timur</p>
          </div>
          <div className="story-copy">
            <p className="eyebrow light">Cerita di balik setiap karya</p>
            <h2>
              Dari Malang,
              <br />
              dengan <em>kebanggaan.</em>
            </h2>
            <p>
              Reven Leather lahir dari keyakinan bahwa karya lokal pantas berdiri sejajar dengan
              karya terbaik dunia. Kami menyatukan material kulit pilihan dan ketelitian para
              pengrajin untuk menciptakan benda yang personal.
            </p>
            <p>
              Setiap gurat, patina, dan jahitan akan merekam cerita pemiliknya—menjadikannya
              benar-benar milik Anda.
            </p>
          </div>
        </section>

        <section className="philosophy" id="philosophy">
          <div className="philosophy-title">
            <p className="eyebrow light">Brand philosophy</p>
            <h2>
              <span>P</span>
              <span>
                Brand
                <br />
                philosophy
              </span>
            </h2>
            <p className="philosophy-number">01 — Our principle</p>
          </div>
          <div className="philosophy-image">
            <img
              src={IMG.philosophy}
              alt="Detail tas kulit Reven yang sedang digunakan"
            />
          </div>
          <div className="philosophy-copy">
            <p className="eyebrow light">The Reven Gentleman</p>
            <h3>Gentleman by Principle.</h3>
            <p className="philosophy-lead">
              Gentleman sebagai prinsip,
              <br />
              bukan sekadar penampilan.
            </p>
            <p>
              Bagi Reven Leather, Gentleman bukan hanya tentang bagaimana seorang pria
              berpenampilan, tetapi juga tentang bagaimana ia bersikap, bertanggung jawab, dan
              memegang prinsip dalam setiap tindakannya.
            </p>
            <p>
              Filosofi ini menjadi dasar bagi Reven dalam menciptakan produk, menjaga keaslian
              material, menjalankan bisnis, serta membangun hubungan dengan pelanggan dan setiap
              individu yang menjadi bagian dari perjalanan brand.
            </p>
            <blockquote>Integritas dalam sikap. Karakter dalam setiap karya.</blockquote>
          </div>
        </section>

        <section className="commitment section-pad" id="commitment">
          <div className="commitment-image">
            <img
              src={IMG.commitment}
              alt="Seseorang menggunakan tas kulit Reven"
              loading="lazy"
            />
            <span>Authentic material · Local craft</span>
          </div>
          <div className="commitment-copy">
            <p className="eyebrow">Our commitment</p>
            <h2>
              Bertumbuh bersama,
              <br />
              <em>menjaga yang bermakna.</em>
            </h2>
            <p className="commitment-intro">
              Reven Leather berkomitmen menghadirkan produk kulit yang mengedepankan keaslian
              material, kualitas pengerjaan, dan nilai guna jangka panjang.
            </p>
            <div className="commitment-points">
              <article>
                <span>01</span>
                <div>
                  <h3>Jaminan keaslian & perawatan</h3>
                  <p>
                    Garansi keaslian kulit serta layanan perawatan dan perbaikan gratis selama satu
                    tahun sesuai ketentuan.
                  </p>
                </div>
              </article>
              <article>
                <span>02</span>
                <div>
                  <h3>Keberlanjutan kerajinan lokal</h3>
                  <p>
                    Investasi pada fasilitas, peralatan, dan keterampilan untuk memperkuat industri
                    kerajinan kulit lokal.
                  </p>
                </div>
              </article>
              <article>
                <span>03</span>
                <div>
                  <h3>Regenerasi pengrajin</h3>
                  <p>
                    Pelatihan pengrajin muda agar keterampilan tidak berhenti pada satu generasi,
                    tetapi terus diwariskan dan dikembangkan.
                  </p>
                </div>
              </article>
            </div>
            <p className="commitment-note">
              Bagi Reven, pertumbuhan bukan hanya tentang seberapa luas pasar yang dijangkau,
              tetapi tentang kesempatan dan nilai bagi orang-orang di dalamnya.
            </p>
          </div>
        </section>

        <section className="care section-pad" id="care">
          <div className="care-heading">
            <p className="eyebrow">Leather care guide</p>
            <h2>
              Rawat ceritanya,
              <br />
              <em>jaga karakternya.</em>
            </h2>
            <p>
              Kulit asli akan berkembang seiring waktu. Perawatan sederhana membantu produk Reven
              Anda tetap indah lebih lama.
            </p>
          </div>
          <div className="care-list">
            {[
              [
                "01",
                "Cara merawat",
                [
                  "Hindari paparan sinar matahari langsung dan suhu panas berlebihan.",
                  "Jauhkan tas dari benda tajam yang dapat menyebabkan goresan.",
                  "Bersihkan debu secara rutin menggunakan kain lembut dan kering.",
                  "Hindari kontak langsung dengan parfum, alkohol, dan bahan kimia.",
                ],
              ],
              [
                "02",
                "Cara membersihkan",
                [
                  "Gunakan kain lembut atau sikat berbulu halus sesuai karakter permukaan kulit.",
                  "Bersihkan noda perlahan tanpa menggosok permukaan terlalu keras.",
                  "Hindari merendam tas atau menggunakan air secara berlebihan.",
                  "Gunakan cairan pembersih khusus kulit yang sesuai dengan jenis material.",
                ],
              ],
              [
                "03",
                "Cara menyimpan",
                [
                  "Isi bagian dalam tas dengan kertas bebas tinta agar bentuknya tetap terjaga.",
                  "Simpan di dalam dust bag pada tempat kering dengan sirkulasi udara yang baik.",
                  "Hindari kantong plastik tertutup dan jangan menumpuk benda berat di atas produk.",
                  "Keluarkan dan angin-anginkan produk secara berkala saat tidak digunakan.",
                ],
              ],
              [
                "04",
                "A little reminder",
                [
                  "Variasi warna, tekstur, dan gurat alami bukanlah cacat, melainkan karakter kulit asli.",
                  "Kulit akan membentuk patina dan menjadi semakin personal seiring pemakaian.",
                  "Uji produk perawatan pada area tersembunyi sebelum diaplikasikan menyeluruh.",
                  "Untuk noda berat atau kerusakan, percayakan perawatan kepada tenaga profesional.",
                ],
              ],
            ].map(([number, title, tips], index) => (
              <article key={number as string} className="care-item">
                <button onClick={() => setCareOpen(careOpen === index ? null : index)}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  {careOpen === index ? <Minus /> : <Plus />}
                </button>
                <div className={careOpen === index ? "care-answer open" : "care-answer"}>
                  <ol>
                    {(tips as string[]).map((tip, tipIndex) => (
                      <li key={tip}>
                        <span>{String(tipIndex + 1).padStart(2, "0")}</span>
                        <p>{tip}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="newsletter">
          <p className="eyebrow light">The Reven Journal</p>
          <h2>Cerita, karya, dan kabar terbaru.</h2>
          <p>Dapatkan inspirasi perawatan kulit dan akses pertama untuk koleksi terbaru.</p>
          <form onSubmit={subscribeToNewsletter}>
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(event) => setNewsletterEmail(event.target.value)}
              placeholder="Alamat email Anda"
              aria-label="Alamat email"
            />
            <button type="submit" disabled={isSubscribing}>
              {isSubscribing ? "Mengirim..." : "Bergabung"} <Arrow />
            </button>
          </form>
          {newsletterMessage && <p className="newsletter-feedback">{newsletterMessage}</p>}
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <div className="footer-brand">
            <div className="brand-logo-panel">
              <BrandLogo />
            </div>
            <p>
              Authentic leather goods,
              <br />
              proudly made in Malang.
            </p>
          </div>
          <div>
            <h4>Jelajahi</h4>
            <button onClick={() => scrollTo("catalog")}>Katalog</button>
            <button onClick={() => scrollTo("story")}>Cerita Kami</button>
            <button onClick={() => scrollTo("care")}>Leather Care</button>
          </div>
          <div>
            <h4>Bantuan</h4>
            <a href="#contact">Cara Order</a>
            <a href="#contact">Pengiriman</a>
            <a href="#contact">Garansi</a>
          </div>
          <div id="contact">
            <h4>Temukan Kami</h4>
            <p>
              Jl. Pahlawan I No. 90
              <br />
              Bululawang, Malang
            </p>
            <a
              className="social"
              href="https://www.instagram.com/revenleather"
              target="_blank"
              rel="noreferrer"
            >
              <Instagram /> @revenleather
            </a>
            <a
              className="social"
              href="https://www.tiktok.com/@revenleather"
              target="_blank"
              rel="noreferrer"
            >
              <TikTok /> @revenleather
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Reven Leather. All rights reserved.</span>
          <span>Made with character in Malang.</span>
        </div>
      </footer>

      {menuOpen && (
        <div className="mobile-drawer overlay">
          <button
            className="drawer-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Tutup menu"
          >
            <Close />
          </button>
          <div className="brand-logo-panel">
            <BrandLogo />
          </div>
          <nav>
            <button onClick={() => scrollTo("home")}>Beranda</button>
            <button onClick={() => scrollTo("catalog")}>Katalog</button>
            <button onClick={() => scrollTo("story")}>Cerita Kami</button>
            <button onClick={() => scrollTo("care")}>Leather Care</button>
          </nav>
          <p>
            Authentic leather goods,
            <br />
            proudly made in Malang.
          </p>
        </div>
      )}

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Detail ${selected.name}`}
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setSelected(null);
          }}
        >
          <div className="product-modal">
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Tutup detail"
            >
              <Close />
            </button>
            <div className="modal-image-shell">
              <div className="modal-image">
                <img src={selectedMedia.image} alt={selectedMedia.alt} />
                <span>
                  {String(selectedImageIndex + 1).padStart(2, "0")} / {String(selectedGallery.length).padStart(2, "0")}
                </span>
                {selectedImageIndex > 0 && (
                  <button
                    className="modal-gallery-control previous"
                    onClick={() => selectGalleryImage(selected, selectedImageIndex - 1)}
                    aria-label="Foto sebelumnya"
                  >
                    <ChevronLeft />
                  </button>
                )}
                {selectedImageIndex < selectedGallery.length - 1 && (
                  <button
                    className="modal-gallery-control next"
                    onClick={() => selectGalleryImage(selected, selectedImageIndex + 1)}
                    aria-label="Foto berikutnya"
                  >
                    <ChevronRight />
                  </button>
                )}
              </div>
            </div>
            <div className="modal-content">
              <p className="eyebrow">{selected.type}</p>
              <h2>{selected.name}</h2>
              <div className="modal-price">{formatPrice(selected.price)}</div>
              <div className="modal-description">
                {(selected.description ?? [
                  "Keseimbangan antara fungsi dan karakter. Dibuat dari kulit sapi full-grain pilihan, dirancang untuk menua dengan indah di setiap perjalanan.",
                ]).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="variant-label">
                <span>Warna</span>
                <strong>{selectedMedia.color}</strong>
              </div>
              <div className="swatches" aria-label="Pilihan warna">
                {selectedGallery.map((media, index) => (
                  <button
                    key={`${media.color}-${media.image}`}
                    className={selectedImageIndex === index ? "selected" : ""}
                    style={{ backgroundColor: media.swatch }}
                    onClick={() => selectGalleryImage(selected, index)}
                    aria-label={`Pilih warna ${media.color}`}
                    aria-pressed={selectedImageIndex === index}
                    title={media.color}
                  />
                ))}
              </div>
              <div className="purchase-row">
                <div className="qty">
                  <button
                    onClick={() => setQty((current) => Math.max(1, current - 1))}
                    disabled={qty === 1}
                    aria-label="Kurangi jumlah"
                  >
                    <Minus />
                  </button>
                  <span>{qty}</span>
                  <button
                    onClick={() => setQty((current) => Math.min(MAX_QUANTITY, current + 1))}
                    disabled={qty === MAX_QUANTITY}
                    aria-label="Tambah jumlah"
                  >
                    <Plus />
                  </button>
                </div>
                <button className="button button-dark" onClick={() => addToCart(selected)}>
                  Tambah ke tas <Bag />
                </button>
              </div>
              <div className="details">
                <div>
                  <span>Material</span>
                  <strong>{selected.material ?? "Full-grain cowhide"}</strong>
                </div>
                <div>
                  <span>Dimensi</span>
                  <strong>{selected.dimensions ?? "28 × 21 × 8 cm"}</strong>
                </div>
                <div>
                  <span>Garansi</span>
                  <strong>{selected.warranty ?? "12 bulan"}</strong>
                </div>
              </div>
              {(selected.features || selected.overview || selected.includes || selected.notes) && (
                <div className="product-specification">
                  {selected.features && (
                    <section>
                      <h3>Fitur utama</h3>
                      <ul>
                        {selected.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </section>
                  )}
                  {selected.overview && (
                    <section>
                      <h3>Overview</h3>
                      <dl>
                        {selected.overview.map((item) => (
                          <div key={item.label}>
                            <dt>{item.label}</dt>
                            <dd>{item.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </section>
                  )}
                  {selected.includes && (
                    <section>
                      <h3>Termasuk</h3>
                      <ul>
                        {selected.includes.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>
                  )}
                  {selected.notes && (
                    <section>
                      <h3>Catatan penting</h3>
                      <ul>
                        {selected.notes.map((note) => (
                          <li key={note}>{note}</li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <div
          className="cart-backdrop"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setCartOpen(false);
          }}
        >
          <aside className="cart-drawer">
            <div className="cart-head">
              <div>
                <p className="eyebrow">Pilihan Anda</p>
                <h2>
                  Tas belanja <span>({cart.length})</span>
                </h2>
              </div>
              <button onClick={() => setCartOpen(false)} aria-label="Tutup tas">
                <Close />
              </button>
            </div>
            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="cart-empty">
                  <Bag />
                  <h3>Tas Anda masih kosong</h3>
                  <p>Temukan karya yang akan menemani cerita Anda.</p>
                  <button
                    className="button button-dark"
                    onClick={() => {
                      setCartOpen(false);
                      scrollTo("catalog");
                    }}
                  >
                    Jelajahi koleksi
                  </button>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div className="cart-item" key={`${item.id}-${index}`}>
                    <img src={item.image} alt="" />
                    <div>
                      <p>{item.type}</p>
                      <h3>{item.name}</h3>
                      <strong>{formatPrice(item.price)}</strong>
                    </div>
                    <button
                      onClick={() => setCart((items) => items.filter((_, i) => i !== index))}
                      aria-label="Hapus item"
                    >
                      <Close />
                    </button>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="cart-total">
                <div>
                  <span>Subtotal</span>
                  <strong>{formatPrice(cart.reduce((sum, item) => sum + item.price, 0))}</strong>
                </div>
                <p>Ongkos kirim dihitung saat checkout.</p>
                <button className="button button-dark">
                  Lanjut checkout <Arrow />
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
