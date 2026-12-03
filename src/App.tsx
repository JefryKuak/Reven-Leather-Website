import { useEffect, useMemo, useState, type SVGProps } from "react";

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
const Chevron = (props: IconProps) => (
  <Icon {...props}>
    <path d="m7 9 5 5 5-5" />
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

const IMG = {
  hero: "https://images.unsplash.com/photo-1613482184972-f9c1022d0928?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxsZWF0aGVyJTIwYmFnfGVufDF8fHx8MTc5NTA4NjIxNHww&ixlib=rb-4.1.0&q=80&w=1080",
  bag: "https://images.unsplash.com/photo-1473188588951-666fce8e7c68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxsZWF0aGVyJTIwYmFnfGVufDF8fHx8MTc5NTA4NjIxNHww&ixlib=rb-4.1.0&q=80&w=1080",
  sling:
    "https://images.unsplash.com/photo-1600857062241-98e5dba7f214?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsZWF0aGVyJTIwYmFnfGVufDF8fHx8MTc5NTA4NjIxNHww&ixlib=rb-4.1.0&q=80&w=1080",
  satchel:
    "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxsZWF0aGVyJTIwYmFnfGVufDF8fHx8MTc5NTA4NjIxNHww&ixlib=rb-4.1.0&q=80&w=1080",
  wallet:
    "https://images.unsplash.com/photo-1627123424574-724758594e93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm93biUyMGxlYXRoZXIlMjB3YWxsZXQlMjBwcm9kdWN0fGVufDF8fHx8MTc5NTA4NjIyOHww&ixlib=rb-4.1.0&q=80&w=1080",
  workshop:
    "https://images.unsplash.com/photo-1628483211662-9bcc692c46dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwY3JhZnRzbWFuJTIwd29ya3Nob3B8ZW58MXx8fHwxNzk1MDg2MjI3fDA&ixlib=rb-4.1.0&q=80&w=1080",
};

const products = [
  {
    id: 1,
    name: "Mahesa Messenger",
    type: "Tas Selempang",
    price: 1290000,
    image: IMG.bag,
    color: "Tan Brown",
    badge: "Best seller",
  },
  {
    id: 2,
    name: "Arsa Sling Bag",
    type: "Tas Selempang",
    price: 849000,
    image: IMG.sling,
    color: "Cognac",
    badge: "New",
  },
  {
    id: 3,
    name: "Nerow Satchel",
    type: "Tas Kerja",
    price: 1749000,
    image: IMG.satchel,
    color: "Charcoal",
    badge: "",
  },
  {
    id: 4,
    name: "Virello Wallet",
    type: "Dompet",
    price: 389000,
    image: IMG.wallet,
    color: "Dark Brown",
    badge: "",
  },
];

const formatPrice = (value: number) => `Rp ${new Intl.NumberFormat("id-ID").format(value)}`;

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [selected, setSelected] = useState<(typeof products)[number] | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<typeof products>([]);
  const [qty, setQty] = useState(1);
  const [careOpen, setCareOpen] = useState<number | null>(0);

  const filtered = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = category === "Semua" || product.type.includes(category);
        const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase());
        return matchesCategory && matchesQuery;
      }),
    [category, query],
  );

  useEffect(() => {
    document.body.style.overflow = selected || cartOpen || menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected, cartOpen, menuOpen]);

  const addToCart = (product: (typeof products)[number]) => {
    setCart((current) => [...current, ...Array(qty).fill(product)]);
    setSelected(null);
    setQty(1);
    setCartOpen(true);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="site-shell">
      <div className="announcement">
        <span>Gratis pengiriman ke seluruh Indonesia untuk pembelian di atas Rp 1.500.000</span>
        <span className="announcement-side">Dibuat dengan bangga di Malang, Indonesia</span>
      </div>

      <header className="header">
        <button className="mobile-menu" aria-label="Buka menu" onClick={() => setMenuOpen(true)}>
          <Menu />
        </button>
        <button
          className="logo-placeholder"
          onClick={() => scrollTo("home")}
          aria-label="Kembali ke beranda"
        >
          <span>LOGO</span>
          <strong>
            REVEN
            <br />
            LEATHER
          </strong>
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
          <img src={IMG.hero} alt="Pria membawa tas kulit cokelat" />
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
          <p className="photo-credit">Foto: Martin / Unsplash</p>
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
            <button className="text-link">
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
          <div className="product-grid">
            {filtered.map((product) => (
              <article className="product-card" key={product.id}>
                <button
                  className="product-image"
                  onClick={() => setSelected(product)}
                  aria-label={`Lihat ${product.name}`}
                >
                  <img src={product.image} alt={product.name} />
                  {product.badge && <span className="product-badge">{product.badge}</span>}
                  <span className="quick-view">
                    Lihat detail <Arrow />
                  </span>
                </button>
                <div className="product-info">
                  <div>
                    <p>{product.type}</p>
                    <h3>{product.name}</h3>
                  </div>
                  <strong>{formatPrice(product.price)}</strong>
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="empty-state">Produk yang Anda cari belum ditemukan.</p>
          )}
        </section>

        <section className="story" id="story">
          <div className="story-image">
            <img src={IMG.workshop} alt="Peralatan dan proses kerajinan kulit" />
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
            <button className="button button-outline">
              Kenali Reven Leather <Arrow />
            </button>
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
              src="/assets/reven/philosophy.png"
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
              src="/assets/reven/commitment.png"
              alt="Tangan memegang detail dompet kulit Reven"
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
          <form onSubmit={(event) => event.preventDefault()}>
            <input
              type="email"
              required
              placeholder="Alamat email Anda"
              aria-label="Alamat email"
            />
            <button type="submit">
              Bergabung <Arrow />
            </button>
          </form>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <div className="footer-brand">
            <div className="logo-placeholder footer-logo">
              <span>LOGO</span>
              <strong>
                REVEN
                <br />
                LEATHER
              </strong>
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
            <a className="social" href="https://instagram.com" target="_blank" rel="noreferrer">
              <Instagram /> @revenleather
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
          <div className="logo-placeholder footer-logo">
            <span>LOGO</span>
            <strong>
              REVEN
              <br />
              LEATHER
            </strong>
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
            <div className="modal-image">
              <img src={selected.image} alt={selected.name} />
              <span>01 / 03</span>
            </div>
            <div className="modal-content">
              <p className="eyebrow">{selected.type}</p>
              <h2>{selected.name}</h2>
              <div className="modal-price">{formatPrice(selected.price)}</div>
              <p className="modal-description">
                Keseimbangan antara fungsi dan karakter. Dibuat dari kulit sapi full-grain pilihan,
                dirancang untuk menua dengan indah di setiap perjalanan.
              </p>
              <div className="variant-label">
                <span>Warna</span>
                <strong>{selected.color}</strong>
              </div>
              <div className="swatches">
                <button className="selected" aria-label="Cokelat" />
                <button aria-label="Hitam" />
                <button aria-label="Olive" />
              </div>
              <div className="purchase-row">
                <div className="qty">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Kurangi jumlah">
                    <Minus />
                  </button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(qty + 1)} aria-label="Tambah jumlah">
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
                  <strong>Full-grain cowhide</strong>
                </div>
                <div>
                  <span>Dimensi</span>
                  <strong>28 × 21 × 8 cm</strong>
                </div>
                <div>
                  <span>Garansi</span>
                  <strong>12 bulan</strong>
                </div>
              </div>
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
