import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error(
    "SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY wajib diisi. Salin .env.example menjadi .env di root proyek, lalu isi kredensial Supabase.",
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const assetPath = (name) => fileURLToPath(new URL(`../client/public/assets/${name}`, import.meta.url));

const mediaFiles = [
  {
    localPath: assetPath("osiris-backpack.JPG"),
    storagePath: "products/osiris-backpack/brown-01.JPG",
    contentType: "image/jpeg",
  },
  {
    localPath: assetPath("brandon-wallet.webp"),
    storagePath: "products/brandon-wallet/dark-brown-01.webp",
    contentType: "image/webp",
  },
  {
    localPath: assetPath("angkara-multibag.JPG"),
    storagePath: "products/angkara-multi-bag/black-01.JPG",
    contentType: "image/jpeg",
  },
  {
    localPath: assetPath("jason-man-wallet.webp"),
    storagePath: "products/jason-man-wallet/brown-01.webp",
    contentType: "image/webp",
  },
];

const uploadMedia = async () => {
  for (const media of mediaFiles) {
    const file = await readFile(media.localPath);
    const { error } = await supabase.storage.from("product-media").upload(media.storagePath, file, {
      contentType: media.contentType,
      cacheControl: "31536000",
      upsert: true,
    });

    if (error) throw new Error(`Gagal mengunggah ${media.storagePath}: ${error.message}`);
    console.log(`Uploaded: ${media.storagePath}`);
  }
};

uploadMedia().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
