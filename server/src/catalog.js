import { supabase, supabaseConfigured } from "./supabase.js";

const CATALOG_SELECT = `
  id,
  name,
  short_description,
  description,
  material,
  warranty_months,
  base_price,
  is_featured,
  is_new,
  catalog_sort_order,
  product_categories (
    categories ( name )
  ),
  product_variants (
    id,
    color_name,
    color_hex,
    is_default,
    sort_order,
    product_media (
      bucket_id,
      storage_path,
      alt_text,
      sort_order,
      is_primary
    )
  ),
  product_features ( body, sort_order ),
  product_specifications ( label, value, sort_order ),
  product_inclusions ( body, sort_order )
`;

const bySortOrder = (left, right) => (left.sort_order ?? 0) - (right.sort_order ?? 0);

const paragraphsFrom = (description, fallback) => {
  const paragraphs = (description ?? fallback ?? "")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return paragraphs.length ? paragraphs : undefined;
};

const getPublicMediaUrl = (bucketId, storagePath) =>
  supabase.storage.from(bucketId).getPublicUrl(storagePath).data.publicUrl;

const galleryFrom = (variants) =>
  [...(variants ?? [])]
    .sort((left, right) => {
      if (left.is_default !== right.is_default) return left.is_default ? -1 : 1;
      return bySortOrder(left, right);
    })
    .flatMap((variant) =>
      [...(variant.product_media ?? [])]
        .sort((left, right) => {
          if (left.is_primary !== right.is_primary) return left.is_primary ? -1 : 1;
          return bySortOrder(left, right);
        })
        .map((media) => ({
          image: getPublicMediaUrl(media.bucket_id, media.storage_path),
          color: variant.color_name ?? "Natural",
          swatch: variant.color_hex ?? "#7b4d32",
          alt: media.alt_text,
        })),
    );

const optionalItems = (items, mapItem) => {
  const values = [...(items ?? [])].sort(bySortOrder).map(mapItem).filter(Boolean);
  return values.length ? values : undefined;
};

const mapCatalogProduct = (product) => {
  const gallery = galleryFrom(product.product_variants);
  const category = product.product_categories?.[0]?.categories?.name ?? "Produk kulit";

  return {
    id: product.id,
    name: product.name,
    type: category,
    price: Number(product.base_price),
    image: gallery[0]?.image ?? "",
    color: gallery[0]?.color ?? "Natural",
    badge: product.is_featured ? "Best seller" : product.is_new ? "New" : "",
    material: product.material ?? undefined,
    dimensions:
      product.product_specifications?.find((item) => item.label.toLowerCase() === "ukuran")?.value ??
      undefined,
    warranty: product.warranty_months ? `${product.warranty_months} bulan` : undefined,
    description: paragraphsFrom(product.description, product.short_description),
    features: optionalItems(product.product_features, (item) => item.body),
    overview: optionalItems(product.product_specifications, (item) => ({
      label: item.label,
      value: item.value,
    })),
    includes: optionalItems(product.product_inclusions, (item) => item.body),
    gallery,
  };
};

export class CatalogServiceError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.status = status;
  }
}

export const getCatalogProducts = async () => {
  if (!supabaseConfigured || !supabase) {
    throw new CatalogServiceError(
      "Katalog belum terhubung ke Supabase. Atur SUPABASE_URL dan SUPABASE_PUBLISHABLE_KEY pada server.",
      503,
    );
  }

  const { data, error } = await supabase
    .from("products")
    .select(CATALOG_SELECT)
    .eq("status", "active")
    .order("catalog_sort_order", { ascending: true });

  if (error) {
    console.error("Supabase catalog query failed:", error);
    throw new CatalogServiceError("Katalog tidak dapat dimuat dari database.");
  }

  return (data ?? []).map(mapCatalogProduct);
};
