-- Reven Leather storefront schema for Supabase PostgreSQL.
-- Application tables intentionally stay in `public`; Supabase owns `auth` and `storage`.

begin;

create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  avatar_url text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'))
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  name text not null,
  description text,
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  name text not null,
  short_description text,
  description text,
  material text,
  model text,
  warranty_months smallint check (warranty_months is null or warranty_months >= 0),
  base_price bigint not null check (base_price >= 0),
  currency char(3) not null default 'IDR' check (currency = upper(currency)),
  status text not null default 'draft' check (status in ('draft', 'active', 'archived')),
  is_featured boolean not null default false,
  is_new boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.product_categories (
  product_id uuid not null references public.products(id) on delete cascade,
  category_id uuid not null references public.categories(id) on delete restrict,
  primary key (product_id, category_id)
);

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  sku text not null unique,
  name text not null,
  color_name text,
  color_hex text check (color_hex is null or color_hex ~ '^#[0-9A-Fa-f]{6}$'),
  price_override bigint check (price_override is null or price_override >= 0),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  is_active boolean not null default true,
  is_default boolean not null default false,
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (product_id, name)
);

create unique index product_variants_one_default_per_product
  on public.product_variants(product_id)
  where is_default;

create table public.product_media (
  id uuid primary key default gen_random_uuid(),
  variant_id uuid not null references public.product_variants(id) on delete cascade,
  bucket_id text not null default 'product-media',
  storage_path text not null,
  alt_text text not null,
  sort_order integer not null default 0 check (sort_order >= 0),
  is_primary boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  unique (bucket_id, storage_path)
);

create unique index product_media_one_primary_per_variant
  on public.product_media(variant_id)
  where is_primary;

create table public.product_features (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  body text not null,
  sort_order integer not null default 0 check (sort_order >= 0),
  unique (product_id, sort_order)
);

create table public.product_specifications (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  label text not null,
  value text not null,
  sort_order integer not null default 0 check (sort_order >= 0),
  unique (product_id, label)
);

create table public.product_inclusions (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  body text not null,
  sort_order integer not null default 0 check (sort_order >= 0),
  unique (product_id, sort_order)
);

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete set null,
  email text not null,
  status text not null default 'subscribed' check (status in ('pending', 'subscribed', 'unsubscribed')),
  source text not null default 'website',
  subscribed_at timestamptz not null default timezone('utc', now()),
  unsubscribed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create unique index newsletter_subscribers_email_unique
  on public.newsletter_subscribers(lower(email));

create table public.carts (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  guest_token uuid not null default gen_random_uuid() unique,
  currency char(3) not null default 'IDR' check (currency = upper(currency)),
  checked_out_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create unique index carts_one_active_cart_per_profile
  on public.carts(profile_id)
  where profile_id is not null and checked_out_at is null;

create table public.cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid not null references public.carts(id) on delete cascade,
  variant_id uuid not null references public.product_variants(id) on delete restrict,
  quantity integer not null check (quantity between 1 and 99),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (cart_id, variant_id)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number bigint generated always as identity unique,
  profile_id uuid references public.profiles(id) on delete set null,
  email text not null,
  phone text,
  status text not null default 'pending' check (status in ('pending', 'paid', 'processing', 'shipped', 'completed', 'cancelled', 'refunded')),
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid', 'pending', 'paid', 'failed', 'refunded')),
  currency char(3) not null default 'IDR' check (currency = upper(currency)),
  subtotal bigint not null check (subtotal >= 0),
  discount_total bigint not null default 0 check (discount_total >= 0),
  shipping_total bigint not null default 0 check (shipping_total >= 0),
  grand_total bigint not null check (grand_total >= 0),
  shipping_address jsonb not null default '{}'::jsonb,
  notes text,
  placed_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  variant_id uuid references public.product_variants(id) on delete set null,
  product_name text not null,
  variant_name text,
  sku text,
  unit_price bigint not null check (unit_price >= 0),
  quantity integer not null check (quantity between 1 and 99),
  created_at timestamptz not null default timezone('utc', now())
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  provider text not null,
  provider_reference text unique,
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'expired', 'refunded')),
  amount bigint not null check (amount >= 0),
  raw_response jsonb not null default '{}'::jsonb,
  paid_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index products_catalog_index on public.products(status, is_featured desc, published_at desc);
create index product_variants_catalog_index on public.product_variants(product_id, is_active, sort_order);
create index product_media_gallery_index on public.product_media(variant_id, sort_order);
create index product_features_product_index on public.product_features(product_id, sort_order);
create index orders_profile_index on public.orders(profile_id, placed_at desc);

