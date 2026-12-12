export const PLACEHOLDER_PRODUCT_IMAGE = "/placeholder-product.svg";

const imageUrl = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

// The seeded catalogue intentionally contains placeholder paths. Keep the
// demo visually complete without modifying live MongoDB records or inventing
// product inventory. These are representative editorial photos, not official
// manufacturer packshots.
const SAMPLE_PRODUCT_IMAGES = [
  { match: /macbook pro/i, url: imageUrl("photo-1611186871348-b1ce696e52c9") },
  { match: /dell xps/i, url: imageUrl("photo-1629131726692-1accd0c53ce0") },
  { match: /galaxy s25|iphone 16 pro/i, url: imageUrl("photo-1511707171634-5f897ff02aa9") },
  { match: /sony wh|airpods/i, url: imageUrl("photo-1505740420928-5e560c06d30e") },
  { match: /apple watch|galaxy watch/i, url: imageUrl("photo-1624096104992-9b4fa3a279dd") },
  { match: /rog strix/i, url: imageUrl("photo-1593305841991-05c297ba4575") },
  { match: /mx master/i, url: imageUrl("photo-1677019758488-ca44c974ef62") },
  { match: /ipad pro/i, url: imageUrl("photo-1544244015-9c72fd9c866d") },
  { match: /anker usb-c/i, url: imageUrl("photo-1625842268584-8f3296236761") },
];

const getImageUrl = (value) => {
  if (typeof value === "string") {
    const url = value.trim();
    if (!url || url.includes("via.placeholder.com") || /(?:^|\/)placeholder-product\.png(?:$|[?#])/i.test(url)) return "";
    if (/placeholder-product\.(?:png|svg)(?:$|[?#])/i.test(url)) return "";
    if (/^(javascript|data|blob):/i.test(url)) return "";
    if (!/^https?:\/\//i.test(url) && !url.startsWith("/")) return "";
    return url;
  }

  if (value && typeof value === "object") {
    return getImageUrl(value.url || value.secure_url || value.src || value.path);
  }

  return "";
};

export function getProductImage(product) {
  if (!product) return PLACEHOLDER_PRODUCT_IMAGE;

  const candidates = [
    product.image,
    product.imageUrl,
    product.thumbnail,
    ...(Array.isArray(product.images) ? product.images : []),
    ...(Array.isArray(product.gallery) ? product.gallery : []),
  ];

  for (const candidate of candidates) {
    const url = getImageUrl(candidate);
    if (url) return url;
  }

  const name = String(product.name || "");
  const sample = SAMPLE_PRODUCT_IMAGES.find((item) => item.match.test(name));
  return sample?.url || PLACEHOLDER_PRODUCT_IMAGE;
}
