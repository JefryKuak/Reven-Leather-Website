-- Initial Osiris catalog seed. The complete current catalog is seeded in 202612180003.
-- Product images live in Supabase Storage, not inside PostgreSQL rows.

begin;

do $$
declare
  backpack_category_id uuid;
  osiris_product_id uuid;
  osiris_variant_id uuid;
begin
  insert into public.categories (slug, name, description, sort_order)
  values ('tas-ransel', 'Tas Ransel', 'Koleksi ransel kulit Reven.', 10)
  on conflict (slug) do update
    set name = excluded.name,
        description = excluded.description,
        sort_order = excluded.sort_order
  returning id into backpack_category_id;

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
    published_at
  )
  values (
    'osiris-backpack',
    'Osiris Backpack',
    'Ransel premium kulit Crazy Horse yang gagah, fungsional, dan tahan lama.',
    'Reven Osiris Backpack adalah ransel premium yang dirancang untuk Anda yang ingin tampil gagah, stylish, dan tetap praktis. Dibuat dari kulit sapi asli jenis Crazy Horse yang semakin menawan seiring pemakaian, tas ini memberi kesan eksklusif sekaligus tahan lama.' || E'\n\n' ||
    'Osiris hadir dengan ruang utama yang luas, slot rahasia di dalamnya, serta sistem kunci klip magnet dan tali yang dapat dilepas pasang untuk kenyamanan maksimal. Berbagai slot tambahannya siap menunjang kerja, kuliah, maupun traveling.' || E'\n\n' ||
    'Osiris Backpack adalah pilihan tepat bagi Anda yang menginginkan ransel kulit asli premium dengan tampilan gagah, fungsional, dan tahan lama.',
    'Crazy Horse Leather — 100% Full Grain Leather',
    'Backpack premium kulit',
    12,
    1290000,
    'IDR',
    'active',
    true,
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
        published_at = excluded.published_at
  returning id into osiris_product_id;

  insert into public.product_categories (product_id, category_id)
  values (osiris_product_id, backpack_category_id)
  on conflict do nothing;

  insert into public.product_variants (
    product_id, sku, name, color_name, color_hex, stock_quantity, is_active, is_default, sort_order
  )
  values (
    osiris_product_id, 'OSIRIS-BROWN', 'Osiris Backpack — Brown', 'Brown', '#7B4D32', 0, true, true, 10
  )
  on conflict (sku) do update
    set name = excluded.name,
        color_name = excluded.color_name,
        color_hex = excluded.color_hex,
        is_active = excluded.is_active,
        is_default = excluded.is_default,
        sort_order = excluded.sort_order
  returning id into osiris_variant_id;

  insert into public.product_media (
    variant_id, bucket_id, storage_path, alt_text, sort_order, is_primary
  )
  values (
    osiris_variant_id,
    'product-media',
    'products/osiris-backpack/brown-01.JPG',
    'Osiris Backpack warna brown',
    10,
    true
  )
  on conflict (bucket_id, storage_path) do update
    set variant_id = excluded.variant_id,
        alt_text = excluded.alt_text,
        sort_order = excluded.sort_order,
        is_primary = excluded.is_primary;

  delete from public.product_features where product_id = osiris_product_id;
  insert into public.product_features (product_id, body, sort_order)
  select osiris_product_id, feature, position::integer
  from unnest(array[
    'Kompartemen utama luas untuk membawa banyak barang.',
    'Slot rahasia tersembunyi di ruang utama.',
    'Sistem kunci klip magnet yang kuat dan praktis.',
    'Slot depan multifungsi untuk kunci dan perlengkapan kecil.',
    'Banyak slot tambahan yang fungsional.',
    'Sistem kunci tali yang dapat dilepas pasang.',
    'Material Crazy Horse yang gagah dan tahan lama.'
  ]::text[]) with ordinality as items(feature, position);

  delete from public.product_specifications where product_id = osiris_product_id;
  insert into public.product_specifications (product_id, label, value, sort_order)
  values
    (osiris_product_id, 'Bahan', '100% Kulit Sapi Asli — Crazy Horse Full Grain', 10),
    (osiris_product_id, 'Ukuran', 'P 25 cm × T 36 cm × L 10 cm', 20),
    (osiris_product_id, 'Warna', 'Brown, Tan', 30),
    (osiris_product_id, 'Model', 'Backpack Premium Kulit', 40);

  delete from public.product_inclusions where product_id = osiris_product_id;
  insert into public.product_inclusions (product_id, body, sort_order)
  select osiris_product_id, item, position::integer
  from unnest(array[
    'Free Gift Kulit Sapi Asli: Dompet STNK, Card Holder, atau Pouch.',
    'Box Reguler.',
    'Sertifikat Leather.',
    'Kartu Garansi Pemakaian 1 Tahun.'
  ]::text[]) with ordinality as items(item, position);
end;
$$;

commit;
