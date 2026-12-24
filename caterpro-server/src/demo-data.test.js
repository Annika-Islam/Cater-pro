import test from "node:test";
import assert from "node:assert/strict";
import { demoCategories, demoPackages, queryDemoPackages } from "./demo-data.js";

test("demo public catalogue includes visible package records and categories", () => {
  assert.equal(demoCategories.length, 5);
  assert.equal(demoPackages.filter((pkg) => pkg.isVisible && pkg.isAvailable).length, 6);
});

test("catalogue search matches package names case-insensitively", () => {
  const result = queryDemoPackages({ search: "WEDDING" });
  assert.equal(result.data.length, 1);
  assert.match(result.data[0].name, /Wedding/);
});

test("catalogue category filter accepts category id, slug, and name", () => {
  assert.equal(queryDemoPackages({ category: "cat-family" }).data.length, 1);
  assert.equal(queryDemoPackages({ category: "family-catering" }).data.length, 1);
  assert.equal(queryDemoPackages({ category: "Family Catering" }).data.length, 1);
});

test("catalogue price range applies inclusive minimum and maximum values", () => {
  const result = queryDemoPackages({ minPrice: "600", maxPrice: "780" });
  assert.ok(result.data.length > 0);
  assert.ok(result.data.every((pkg) => pkg.pricePerPerson >= 600 && pkg.pricePerPerson <= 780));
});

test("catalogue supports ascending and descending price sorting", () => {
  const ascending = queryDemoPackages({ sort: "price_asc" }).data.map((pkg) => pkg.pricePerPerson);
  const descending = queryDemoPackages({ sort: "price_desc" }).data.map((pkg) => pkg.pricePerPerson);
  assert.deepEqual(ascending, [...ascending].sort((a, b) => a - b));
  assert.deepEqual(descending, [...descending].sort((a, b) => b - a));
});

test("catalogue pagination reports totals and returns only the requested page", () => {
  const first = queryDemoPackages({ page: "1", limit: "2" });
  const second = queryDemoPackages({ page: "2", limit: "2" });
  assert.equal(first.pagination.total, 6);
  assert.equal(first.pagination.totalPages, 3);
  assert.equal(first.data.length, 2);
  assert.equal(second.data.length, 2);
  assert.notEqual(first.data[0]._id, second.data[0]._id);
});

test("catalogue rejects invalid price ranges", () => {
  assert.throws(() => queryDemoPackages({ minPrice: "not-a-number" }), (error) => error.status === 400);
  assert.throws(() => queryDemoPackages({ minPrice: "900", maxPrice: "500" }), (error) => error.status === 400);
});

test("catalogue search treats regular-expression characters as literal text", () => {
  const result = queryDemoPackages({ search: ".*" });
  assert.equal(result.data.length, 0);
});