create trigger profiles_set_updated_at before update on public.profiles
  for each row execute procedure public.set_updated_at();
create trigger categories_set_updated_at before update on public.categories
  for each row execute procedure public.set_updated_at();
create trigger products_set_updated_at before update on public.products
  for each row execute procedure public.set_updated_at();
create trigger variants_set_updated_at before update on public.product_variants
  for each row execute procedure public.set_updated_at();
create trigger newsletter_set_updated_at before update on public.newsletter_subscribers
  for each row execute procedure public.set_updated_at();
create trigger carts_set_updated_at before update on public.carts
  for each row execute procedure public.set_updated_at();
create trigger cart_items_set_updated_at before update on public.cart_items
  for each row execute procedure public.set_updated_at();
create trigger orders_set_updated_at before update on public.orders
  for each row execute procedure public.set_updated_at();
create trigger payments_set_updated_at before update on public.payments
  for each row execute procedure public.set_updated_at();

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-media',
  'product-media',
  true,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_categories enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_media enable row level security;
alter table public.product_features enable row level security;
alter table public.product_specifications enable row level security;
alter table public.product_inclusions enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;

create policy "profiles_select_own" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "profiles_update_own" on public.profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "categories_read_public" on public.categories
  for select to anon, authenticated using (true);
create policy "products_read_active" on public.products
  for select to anon, authenticated using (status = 'active');
create policy "product_categories_read_active" on public.product_categories
  for select to anon, authenticated using (
    exists (select 1 from public.products p where p.id = product_id and p.status = 'active')
  );
create policy "variants_read_active" on public.product_variants
  for select to anon, authenticated using (
    is_active and exists (select 1 from public.products p where p.id = product_id and p.status = 'active')
  );
create policy "media_read_active" on public.product_media
  for select to anon, authenticated using (
    exists (
      select 1
      from public.product_variants v
      join public.products p on p.id = v.product_id
      where v.id = variant_id and v.is_active and p.status = 'active'
    )
  );
create policy "features_read_active" on public.product_features
  for select to anon, authenticated using (
    exists (select 1 from public.products p where p.id = product_id and p.status = 'active')
  );
create policy "specifications_read_active" on public.product_specifications
  for select to anon, authenticated using (
    exists (select 1 from public.products p where p.id = product_id and p.status = 'active')
  );
create policy "inclusions_read_active" on public.product_inclusions
  for select to anon, authenticated using (
    exists (select 1 from public.products p where p.id = product_id and p.status = 'active')
  );

create policy "carts_select_own" on public.carts
  for select to authenticated using (profile_id = (select auth.uid()));
create policy "carts_insert_own" on public.carts
  for insert to authenticated with check (profile_id = (select auth.uid()));
create policy "carts_update_own" on public.carts
  for update to authenticated using (profile_id = (select auth.uid())) with check (profile_id = (select auth.uid()));
create policy "carts_delete_own" on public.carts
  for delete to authenticated using (profile_id = (select auth.uid()));
create policy "cart_items_read_own" on public.cart_items
  for select to authenticated using (
    exists (select 1 from public.carts c where c.id = cart_id and c.profile_id = (select auth.uid()))
  );
create policy "cart_items_write_own" on public.cart_items
  for all to authenticated using (
    exists (select 1 from public.carts c where c.id = cart_id and c.profile_id = (select auth.uid()))
  ) with check (
    exists (select 1 from public.carts c where c.id = cart_id and c.profile_id = (select auth.uid()))
  );
create policy "orders_read_own" on public.orders
  for select to authenticated using (profile_id = (select auth.uid()));
create policy "order_items_read_own" on public.order_items
  for select to authenticated using (
    exists (select 1 from public.orders o where o.id = order_id and o.profile_id = (select auth.uid()))
  );
create policy "payments_read_own" on public.payments
  for select to authenticated using (
    exists (select 1 from public.orders o where o.id = order_id and o.profile_id = (select auth.uid()))
  );
create policy "product_media_public_read" on storage.objects
  for select to anon, authenticated using (bucket_id = 'product-media');

grant usage on schema public to anon, authenticated;
grant select on public.categories, public.products, public.product_categories, public.product_variants,
  public.product_media, public.product_features, public.product_specifications, public.product_inclusions
  to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.carts, public.cart_items to authenticated;
grant select on public.orders, public.order_items, public.payments to authenticated;

commit;
