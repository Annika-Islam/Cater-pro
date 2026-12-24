import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import { formatBDT, formatDate, formatGuestCount, getDashboardPath, EVENT_STAGES } from "./format.js";

class MemoryStorage {
  constructor() { this.values = new Map(); }
  getItem(key) { return this.values.has(key) ? this.values.get(key) : null; }
  setItem(key, value) { this.values.set(key, String(value)); }
  removeItem(key) { this.values.delete(key); }
  clear() { this.values.clear(); }
}

globalThis.window = { localStorage: new MemoryStorage() };
process.env.NEXT_PUBLIC_DEMO_MODE = "true";

const {
  getDemoSession,
  signInDemo,
  signOutDemo,
  signUpDemo,
  isDemoMode,
  demoApiFetch,
} = await import("./demo-api.js");

beforeEach(() => window.localStorage.clear());

test("Demo Mode is enabled by default and reports its state", () => {
  assert.equal(isDemoMode(), true);
});

test("demo login returns safe user data and persists the session", () => {
  const user = signInDemo("admin@caterpro.com", "Password@123");
  assert.equal(user.role, "admin");
  assert.equal(user.email, "admin@caterpro.com");
  assert.equal(Object.hasOwn(user, "password"), false);
  assert.equal(getDemoSession().id, user.id);
});

test("demo login rejects incorrect credentials", () => {
  assert.throws(() => signInDemo("admin@caterpro.com", "wrong-password"), /Invalid demo email or password/);
});

test("logout clears the active demo session", () => {
  signInDemo("customer@caterpro.com", "Password@123");
  signOutDemo();
  assert.equal(getDemoSession(), null);
});

test("registration creates a Customer account and prevents duplicate emails", () => {
  const user = signUpDemo({ name: "New Customer", email: "new@example.com", password: "secret123", phone: "01700000000" });
  assert.equal(user.role, "customer");
  assert.equal(user.email, "new@example.com");
  assert.equal(Object.hasOwn(user, "password"), false);
  assert.throws(() => signUpDemo({ name: "Duplicate", email: "new@example.com", password: "secret123" }), /already registered/);
});

test("public catalogue endpoint returns seeded packages and supports search", async () => {
  const all = await demoApiFetch("/api/packages");
  const wedding = await demoApiFetch("/api/packages?search=wedding");
  assert.ok(Array.isArray(all.data));
  assert.ok(all.data.length >= 5);
  assert.ok(wedding.data.length > 0);
  assert.ok(wedding.data.every((pkg) => pkg.name.toLowerCase().includes("wedding")));
});


test("currency formatting uses BDT grouping and rejects invalid values", () => {
  assert.equal(formatBDT(1250), "1,250 BDT");
  assert.equal(formatBDT("2500"), "2,500 BDT");
  assert.equal(formatBDT(Number.NaN), "—");
  assert.equal(formatBDT(null), "—");
});

test("guest count formatting handles singular, plural and invalid values", () => {
  assert.equal(formatGuestCount(1), "1 guest");
  assert.equal(formatGuestCount(25), "25 guests");
  assert.equal(formatGuestCount("invalid"), "—");
  assert.equal(formatGuestCount(-1), "—");
});

test("date, dashboard routing and event stages expose safe display values", () => {
  assert.equal(formatDate("not-a-date"), "—");
  assert.equal(getDashboardPath("admin"), "/dashboard/admin");
  assert.equal(getDashboardPath("manager"), "/dashboard/manager");
  assert.equal(getDashboardPath("unknown"), "/dashboard/customer");
  assert.deepEqual(EVENT_STAGES.map((stage) => stage.key), ["confirmed", "preparation", "in_progress", "completed"]);
});
