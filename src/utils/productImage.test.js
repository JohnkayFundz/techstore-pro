import test from "node:test";
import assert from "node:assert/strict";

import {
  getProductImage,
  PLACEHOLDER_PRODUCT_IMAGE,
} from "./productImage.js";

test("uses the designed fallback when no product is supplied", () => {
  assert.equal(getProductImage(null), PLACEHOLDER_PRODUCT_IMAGE);
});

test("uses the designed fallback when image values are missing and no sample mapping exists", () => {
  assert.equal(
    getProductImage({ name: "Unknown accessory", image: "", images: [] }),
    PLACEHOLDER_PRODUCT_IMAGE
  );
});

test("skips the broken legacy PNG placeholder", () => {
  assert.equal(
    getProductImage({ image: "/placeholder-product.png" }),
    PLACEHOLDER_PRODUCT_IMAGE
  );
});

test("skips the generic SVG placeholder and selects a representative seeded product image", () => {
  const image = getProductImage({
    name: "MacBook Pro M4 16-inch",
    image: "/placeholder-product.svg",
    images: ["/placeholder-product.svg"],
  });
  assert.match(image, /^https:\/\/images\.unsplash\.com\/photo-/);
  assert.match(image, /auto=format/);
});

test("maps each seeded catalogue product family to a representative image", () => {
  const names = [
    "Dell XPS 15",
    "Samsung Galaxy S25",
    "iPhone 16 Pro",
    "Sony WH-1000XM6 Wireless Headphones",
    "Apple Watch Series 10",
    "AirPods Pro 2",
    "ASUS ROG Strix G16",
    "Logitech MX Master 3S",
    "iPad Pro M4",
    "Samsung Galaxy Watch 7",
    "Anker USB-C 7-in-1 Hub",
  ];
  for (const name of names) {
    assert.match(getProductImage({ name, image: "/placeholder-product.svg" }), /^https:\/\/images\.unsplash\.com\/photo-/ , name);
  }
});

test("uses a valid remote image after an invalid legacy image", () => {
  assert.equal(
    getProductImage({
      image: "/placeholder-product.png",
      images: ["https://res.cloudinary.com/demo/image/upload/sample.jpg"],
    }),
    "https://res.cloudinary.com/demo/image/upload/sample.jpg"
  );
});

test("supports common image object shapes", () => {
  assert.equal(
    getProductImage({ image: { secure_url: "https://cdn.example.com/item.webp" } }),
    "https://cdn.example.com/item.webp"
  );
});

test("rejects unsafe and unsupported image protocols", () => {
  assert.equal(
    getProductImage({ image: "javascript:alert(1)" }),
    PLACEHOLDER_PRODUCT_IMAGE
  );
  assert.equal(
    getProductImage({ image: "data:image/png;base64,AAAA" }),
    PLACEHOLDER_PRODUCT_IMAGE
  );
});

test("allows local public asset paths", () => {
  assert.equal(
    getProductImage({ image: "/uploads/product.webp" }),
    "/uploads/product.webp"
  );
});
