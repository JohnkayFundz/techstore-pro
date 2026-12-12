export const PLACEHOLDER_PRODUCT_IMAGE = "/placeholder-product.svg";

const getImageUrl = (value) => {
  if (typeof value === "string") {
    const url = value.trim();
    if (!url || url.includes("via.placeholder.com") || /(?:^|\/)placeholder-product\.png(?:$|[?#])/i.test(url)) return "";
    if (/^(javascript|data|blob):/i.test(url)) return "";
    if (!/^https?:\/\//i.test(url) && !url.startsWith("/")) return "";
    return url;
  }

  if (value && typeof value === "object") {
    return getImageUrl(
      value.url || value.secure_url || value.src || value.path
    );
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

  return PLACEHOLDER_PRODUCT_IMAGE;
}
