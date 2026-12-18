-- Complete catalog migration from the former Express static catalog.
-- Run after 202612170001_initial_storefront.sql and 202612170002_seed_osiris_backpack.sql.
-- Upload matching files to the `product-media` bucket with scripts/upload-product-media.mjs.

begin;

alter table public.products
  add column if not exists catalog_sort_order integer not null default 0 check (catalog_sort_order >= 0);

create index if not exists products_catalog_sort_index
  on public.products(status, catalog_sort_order);

insert into public.categories (slug, name, description, sort_order)
values
  ('tas-ransel', 'Tas Ransel', 'Koleksi ransel kulit Reven.', 10),
  ('tas-selempang', 'Tas Selempang', 'Koleksi tas selempang kulit Reven.', 20),
  ('dompet', 'Dompet', 'Koleksi dompet kulit Reven.', 30)
on conflict (slug) do update
  set name = excluded.name,
      description = excluded.description,
      sort_order = excluded.sort_order;

insert into public.products (
  slug,
  name,
  short_description,
  description,
  material,
  model,
  warranty_months,
  base_price,
  currency,
  status,
  is_featured,
  is_new,
  catalog_sort_order,
  published_at
)
values
  (
    'osiris-backpack',
    'Osiris Backpack',
    'Ransel premium kulit Crazy Horse yang gagah, fungsional, dan tahan lama.',
    E'Reven Osiris Backpack adalah ransel premium yang dirancang untuk Anda yang ingin tampil gagah, stylish, dan tetap praktis. Dibuat dari kulit sapi asli jenis Crazy Horse yang semakin menawan seiring pemakaian, tas ini memberi kesan eksklusif sekaligus tahan lama.\n\nOsiris hadir dengan ruang utama yang luas, slot rahasia di dalamnya, serta sistem kunci klip magnet dan tali yang dapat dilepas pasang untuk kenyamanan maksimal. Berbagai slot tambahannya siap menunjang kerja, kuliah, maupun traveling.\n\nOsiris Backpack adalah pilihan tepat bagi Anda yang menginginkan ransel kulit asli premium dengan tampilan gagah, fungsional, dan tahan lama.',
    'Crazy Horse Leather / 100% Full Grain Leather',
    'Backpack Premium Kulit',
    12,
    1290000,
    'IDR',
    'active',
    true,
    false,
    10,
    timezone('utc', now())
  ),
  (
    'brandon-wallet',
    'Brandon Wallet',
    'Dompet Crazy Horse berdesain minimalis, elegan, dan timeless.',
    E'Brandon Wallet mengusung desain minimalis dengan tampilan elegan. Dompet Reven Leather ini menggunakan material Crazy Horse bertekstur yang memberi karakter klasik, maskulin, dan timeless.\n\nWarna-warna netral dengan sentuhan tekstur khas Crazy Horse menciptakan tampilan vintage yang semakin menarik seiring pemakaian. Detail jahitan kontras dan logo emboss khas Reven Leather menjadikannya pilihan untuk gaya sehari-hari yang simpel namun tetap berkarakter.',
    'Crazy Horse / 100% Full Grain Leather',
    'Dompet Ritsleting Pria',
    null,
    320000,
    'IDR',
    'active',
    false,
    true,
    20,
    timezone('utc', now())
  ),
  (
    'angkara-multi-bag',
    'Angkara Multi Bag',
    'Tas selempang multi fungsi dengan kulit anyaman premium.',
    E'Angkara Multi Bag adalah tas selempang pria yang memadukan gaya modern dan fungsionalitas tinggi. Dibuat dari kulit sapi asli berkualitas dengan tekstur anyaman premium di bagian luar, tas ini memberi kesan maskulin, elegan, dan tahan lama.\n\nBahan dalam yang lembut serta resleting YKK original yang kuat membantu menjaga barang bawaan tetap aman dan terorganisir. Desain fleksibelnya memungkinkan Angkara dipakai sebagai sling bag untuk aktivitas harian, clutch untuk acara semi-formal, atau digenggam melalui handgrip belakang saat ingin tampil lebih ringkas.\n\nKombinasi kulit sapi asli premium dan detail anyaman membuat Angkara Multi Bag terlihat elegan tanpa meninggalkan sisi maskulin.',
    'Nappa Woven Leather / 100% Full Grain Leather',
    'Multi Fungsi — 3 Model Pemakaian',
    12,
    774000,
    'IDR',
    'active',
    false,
    false,
    30,
    timezone('utc', now())
  ),
  (
    'jason-man-wallet',
    'Jason Man Wallet',
    'Dompet lipat slim Crazy Horse untuk gaya modern.',
    E'Jason Man Wallet adalah dompet pria terbaru dari Reven Leather yang dirancang untuk gaya hidup modern. Desainnya yang simple dan slim memadukan kepraktisan, gaya maskulin, serta ketahanan premium.\n\nDibuat dari kulit sapi asli jenis Crazy Horse yang semakin menarik seiring pemakaian, bagian dalam dan luar dompet menggunakan kulit asli berkualitas tinggi dengan finishing suede di bagian dalam untuk kelembutan sekaligus daya tahan.\n\nJason Man Wallet adalah dompet kulit asli yang compact namun fungsional, ideal untuk pria aktif yang tetap ingin tampil elegan, praktis, dan stylish.',
    'Crazy Horse Leather / 100% Full Grain Leather',
    'Dompet Lipat Slim Pria',
    12,
    176000,
    'IDR',
    'active',
    false,
    false,
    40,
    timezone('utc', now())
  )
