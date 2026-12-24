import test from "node:test";
import assert from "node:assert/strict";
import { ObjectId } from "mongodb";
import {
  toObjectId,
  buildUserIdFilter,
  normalizeUser,
  generateTransactionId,
  slugify,
  isFutureDate,
} from "./helpers.js";

test("toObjectId accepts ObjectId and valid hexadecimal IDs", () => {
  const source = new ObjectId();
  assert.equal(toObjectId(source), source);
  assert.equal(String(toObjectId(String(source))), String(source));
});

test("toObjectId rejects empty and malformed IDs", () => {
  assert.equal(toObjectId(null), null);
  assert.equal(toObjectId("not-an-object-id"), null);
});

test("buildUserIdFilter matches ObjectId and legacy string IDs", () => {
  const id = "507f1f77bcf86cd799439011";
  const filter = buildUserIdFilter(id);
  assert.ok(filter.$or[0]._id instanceof ObjectId);
  assert.equal(filter.$or[1].id, id);
});

test("buildUserIdFilter safely handles non-ObjectId IDs", () => {
  const filter = buildUserIdFilter("demo-user-1");
  assert.deepEqual(filter, { $or: [{ _id: "demo-user-1" }, { id: "demo-user-1" }] });
});

test("normalizeUser supplies safe defaults and preserves inactive status", () => {
  const user = normalizeUser({ _id: "u1", email: "test@example.com", isActive: false });
  assert.equal(user.id, "u1");
  assert.equal(user.role, "customer");
  assert.equal(user.isActive, false);
  assert.equal(user.phone, "");
  assert.equal(user.businessProfile.businessName, "");
});

test("slugify normalizes spaces and punctuation", () => {
  assert.equal(slugify("  Wedding & Party Catering!  "), "wedding-party-catering");
  assert.equal(slugify(""), "");
});

test("isFutureDate rejects malformed input and accepts future dates", () => {
  assert.equal(isFutureDate("not-a-date"), false);
  const future = new Date();
  future.setDate(future.getDate() + 2);
  assert.equal(isFutureDate(future.toISOString().slice(0, 10)), true);
});

test("generateTransactionId creates unique CaterPro transaction IDs", () => {
  const first = generateTransactionId();
  const second = generateTransactionId();
  assert.match(first, /^CPTX-[A-Z0-9]+-[A-F0-9]{8}$/);
  assert.notEqual(first, second);
});
