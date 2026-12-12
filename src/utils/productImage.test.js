import test from "node:test";
import assert from "node:assert/strict";

import {
  getProductImage,
  PLACEHOLDER_PRODUCT_IMAGE,
} from "./productImage.js";

test("uses the designed fallback when no product is supplied", () => {
  assert.equal(getProductImage(null), PLACEHOLDER_PRODUCT_IMAGE);
});

test("uses the designed fallback when image values are missing", () => {
  assert.equal(
    getProductImage({ image: "", images: [] }),
    PLACEHOLDER_PRODUCT_IMAGE
  );
});

test("skips the broken legacy PNG placeholder", () => {
  assert.equal(
    getProductImage({ image: "/placeholder-product.png" }),
    PLACEHOLDER_PRODUCT_IMAGE
  );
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