on conflict (slug) do update
  set name = excluded.name,
      short_description = excluded.short_description,
      description = excluded.description,
      material = excluded.material,
      model = excluded.model,
      warranty_months = excluded.warranty_months,
      base_price = excluded.base_price,
      currency = excluded.currency,
      status = excluded.status,
      is_featured = excluded.is_featured,
      is_new = excluded.is_new,
      catalog_sort_order = excluded.catalog_sort_order,
      published_at = excluded.published_at;

delete from public.product_categories
where product_id in (
  select id from public.products
  where slug in ('osiris-backpack', 'brandon-wallet', 'angkara-multi-bag', 'jason-man-wallet')
);

insert into public.product_categories (product_id, category_id)
select product.id, category.id
from (
  values
    ('osiris-backpack', 'tas-ransel'),
    ('brandon-wallet', 'dompet'),
    ('angkara-multi-bag', 'tas-selempang'),
    ('jason-man-wallet', 'dompet')
) as source(product_slug, category_slug)
join public.products product on product.slug = source.product_slug
join public.categories category on category.slug = source.category_slug;

insert into public.product_variants (
  product_id, sku, name, color_name, color_hex, stock_quantity, is_active, is_default, sort_order
)
select
  product.id,
  source.sku,
  source.name,
  source.color_name,
  source.color_hex,
  0,
  true,
  true,
  10
from (
  values
    ('osiris-backpack', 'OSIRIS-BROWN', 'Osiris Backpack — Brown', 'Brown', '#7B4D32'),
    ('brandon-wallet', 'BRANDON-DARK-BROWN', 'Brandon Wallet — Dark Brown', 'Dark Brown', '#3E291D'),
    ('angkara-multi-bag', 'ANGKARA-BLACK', 'Angkara Multi Bag — Black', 'Black', '#1B1B1A'),
    ('jason-man-wallet', 'JASON-BROWN', 'Jason Man Wallet — Brown', 'Brown', '#6B442D')
) as source(product_slug, sku, name, color_name, color_hex)
join public.products product on product.slug = source.product_slug
on conflict (sku) do update
  set product_id = excluded.product_id,
      name = excluded.name,
      color_name = excluded.color_name,
      color_hex = excluded.color_hex,
      is_active = excluded.is_active,
      is_default = excluded.is_default,
      sort_order = excluded.sort_order;

insert into public.product_media (
  variant_id, bucket_id, storage_path, alt_text, sort_order, is_primary
)
select
  variant.id,
  'product-media',
  source.storage_path,
  source.alt_text,
  10,
  true
from (
  values
    ('OSIRIS-BROWN', 'products/osiris-backpack/brown-01.JPG', 'Osiris Backpack warna brown'),
    ('BRANDON-DARK-BROWN', 'products/brandon-wallet/dark-brown-01.webp', 'Brandon Wallet warna dark brown'),
    ('ANGKARA-BLACK', 'products/angkara-multi-bag/black-01.JPG', 'Angkara Multi Bag warna black'),
    ('JASON-BROWN', 'products/jason-man-wallet/brown-01.webp', 'Jason Man Wallet warna brown')
) as source(sku, storage_path, alt_text)
join public.product_variants variant on variant.sku = source.sku
on conflict (bucket_id, storage_path) do update
  set variant_id = excluded.variant_id,
      alt_text = excluded.alt_text,
      sort_order = excluded.sort_order,
      is_primary = excluded.is_primary;

