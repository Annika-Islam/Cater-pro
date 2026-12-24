import test, { before, after } from "node:test";
import assert from "node:assert/strict";

process.env.DEMO_MODE = "true";
process.env.NODE_ENV = "production";
process.env.VERCEL = "1";

const { default: app } = await import("./index.js");
let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
  });
  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
});

test("public Express API responds with categories and package catalogue", async () => {
  const [categoriesResponse, packagesResponse] = await Promise.all([
    fetch(`${baseUrl}/api/categories`),
    fetch(`${baseUrl}/api/packages`),
  ]);
  assert.equal(categoriesResponse.status, 200);
  assert.equal(packagesResponse.status, 200);
  const categories = await categoriesResponse.json();
  const packages = await packagesResponse.json();
  assert.equal(categories.data.length, 5);
  assert.equal(packages.data.length, 6);
  assert.equal(packages.pagination.total, 6);
});

test("public Express API applies backend search, category and price filters", async () => {
  const response = await fetch(`${baseUrl}/api/packages?search=wedding&category=wedding-catering&minPrice=900&maxPrice=1000`);
  const result = await response.json();
  assert.equal(response.status, 200);
  assert.equal(result.data.length, 1);
  assert.equal(result.data[0]._id, "pkg-wedding-001");
});

test("public Express API sorts and paginates package records", async () => {
  const response = await fetch(`${baseUrl}/api/packages?sort=price_asc&page=1&limit=2`);
  const result = await response.json();
  assert.equal(response.status, 200);
  assert.equal(result.data.length, 2);
  assert.ok(result.data[0].pricePerPerson <= result.data[1].pricePerPerson);
  assert.equal(result.pagination.totalPages, 3);
});

test("public Express API returns complete package details and a real 404 for unknown IDs", async () => {
  const [detailResponse, missingResponse] = await Promise.all([
    fetch(`${baseUrl}/api/packages/pkg-family-001`),
    fetch(`${baseUrl}/api/packages/not-a-real-package`),
  ]);
  const detail = await detailResponse.json();
  assert.equal(detailResponse.status, 200);
  assert.equal(detail.data.category.name, "Family Catering");
  assert.ok(detail.data.menuItems.length > 0);
  assert.equal(missingResponse.status, 404);
});

test("account-specific backend APIs explain the Demo Mode limitation", async () => {
  const response = await fetch(`${baseUrl}/api/bookings`);
  const result = await response.json();
  assert.equal(response.status, 503);
  assert.equal(result.demo, true);
});