delete from public.product_features
where product_id in (
  select id from public.products
  where slug in ('osiris-backpack', 'brandon-wallet', 'angkara-multi-bag', 'jason-man-wallet')
);

insert into public.product_features (product_id, body, sort_order)
select product.id, source.body, source.sort_order
from (
  values
    ('osiris-backpack', 10, 'Kompartemen utama luas untuk membawa banyak barang.'),
    ('osiris-backpack', 20, 'Slot rahasia tersembunyi di ruang utama.'),
    ('osiris-backpack', 30, 'Sistem kunci klip magnet yang kuat dan praktis.'),
    ('osiris-backpack', 40, 'Slot depan multifungsi untuk kunci dan perlengkapan kecil.'),
    ('osiris-backpack', 50, 'Banyak slot tambahan yang fungsional.'),
    ('osiris-backpack', 60, 'Sistem kunci tali yang dapat dilepas pasang.'),
    ('osiris-backpack', 70, 'Material Crazy Horse yang gagah dan tahan lama.'),
    ('brandon-wallet', 10, '100% Full Grain Crazy Horse Leather.'),
    ('brandon-wallet', 20, 'Tekstur Crazy Horse yang khas.'),
    ('brandon-wallet', 30, '100% handmade oleh pengrajin butik.'),
    ('brandon-wallet', 40, 'Logo Reven Leather dengan detail emboss sebagai identitas brand.'),
    ('brandon-wallet', 50, 'Penutup resleting untuk membantu menjaga barang bawaan tetap tersimpan.'),
    ('brandon-wallet', 60, 'Desain simpel dan ringkas dengan kesan elegan, maskulin, dan timeless.'),
    ('brandon-wallet', 70, 'Detail jahitan yang clean dan halus.'),
    ('brandon-wallet', 80, 'Smooth metal zipper.'),
    ('brandon-wallet', 90, 'Menggunakan furing Reven Leather.'),
    ('brandon-wallet', 100, 'Satu kompartemen utama, satu kompartemen dengan snap button, delapan slot kartu, dan satu slot foto.'),
    ('angkara-multi-bag', 10, 'Satu ruang utama luas untuk dompet, ponsel, dan dokumen kecil.'),
    ('angkara-multi-bag', 20, 'Satu ruang resleting kecil di bagian dalam.'),
    ('angkara-multi-bag', 30, 'Satu ruang resleting kecil di bagian depan.'),
    ('angkara-multi-bag', 40, 'Tiga model pemakaian: selempang, clutch, atau handgrip belakang.'),
    ('angkara-multi-bag', 50, 'Tali panjang adjustable hingga 107 cm.'),
    ('angkara-multi-bag', 60, 'Tali clutch pendek berukuran 21,5 cm.'),
    ('angkara-multi-bag', 70, 'Handgrip kulit premium di bagian belakang.'),
    ('angkara-multi-bag', 80, 'Desain fleksibel untuk gaya formal maupun kasual.'),
    ('jason-man-wallet', 10, 'Terbuat dari kulit sapi asli jenis Crazy Horse.'),
    ('jason-man-wallet', 20, 'Desain slim dan simple, mudah dibawa tanpa ribet.'),
    ('jason-man-wallet', 30, 'Embos tulisan Reven di bagian dalam.'),
    ('jason-man-wallet', 40, 'Logo Reven di bagian depan untuk sentuhan eksklusif.'),
    ('jason-man-wallet', 50, 'Bahan dalam kulit suede yang lembut dan premium.')
) as source(product_slug, sort_order, body)
join public.products product on product.slug = source.product_slug;

delete from public.product_specifications
where product_id in (
  select id from public.products
  where slug in ('osiris-backpack', 'brandon-wallet', 'angkara-multi-bag', 'jason-man-wallet')
);

insert into public.product_specifications (product_id, label, value, sort_order)
select product.id, source.label, source.value, source.sort_order
from (
  values
    ('osiris-backpack', 10, 'Bahan', '100% Kulit Sapi Asli — Crazy Horse Full Grain'),
    ('osiris-backpack', 20, 'Ukuran', 'P 25 cm × T 36 cm × L 10 cm'),
    ('osiris-backpack', 30, 'Warna', 'Brown, Tan'),
    ('osiris-backpack', 40, 'Model', 'Backpack Premium Kulit'),
    ('brandon-wallet', 10, 'Ukuran', 'P 8,5 cm × T 11,5 cm × L 2 cm'),
    ('brandon-wallet', 20, 'Tekstur', 'Crazy Horse'),
    ('brandon-wallet', 30, 'Karakter', 'Permukaan lembut dengan tekstur maskulin dan tampilan vintage yang unik'),
    ('brandon-wallet', 40, 'Warna', 'Dark Brown, Grey, Khaki'),
    ('angkara-multi-bag', 10, 'Bahan luar', 'Kulit sapi asli dengan tekstur anyaman premium'),
    ('angkara-multi-bag', 20, 'Bahan dalam', 'Furing lembut'),
    ('angkara-multi-bag', 30, 'Resleting', 'YKK Original'),
    ('angkara-multi-bag', 40, 'Model', 'Multi fungsi — 3 model pemakaian'),
    ('angkara-multi-bag', 50, 'Warna', 'Maskulin elegan'),
    ('angkara-multi-bag', 60, 'Ukuran', 'P 23 cm × T 14,5 cm × L 6 cm'),
    ('angkara-multi-bag', 70, 'Tali panjang', 'Adjustable hingga 107 cm'),
    ('angkara-multi-bag', 80, 'Tali pendek', 'Clutch 21,5 cm'),
    ('jason-man-wallet', 10, 'Bahan', 'Kulit sapi asli — Crazy Horse Full Grain'),
    ('jason-man-wallet', 20, 'Ukuran', 'P 11,5 cm × T 9 cm × L 1 cm (tertutup)'),
    ('jason-man-wallet', 30, 'Warna', 'Brown (coklat tua), Tan Gosong (coklat muda)'),
    ('jason-man-wallet', 40, 'Model', 'Dompet lipat slim pria'),
    ('jason-man-wallet', 50, 'Kompartemen', 'Satu ruang utama untuk uang kertas'),
    ('jason-man-wallet', 60, 'Slot kartu', 'Enam slot kartu')
) as source(product_slug, sort_order, label, value)
join public.products product on product.slug = source.product_slug;

delete from public.product_inclusions
where product_id in (
  select id from public.products
  where slug in ('osiris-backpack', 'brandon-wallet', 'angkara-multi-bag', 'jason-man-wallet')
);

insert into public.product_inclusions (product_id, body, sort_order)
select product.id, source.body, source.sort_order
from (
  values
    ('osiris-backpack', 10, 'Free gift kulit sapi asli: Dompet STNK, Card Holder, atau Pouch.'),
    ('osiris-backpack', 20, 'Box reguler.'),
    ('osiris-backpack', 30, 'Sertifikat leather.'),
    ('osiris-backpack', 40, 'Kartu garansi pemakaian 1 tahun.'),
    ('brandon-wallet', 10, 'Sertifikat Leather.'),
    ('brandon-wallet', 20, 'Free Dompet STNK.'),
    ('brandon-wallet', 30, 'Box Regular.'),
    ('brandon-wallet', 40, 'Dust Bag.'),
    ('angkara-multi-bag', 10, 'Box Reguler.'),
    ('angkara-multi-bag', 20, 'Free gift kulit sapi asli: Dompet STNK, Card Holder, atau Pouch.'),
    ('angkara-multi-bag', 30, 'Sertifikat keaslian kulit.'),
    ('angkara-multi-bag', 40, 'Kartu garansi pemakaian 1 tahun.'),
    ('jason-man-wallet', 10, 'Free Box Reguler.'),
    ('jason-man-wallet', 20, 'Free gift kulit sapi asli: Dompet STNK, Card Holder, atau Pouch.'),
    ('jason-man-wallet', 30, 'Sertifikat keaslian kulit.'),
    ('jason-man-wallet', 40, 'Kartu garansi pemakaian 1 tahun.')
) as source(product_slug, sort_order, body)
join public.products product on product.slug = source.product_slug;

commit;
