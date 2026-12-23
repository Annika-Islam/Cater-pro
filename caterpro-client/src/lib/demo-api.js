"use client";

const STATE_KEY = "caterpro_demo_state_v1";
const SESSION_KEY = "caterpro_demo_session_v1";

const makeId = (prefix) => prefix + "-" + Math.random().toString(36).slice(2, 8) + Date.now().toString(36);
const futureDate = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};
const pastDate = (days) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
};
const clone = (value) => JSON.parse(JSON.stringify(value));
const isoNow = () => new Date().toISOString();

function defaultState() {
  const users = [
    {
      _id: "user-admin-001", id: "user-admin-001", name: "CaterPro Admin",
      email: "admin@caterpro.com", password: "Password@123", role: "admin",
      phone: "+880 1711-000001", address: "Gulshan-2, Dhaka, Bangladesh",
      image: "/images/avatars/admin.svg", isActive: true, createdAt: isoNow(),
    },
    {
      _id: "user-manager-001", id: "user-manager-001", name: "Rafiqul Islam",
      email: "manager1@caterpro.com", password: "Password@123", role: "manager",
      phone: "+880 1711-112233", address: "Dhanmondi 27, Dhaka",
      image: "/images/avatars/manager1.svg", isActive: true, createdAt: isoNow(),
      businessProfile: {
        businessName: "Royal Dawat Catering Co.",
        description: "Heritage Bangladeshi and Mughlai banquet specialists for weddings and corporate events.",
        contactNumber: "+880 1711-112233",
        address: "House 14, Road 27, Dhanmondi, Dhaka",
        businessImage: "/images/hero-banquet.jpg",
      },
    },
    {
      _id: "user-manager-002", id: "user-manager-002", name: "Nusrat Jahan",
      email: "manager2@caterpro.com", password: "Password@123", role: "manager",
      phone: "+880 1811-445566", address: "Banani Road 11, Dhaka",
      image: "/images/avatars/manager2.svg", isActive: true, createdAt: isoNow(),
      businessProfile: {
        businessName: "Saffron & Sage Events",
        description: "Contemporary fusion menus, artisan grazing tables and outdoor garden catering.",
        contactNumber: "+880 1811-445566",
        address: "Level 4, Road 11, Banani, Dhaka",
        businessImage: "/images/hero-feast-card.jpg",
      },
    },
    {
      _id: "user-customer-001", id: "user-customer-001", name: "Tanvir Ahmed",
      email: "customer@caterpro.com", password: "Password@123", role: "customer",
      phone: "+880 1911-778899", address: "Banasree, Dhaka",
      image: "/images/avatars/customer1.svg", isActive: true, createdAt: isoNow(),
    },
    {
      _id: "user-customer-002", id: "user-customer-002", name: "Ayesha Rahman",
      email: "customer2@caterpro.com", password: "Password@123", role: "customer",
      phone: "+880 1812-334455", address: "Mohammadpur, Dhaka",
      image: "/images/avatars/customer2.svg", isActive: true, createdAt: isoNow(),
    },
  ];

  const categories = [
    { _id: "cat-wedding", id: "cat-wedding", name: "Wedding Catering", slug: "wedding-catering", description: "Elegant wedding menus and full-service banquet experiences.", iconOrImage: "/images/pkg-wedding-kacchi.jpg", createdAt: isoNow() },
    { _id: "cat-corporate", id: "cat-corporate", name: "Corporate Catering", slug: "corporate-catering", description: "Reliable business lunches, conferences and corporate events.", iconOrImage: "/images/pkg-corporate-buffet.jpg", createdAt: isoNow() },
    { _id: "cat-outdoor", id: "cat-outdoor", name: "Outdoor Catering", slug: "outdoor-catering", description: "Garden parties, outdoor celebrations and BBQ menus.", iconOrImage: "/images/pkg-outdoor-bbq.jpg", createdAt: isoNow() },
    { _id: "cat-family", id: "cat-family", name: "Family Catering", slug: "family-catering", description: "Warm family dawats and intimate celebrations.", iconOrImage: "/images/pkg-family-dawat.jpg", createdAt: isoNow() },
    { _id: "cat-party", id: "cat-party", name: "Party Catering", slug: "party-catering", description: "Birthday, engagement and special occasion packages.", iconOrImage: "/images/pkg-birthday-feast.jpg", createdAt: isoNow() },
  ];

  const packageSeeds = [
    {
      _id: "pkg-wedding-001", name: "Shahi Mughlai Wedding Banquet",
      categoryId: "cat-wedding", managerId: "user-manager-001",
      description: "A royal wedding feast with fragrant basmati mutton kacchi, chicken roast, kebabs and chilled borhani.",
      images: ["/images/pkg-wedding-kacchi.jpg", "/images/menu-appetizers-platter.jpg"],
      pricePerPerson: 950, minGuests: 150, additionalInfo: "Uniformed waitstaff, chafing dishes and porcelain crockery included.",
      isAvailable: true, isVisible: true, isFeatured: true, isDeleted: false,
      menuItems: [
        { _id: "menu-w1", name: "Old Dhaka Basmati Mutton Kacchi", foodCategory: "Main Course", shortDescription: "Aromatic aged basmati layered with marinated mutton.", image: "/images/pkg-wedding-kacchi.jpg" },
        { _id: "menu-w2", name: "Shahi Biye Bari Chicken Roast", foodCategory: "Main Course", shortDescription: "Ghee-braised chicken roast with fried shallots.", image: "/images/pkg-wedding-kacchi.jpg" },
        { _id: "menu-w3", name: "Beef Jali Kabab", foodCategory: "Appetizer", shortDescription: "Classic spiced minced-beef kebab.", image: "/images/menu-appetizers-platter.jpg" },
        { _id: "menu-w4", name: "Chilled Borhani", foodCategory: "Beverage", shortDescription: "Traditional yogurt-based spiced drink.", image: "/images/menu-desserts-drinks.jpg" },
      ],
    },
    {
      _id: "pkg-corporate-001", name: "Executive Corporate Lunch Buffet",
      categoryId: "cat-corporate", managerId: "user-manager-002",
      description: "A balanced corporate buffet with rice, grilled chicken, seasonal vegetables and dessert.",
      images: ["/images/pkg-corporate-buffet.jpg", "/images/menu-appetizers-platter.jpg"],
      pricePerPerson: 650, minGuests: 40, additionalInfo: "Includes buffet setup, serving staff and disposable premium tableware.",
      isAvailable: true, isVisible: true, isFeatured: true, isDeleted: false,
      menuItems: [
        { _id: "menu-c1", name: "Herb Grilled Chicken", foodCategory: "Main Course", shortDescription: "Tender chicken with fragrant herbs.", image: "/images/pkg-corporate-buffet.jpg" },
        { _id: "menu-c2", name: "Fragrant Polao", foodCategory: "Main Course", shortDescription: "Lightly spiced aromatic rice.", image: "/images/pkg-corporate-buffet.jpg" },
        { _id: "menu-c3", name: "Garden Salad", foodCategory: "Appetizer", shortDescription: "Fresh seasonal vegetables.", image: "/images/menu-appetizers-platter.jpg" },
        { _id: "menu-c4", name: "Seasonal Dessert", foodCategory: "Dessert", shortDescription: "Chef's daily sweet selection.", image: "/images/menu-desserts-drinks.jpg" },
      ],
    },
    {
      _id: "pkg-outdoor-001", name: "Garden Fusion Engagement Feast",
      categoryId: "cat-outdoor", managerId: "user-manager-002",
      description: "A colourful outdoor menu blending Bengali favourites with modern live-grill selections.",
      images: ["/images/pkg-outdoor-bbq.jpg", "/images/hero-feast-card.jpg"],
      pricePerPerson: 780, minGuests: 60, additionalInfo: "Outdoor buffet stations and live-grill service included.",
      isAvailable: true, isVisible: true, isFeatured: true, isDeleted: false,
      menuItems: [
        { _id: "menu-o1", name: "Smoky Chicken BBQ", foodCategory: "Main Course", shortDescription: "Char-grilled chicken with house marinade.", image: "/images/pkg-outdoor-bbq.jpg" },
        { _id: "menu-o2", name: "Mini Shashlik Skewers", foodCategory: "Appetizer", shortDescription: "Grilled skewers with fresh vegetables.", image: "/images/menu-appetizers-platter.jpg" },
        { _id: "menu-o3", name: "Garden Pulao", foodCategory: "Main Course", shortDescription: "Mildly spiced rice with herbs.", image: "/images/pkg-outdoor-bbq.jpg" },
        { _id: "menu-o4", name: "Fruit & Dessert Bar", foodCategory: "Dessert", shortDescription: "Seasonal fruit and mini desserts.", image: "/images/menu-desserts-drinks.jpg" },
      ],
    },
    {
      _id: "pkg-family-001", name: "Family Dawat Celebration",
      categoryId: "cat-family", managerId: "user-manager-001",
      description: "A homely family dawat menu with aromatic biryani, chicken roast, kebabs and traditional dessert.",
      images: ["/images/pkg-family-dawat.jpg", "/images/menu-desserts-drinks.jpg"],
      pricePerPerson: 550, minGuests: 25, additionalInfo: "Delivery, buffet arrangement and serving assistance included.",
      isAvailable: true, isVisible: true, isFeatured: true, isDeleted: false,
      menuItems: [
        { _id: "menu-f1", name: "Chicken Biryani", foodCategory: "Main Course", shortDescription: "Fragrant rice with tender chicken.", image: "/images/pkg-family-dawat.jpg" },
        { _id: "menu-f2", name: "Chicken Roast", foodCategory: "Main Course", shortDescription: "Traditional sweet-spiced roast.", image: "/images/pkg-family-dawat.jpg" },
        { _id: "menu-f3", name: "Vegetable Chop", foodCategory: "Appetizer", shortDescription: "Crisp seasonal vegetable snack.", image: "/images/menu-appetizers-platter.jpg" },
        { _id: "menu-f4", name: "Shahi Firni", foodCategory: "Dessert", shortDescription: "Creamy rice pudding with nuts.", image: "/images/menu-desserts-drinks.jpg" },
      ],
    },
    {
      _id: "pkg-birthday-001", name: "Premium Birthday Party Spread",
      categoryId: "cat-party", managerId: "user-manager-002",
      description: "A party-ready spread of savoury bites, grilled mains, drinks and sweet treats.",
      images: ["/images/pkg-birthday-feast.jpg", "/images/menu-appetizers-platter.jpg"],
      pricePerPerson: 600, minGuests: 20, additionalInfo: "Themed buffet table and event serving support included.",
      isAvailable: true, isVisible: true, isFeatured: true, isDeleted: false,
      menuItems: [
        { _id: "menu-b1", name: "Crispy Chicken Strips", foodCategory: "Appetizer", shortDescription: "Golden crispy chicken strips.", image: "/images/pkg-birthday-feast.jpg" },
        { _id: "menu-b2", name: "BBQ Chicken", foodCategory: "Main Course", shortDescription: "Sweet and smoky grilled chicken.", image: "/images/pkg-birthday-feast.jpg" },
        { _id: "menu-b3", name: "Pasta Alfredo", foodCategory: "Main Course", shortDescription: "Creamy pasta with herbs.", image: "/images/pkg-birthday-feast.jpg" },
        { _id: "menu-b4", name: "Chocolate Pastry", foodCategory: "Dessert", shortDescription: "Soft chocolate mini pastry.", image: "/images/menu-desserts-drinks.jpg" },
      ],
    },
    {
      _id: "pkg-holud-001", name: "Traditional Holud Tasting Menu",
      categoryId: "cat-party", managerId: "user-manager-001",
      description: "A festive turmeric-ceremony menu featuring colourful Bengali snacks and traditional mains.",
      images: ["/images/pkg-holud-tasting.jpg", "/images/menu-appetizers-platter.jpg"],
      pricePerPerson: 720, minGuests: 50, additionalInfo: "Traditional buffet styling and service team included.",
      isAvailable: true, isVisible: true, isFeatured: false, isDeleted: false,
      menuItems: [
        { _id: "menu-h1", name: "Mini Chicken Pitha", foodCategory: "Appetizer", shortDescription: "Savoury bite-sized pitha.", image: "/images/pkg-holud-tasting.jpg" },
        { _id: "menu-h2", name: "Beef Rezala", foodCategory: "Main Course", shortDescription: "Slow-cooked mild Mughlai beef curry.", image: "/images/pkg-holud-tasting.jpg" },
        { _id: "menu-h3", name: "Saffron Polao", foodCategory: "Main Course", shortDescription: "Golden aromatic rice.", image: "/images/pkg-holud-tasting.jpg" },
      ],
    },
  ];

  const categoryMap = Object.fromEntries(categories.map((c) => [c._id, c]));
  const userMap = Object.fromEntries(users.map((u) => [u.id, u]));
  const packages = packageSeeds.map((p) => ({
    ...p,
    category: categoryMap[p.categoryId],
    manager: {
      _id: p.managerId,
      id: p.managerId,
      name: userMap[p.managerId].name,
      businessName: userMap[p.managerId].businessProfile.businessName,
      businessProfile: userMap[p.managerId].businessProfile,
    },
    managerName: userMap[p.managerId].name,
    businessName: userMap[p.managerId].businessProfile.businessName,
    avgRating: 4.8,
    reviewCount: 12,
    createdAt: isoNow(),
    updatedAt: isoNow(),
  }));

  const reviews = [
    { _id: "review-001", customerName: "Ayesha Rahman", rating: 5, comment: "Excellent food quality and very professional service. The family loved the menu.", packageName: "Family Dawat Celebration", createdAt: pastDate(8) },
    { _id: "review-002", customerName: "Tanvir Ahmed", rating: 5, comment: "The corporate buffet was fresh, punctual and beautifully presented.", packageName: "Executive Corporate Lunch Buffet", createdAt: pastDate(12) },
    { _id: "review-003", customerName: "Nadia Karim", rating: 4, comment: "A lovely outdoor event experience with friendly staff.", packageName: "Garden Fusion Engagement Feast", createdAt: pastDate(18) },
  ];

  const bookings = [];
  const addBooking = (data) => {
    const pkg = packages.find((p) => p._id === data.packageId);
    const customer = userMap[data.customerId];
    const manager = userMap[data.managerId];
    const now = isoNow();
    bookings.push({
      _id: data._id,
      id: data._id,
      packageId: pkg._id,
      packageSnapshot: {
        name: pkg.name,
        pricePerPerson: pkg.pricePerPerson,
        images: pkg.images,
        category: pkg.category.name,
      },
      customerId: customer.id,
      customerName: customer.name,
      customerEmail: customer.email,
      customerPhone: customer.phone,
      managerId: manager.id,
      managerName: manager.name,
      businessName: manager.businessProfile.businessName,
      eventType: data.eventType,
      eventDate: data.eventDate,
      location: data.location,
      guestCount: data.guestCount,
      totalAmount: pkg.pricePerPerson * data.guestCount,
      specialInstructions: data.specialInstructions || "",
      bookingStatus: data.bookingStatus,
      paymentStatus: data.paymentStatus || "unpaid",
      paymentMethod: data.paymentStatus === "paid" ? "Stripe Demo" : null,
      isReported: false,
      statusHistory: [{ status: data.bookingStatus, updatedAt: now, note: "Sample booking created for demonstration." }],
      createdAt: data.createdAt || now,
      updatedAt: now,
      paidAt: data.paymentStatus === "paid" ? now : null,
    });
  };

  addBooking({ _id: "booking-demo-001", packageId: "pkg-family-001", customerId: "user-customer-001", managerId: "user-manager-001", eventType: "Family Dawat", eventDate: futureDate(14), location: "Banasree, Dhaka", guestCount: 35, bookingStatus: "pending" });
  addBooking({ _id: "booking-demo-002", packageId: "pkg-corporate-001", customerId: "user-customer-001", managerId: "user-manager-002", eventType: "Corporate Lunch", eventDate: pastDate(2), location: "Gulshan, Dhaka", guestCount: 50, bookingStatus: "completed" });
  addBooking({ _id: "booking-demo-003", packageId: "pkg-wedding-001", customerId: "user-customer-002", managerId: "user-manager-001", eventType: "Wedding Reception", eventDate: futureDate(21), location: "Dhanmondi, Dhaka", guestCount: 180, bookingStatus: "confirmed" });
  addBooking({ _id: "booking-demo-004", packageId: "pkg-outdoor-001", customerId: "user-customer-002", managerId: "user-manager-002", eventType: "Engagement", eventDate: pastDate(1), location: "Banani, Dhaka", guestCount: 70, bookingStatus: "in_progress" });
  addBooking({ _id: "booking-demo-005", packageId: "pkg-birthday-001", customerId: "user-customer-002", managerId: "user-manager-002", eventType: "Birthday Party", eventDate: pastDate(9), location: "Uttara, Dhaka", guestCount: 30, bookingStatus: "completed", paymentStatus: "paid" });

  const transactions = [{
    _id: "tx-demo-001", transactionId: "CP-DEMO-0001", bookingId: "booking-demo-005",
    packageName: "Premium Birthday Party Spread", customerId: "user-customer-002",
    customerName: "Ayesha Rahman", customerEmail: "customer2@caterpro.com",
    managerId: "user-manager-002", managerName: "Nusrat Jahan", amount: 18000,
    currency: "BDT", paymentMethod: "Demo Checkout", status: "paid",
    createdAt: isoNow(), paidAt: isoNow(),
  }];

  return {
    users, categories, packages, reviews, bookings, transactions,
    wishlists: {
      "user-customer-001": ["pkg-wedding-001", "pkg-corporate-001"],
      "user-customer-002": ["pkg-outdoor-001"],
    },
    emails: [],
  };
}

function readState() {
  if (typeof window === "undefined") return defaultState();
  try {
    const raw = window.localStorage.getItem(STATE_KEY);
    if (!raw) {
      const fresh = defaultState();
      window.localStorage.setItem(STATE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    const saved = JSON.parse(raw);
    if (!saved || !Array.isArray(saved.users) || !Array.isArray(saved.packages) || !Array.isArray(saved.bookings)) {
      const fresh = defaultState();
      window.localStorage.setItem(STATE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    return saved;
  } catch {
    return defaultState();
  }
}
function writeState(state) {
  if (typeof window !== "undefined") window.localStorage.setItem(STATE_KEY, JSON.stringify(state));
  return state;
}
function getSessionId() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(SESSION_KEY);
}
function getUser(state, id) {
  return state.users.find((u) => String(u.id || u._id) === String(id));
}
function safeUser(user) {
  if (!user) return null;
  const result = { ...user };
  delete result.password;
  return result;
}

export function getDemoSession() {
  const state = readState();
  const user = getUser(state, getSessionId());
  return safeUser(user);
}
export function signInDemo(email, password) {
  const state = readState();
  const user = state.users.find((u) => u.email.toLowerCase() === String(email || "").trim().toLowerCase());
  if (!user || user.password !== password) throw new Error("Invalid demo email or password. Use the Quick Demo Accounts and Password@123.");
  if (user.isActive === false) throw new Error("This demo account is currently suspended by the administrator.");
  if (typeof window !== "undefined") window.localStorage.setItem(SESSION_KEY, user.id);
  return safeUser(user);
}
export function signUpDemo(form) {
  const state = readState();
  const email = String(form.email || "").trim().toLowerCase();
  if (state.users.some((u) => u.email.toLowerCase() === email)) throw new Error("This email is already registered. Please sign in.");
  if (!String(form.password || "").trim() || form.password.length < 6) throw new Error("Password must be at least 6 characters long.");
  const user = {
    _id: makeId("user"), id: null, name: String(form.name || "New Customer").trim(),
    email, password: form.password, role: "customer", phone: String(form.phone || ""),
    address: "", image: form.image || "/images/avatars/default-user.svg",
    isActive: true, createdAt: isoNow(),
  };
  user.id = user._id;
  state.users.push(user);
  writeState(state);
  if (typeof window !== "undefined") window.localStorage.setItem(SESSION_KEY, user.id);
  return safeUser(user);
}
export function signOutDemo() {
  if (typeof window !== "undefined") window.localStorage.removeItem(SESSION_KEY);
}
export function isDemoMode() {
  return process.env.NEXT_PUBLIC_DEMO_MODE !== "false";
}

function currentUser(state) {
  return getUser(state, getSessionId());
}
function requireUser(state) {
  const user = currentUser(state);
  if (!user) {
    const error = new Error("Please sign in to continue.");
    error.status = 401;
    throw error;
  }
  if (user.isActive === false) {
    const error = new Error("This account is inactive.");
    error.status = 403;
    throw error;
  }
  return user;
}
function requireRole(user, role) {
  if (!user || user.role !== role) {
    const error = new Error("You are not authorized to perform this action.");
    error.status = 403;
    throw error;
  }
}
function asData(data, extra = {}) {
  return { success: true, data: clone(data), ...extra };
}
function notFound(message) {
  const error = new Error(message || "The requested item was not found.");
  error.status = 404;
  throw error;
}
function bodyObject(body) {
  if (!body) return {};
  if (typeof FormData !== "undefined" && body instanceof FormData) {
    const result = {};
    body.forEach((v, k) => { result[k] = v; });
    return result;
  }
  return typeof body === "string" ? JSON.parse(body) : body;
}
function categoryOf(state, pkg) {
  return state.categories.find((c) => c._id === pkg.categoryId) || pkg.category || null;
}
function managerOf(state, pkg) {
  return getUser(state, pkg.managerId);
}
function enrichPackage(state, pkg) {
  const manager = managerOf(state, pkg);
  return {
    ...pkg,
    id: pkg.id || pkg._id,
    category: categoryOf(state, pkg),
    manager: manager ? {
      _id: manager.id, id: manager.id, name: manager.name,
      businessName: manager.businessProfile?.businessName || "Catering Partner",
      businessProfile: manager.businessProfile || {},
    } : pkg.manager,
    managerName: manager?.name || pkg.managerName || "Catering Partner",
    businessName: manager?.businessProfile?.businessName || pkg.businessName || "Catering Partner",
  };
}
function enrichBooking(state, booking) {
  const customer = getUser(state, booking.customerId);
  const manager = getUser(state, booking.managerId);
  const pkg = state.packages.find((p) => p._id === booking.packageId);
  return {
    ...booking,
    id: booking.id || booking._id,
    customer: safeUser(customer),
    manager: safeUser(manager),
    package: pkg ? enrichPackage(state, pkg) : null,
  };
}
function save(state) {
  writeState(state);
}
function addEmail(state, user, eventTag, subject, bodyText) {
  state.emails.unshift({
    _id: makeId("email"), recipientEmail: user?.email || "",
    recipientUserId: user?.id || "", recipientRole: user?.role || "",
    eventTag, subject, bodyText, status: "logged", createdAt: isoNow(),
  });
}
function updateBookingStatus(booking, status, note) {
  booking.bookingStatus = status;
  booking.updatedAt = isoNow();
  booking.statusHistory = booking.statusHistory || [];
  booking.statusHistory.push({ status, updatedAt: booking.updatedAt, note: note || "Updated in CaterPro demo mode." });
}
function ensureOwner(user, resource, key) {
  if (!user || resource[key] !== user.id) {
    const error = new Error("You do not have permission to access this item.");
    error.status = 403;
    throw error;
  }
}
function statusDistribution(bookings) {
  const counts = new Map();
  for (const booking of bookings) {
    counts.set(booking.bookingStatus, (counts.get(booking.bookingStatus) || 0) + 1);
  }
  return Array.from(counts, ([status, count]) => ({ status, count }));
}
function packagePopularity(bookings, includeGuests = false) {
  const grouped = new Map();
  for (const booking of bookings) {
    const name = booking.packageSnapshot?.name || "Catering package";
    const item = grouped.get(name) || { packageName: name, bookings: 0, totalGuests: 0, revenue: 0 };
    item.bookings += 1;
    item.totalGuests += Number(booking.guestCount || 0);
    if (booking.paymentStatus === "paid") item.revenue += Number(booking.totalAmount || 0);
    grouped.set(name, item);
  }
  return Array.from(grouped.values())
    .sort((a, b) => b.bookings - a.bookings)
    .slice(0, 5)
    .map((item) => includeGuests ? item : ({ packageName: item.packageName, bookings: item.bookings, revenue: item.revenue }));
}
function monthlyRevenue(transactions) {
  const grouped = new Map();
  for (const tx of transactions.filter((item) => item.status === "paid")) {
    const date = new Date(tx.paidAt || tx.createdAt || Date.now());
    if (Number.isNaN(date.getTime())) continue;
    const month = date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0");
    const item = grouped.get(month) || { month, revenue: 0, transactions: 0 };
    item.revenue += Number(tx.amount || 0);
    item.transactions += 1;
    grouped.set(month, item);
  }
  return Array.from(grouped.values()).sort((a, b) => a.month.localeCompare(b.month));
}

export async function demoApiFetch(path, options = {}) {
  const state = readState();
  const method = String(options.method || "GET").toUpperCase();
  const url = new URL(path, "https://caterpro-demo.local");
  const pathname = decodeURIComponent(url.pathname.replace(/\/+$/, "") || "/");
  const query = url.searchParams;
  const body = bodyObject(options.body);
  const user = currentUser(state);

  // Public catalogue and reviews
  if (method === "GET" && pathname === "/api/categories") {
    return asData(state.categories.slice().sort((a, b) => a.name.localeCompare(b.name)));
  }
  if (method === "GET" && pathname === "/api/packages/featured") {
    const limit = Math.min(Number(query.get("limit") || 6), 12);
    return asData(state.packages.filter((p) => !p.isDeleted && p.isVisible !== false && p.isAvailable !== false && p.isFeatured).slice(0, limit).map((p) => enrichPackage(state, p)));
  }
  if (method === "GET" && pathname === "/api/packages") {
    const search = (query.get("search") || "").toLowerCase();
    const category = query.get("category") || "";
    const min = Number(query.get("minPrice") || 0);
    const max = Number(query.get("maxPrice") || Number.MAX_SAFE_INTEGER);
    const sort = query.get("sort") || "newest";
    const page = Math.max(1, Number(query.get("page") || 1));
    const limit = Math.min(50, Math.max(1, Number(query.get("limit") || 9)));
    let items = state.packages.filter((p) => !p.isDeleted && p.isVisible !== false && p.isAvailable !== false);
    if (search) items = items.filter((p) => (p.name + " " + p.description + " " + (categoryOf(state, p)?.name || "")).toLowerCase().includes(search));
    if (category) items = items.filter((p) => p.categoryId === category || categoryOf(state, p)?.slug === category || categoryOf(state, p)?.name === category);
    items = items.filter((p) => p.pricePerPerson >= min && p.pricePerPerson <= max);
    if (sort === "price_asc" || sort === "price-low-high") items.sort((a, b) => a.pricePerPerson - b.pricePerPerson);
    else if (sort === "price_desc" || sort === "price-high-low") items.sort((a, b) => b.pricePerPerson - a.pricePerPerson);
    else if (sort === "name_asc") items.sort((a, b) => a.name.localeCompare(b.name));
    else items.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    const total = items.length;
    const data = items.slice((page - 1) * limit, page * limit).map((p) => enrichPackage(state, p));
    return asData(data, { pagination: { total, page, totalPages: Math.max(1, Math.ceil(total / limit)), limit } });
  }
  if (method === "GET" && pathname.startsWith("/api/packages/")) {
    const id = pathname.split("/").pop();
    const pkg = state.packages.find((p) => p._id === id && !p.isDeleted && p.isVisible !== false);
    if (!pkg) notFound("Catering package not found.");
    return asData(enrichPackage(state, pkg));
  }
  if (method === "GET" && pathname === "/api/reviews/public") return asData(state.reviews);

  // Account and profile
  if (pathname === "/api/profile" && method === "GET") {
    const active = requireUser(state);
    return asData(safeUser(active));
  }
  if (pathname === "/api/profile" && method === "PATCH") {
    const active = requireUser(state);
    Object.assign(active, body);
    active.updatedAt = isoNow();
    save(state);
    return asData(safeUser(active), { message: "Profile updated successfully." });
  }

  // Wishlist
  if (pathname === "/api/wishlist/ids" && method === "GET") {
    const active = requireUser(state);
    return asData(state.wishlists[active.id] || []);
  }
  if (pathname === "/api/wishlist" && method === "GET") {
    const active = requireUser(state);
    const ids = state.wishlists[active.id] || [];
    return asData(state.packages.filter((p) => ids.includes(p._id)).map((p) => enrichPackage(state, p)));
  }
  if (pathname === "/api/wishlist/toggle" && method === "POST") {
    const active = requireUser(state);
    requireRole(active, "customer");
    const packageId = String(body.packageId || "");
    if (!state.packages.some((p) => p._id === packageId)) notFound("Package not found.");
    const list = state.wishlists[active.id] || [];
    const saved = !list.includes(packageId);
    state.wishlists[active.id] = saved ? [...list, packageId] : list.filter((id) => id !== packageId);
    save(state);
    return { success: true, saved, message: saved ? "Added to wishlist." : "Removed from wishlist." };
  }
  if (pathname.startsWith("/api/wishlist/") && method === "DELETE") {
    const active = requireUser(state);
    const packageId = pathname.split("/").pop();
    state.wishlists[active.id] = (state.wishlists[active.id] || []).filter((id) => id !== packageId);
    save(state);
    return { success: true, message: "Package removed from wishlist." };
  }

  // Customer bookings, cancellation, reviews and simulated payment
  if (pathname === "/api/bookings" && method === "POST") {
    const active = requireUser(state);
    requireRole(active, "customer");
    const pkg = state.packages.find((p) => p._id === String(body.packageId) && !p.isDeleted && p.isAvailable !== false && p.isVisible !== false);
    if (!pkg) notFound("Selected catering package is not available.");
    const guests = Number(body.guestCount);
    if (!Number.isInteger(guests) || guests < pkg.minGuests) {
      const error = new Error("Guest count must be a whole number of at least " + pkg.minGuests + " guests for this package.");
      error.status = 400; throw error;
    }
    if (!body.eventType || !body.location || !body.eventDate || new Date(body.eventDate) < new Date(new Date().toDateString())) {
      const error = new Error("Please enter a valid event type, future date and event location.");
      error.status = 400; throw error;
    }
    const manager = getUser(state, pkg.managerId);
    const booking = {
      _id: makeId("booking"), packageId: pkg._id,
      packageSnapshot: { name: pkg.name, pricePerPerson: pkg.pricePerPerson, images: pkg.images, category: categoryOf(state, pkg)?.name },
      customerId: active.id, customerName: active.name, customerEmail: active.email, customerPhone: active.phone,
      managerId: pkg.managerId, managerName: manager?.name || "Catering Partner",
      businessName: manager?.businessProfile?.businessName || "Catering Partner",
      eventType: String(body.eventType), eventDate: String(body.eventDate), location: String(body.location),
      guestCount: guests, totalAmount: pkg.pricePerPerson * guests,
      specialInstructions: String(body.specialInstructions || ""),
      bookingStatus: "pending", paymentStatus: "unpaid", isReported: false,
      statusHistory: [{ status: "pending", updatedAt: isoNow(), note: "Booking request submitted in demo mode." }],
      createdAt: isoNow(), updatedAt: isoNow(), paidAt: null,
    };
    state.bookings.unshift(booking);
    addEmail(state, manager, "NEW_BOOKING_REQUEST", "New booking request received", active.name + " requested " + pkg.name + " for " + guests + " guests.");
    save(state);
    return asData(enrichBooking(state, booking), { message: "Booking request submitted successfully. No payment is due until after service completion." });
  }
  if (pathname === "/api/bookings/my" && method === "GET") {
    const active = requireUser(state);
    requireRole(active, "customer");
    const data = state.bookings.filter((b) => b.customerId === active.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map((b) => enrichBooking(state, b));
    const transactions = state.transactions.filter((t) => t.customerId === active.id);
    return asData(data, { transactions: clone(transactions) });
  }
  if (pathname.startsWith("/api/bookings/") && pathname.endsWith("/cancel") && method === "PATCH") {
    const active = requireUser(state);
    const id = pathname.split("/")[3];
    const booking = state.bookings.find((b) => b._id === id);
    if (!booking) notFound("Booking not found.");
    ensureOwner(active, booking, "customerId");
    if (!["pending", "confirmed"].includes(booking.bookingStatus)) {
      const error = new Error("This booking can no longer be cancelled.");
      error.status = 400; throw error;
    }
    updateBookingStatus(booking, "cancelled", "Cancelled by customer in demo mode.");
    save(state);
    return { success: true, message: "Booking cancelled successfully." };
  }
  if (pathname.startsWith("/api/bookings/") && method === "GET") {
    const active = requireUser(state);
    const id = pathname.split("/").pop();
    const booking = state.bookings.find((b) => b._id === id);
    if (!booking) notFound("Booking not found.");
    if (active.role !== "admin" && booking.customerId !== active.id && booking.managerId !== active.id) {
      const error = new Error("You do not have permission to access this booking."); error.status = 403; throw error;
    }
    return asData(enrichBooking(state, booking));
  }
  if (pathname === "/api/reviews" && method === "POST") {
    const active = requireUser(state);
    requireRole(active, "customer");
    const booking = state.bookings.find((b) => b._id === String(body.bookingId) && b.customerId === active.id);
    if (!booking || booking.bookingStatus !== "completed" || booking.paymentStatus !== "paid") {
      const error = new Error("A review can be submitted after the completed booking is paid."); error.status = 400; throw error;
    }
    if (state.reviews.some((r) => r.bookingId === booking._id)) {
      const error = new Error("A review already exists for this booking."); error.status = 409; throw error;
    }
    const review = { _id: makeId("review"), bookingId: booking._id, customerId: active.id, customerName: active.name, packageId: booking.packageId, packageName: booking.packageSnapshot.name, rating: Number(body.rating) || 5, comment: String(body.comment || ""), createdAt: isoNow() };
    state.reviews.unshift(review); save(state);
    return asData(review, { message: "Thank you for your review!" });
  }

  if (pathname === "/api/payments/initiate" && method === "POST") {
    const active = requireUser(state);
    requireRole(active, "customer");
    const booking = state.bookings.find((b) => b._id === String(body.bookingId) && b.customerId === active.id);
    if (!booking) notFound("Booking not found.");
    if (booking.bookingStatus !== "completed") {
      const error = new Error("Payment is only available after the catering manager marks the event as Completed."); error.status = 400; throw error;
    }
    if (booking.paymentStatus === "paid") {
      const error = new Error("This booking has already been paid."); error.status = 409; throw error;
    }
    const sessionId = makeId("demo-session");
    const transactionId = "CP-DEMO-" + Date.now().toString().slice(-8);
    state.transactions.unshift({
      _id: makeId("tx"), transactionId, bookingId: booking._id,
      packageName: booking.packageSnapshot.name, customerId: active.id,
      customerName: active.name, customerEmail: active.email,
      managerId: booking.managerId, managerName: booking.managerName,
      amount: booking.totalAmount, currency: "BDT", paymentMethod: "Demo Checkout",
      gatewaySessionId: sessionId, status: "pending", createdAt: isoNow(), paidAt: null,
    });
    save(state);
    const clientUrl = typeof window !== "undefined" ? window.location.origin : "";
    return { success: true, url: clientUrl + "/payment/success?session_id=" + encodeURIComponent(sessionId) + "&booking_id=" + encodeURIComponent(booking._id), sessionId, transactionId, demo: true };
  }
  if (pathname === "/api/payments/verify" && method === "POST") {
    const active = requireUser(state);
    const tx = state.transactions.find((t) => t.gatewaySessionId === String(body.sessionId));
    if (!tx) notFound("Demo payment session not found.");
    if (tx.customerId !== active.id) {
      const error = new Error("This payment session does not belong to the signed-in customer."); error.status = 403; throw error;
    }
    if (tx.status !== "paid") {
      tx.status = "paid";
      tx.paidAt = isoNow();
      tx.updatedAt = tx.paidAt;
      const booking = state.bookings.find((b) => b._id === tx.bookingId);
      if (booking) {
        booking.paymentStatus = "paid";
        booking.paymentMethod = "Demo Checkout";
        booking.paidAt = tx.paidAt;
        booking.transactionId = tx.transactionId;
        booking.updatedAt = tx.paidAt;
        booking.statusHistory.push({ status: "paid", updatedAt: tx.paidAt, note: "Demo payment completed. No real money was charged." });
      }
      addEmail(state, active, "PAYMENT_COMPLETED", "Demo payment receipt", "Your demo payment of " + tx.amount + " BDT has been recorded. No real money was charged.");
      save(state);
    }
    return asData(tx, { message: "Demo payment verified. No real money was charged.", demo: true });
  }

  // Manager workspace
  if (pathname === "/api/manager/packages" && method === "GET") {
    const active = requireUser(state); requireRole(active, "manager");
    return asData(state.packages.filter((p) => p.managerId === active.id && !p.isDeleted).map((p) => enrichPackage(state, p)));
  }
  if (pathname === "/api/manager/packages" && method === "POST") {
    const active = requireUser(state); requireRole(active, "manager");
    const pkg = {
      _id: makeId("pkg"), managerId: active.id, name: String(body.name || "New Catering Package"),
      description: String(body.description || ""), categoryId: String(body.categoryId || state.categories[0]._id),
      images: [String(body.image || body.images?.[0] || "/images/hero-banquet.jpg")],
      pricePerPerson: Number(body.pricePerPerson || 0), minGuests: Number(body.minGuests || 20),
      additionalInfo: String(body.additionalInfo || ""), isAvailable: body.isAvailable !== false,
      isVisible: body.isVisible !== false, isFeatured: false, isDeleted: false,
      menuItems: Array.isArray(body.menuItems) ? body.menuItems : [],
      createdAt: isoNow(), updatedAt: isoNow(),
    };
    state.packages.unshift(pkg); save(state);
    return asData(enrichPackage(state, pkg), { message: "Catering package created successfully." });
  }
  if (pathname.startsWith("/api/manager/packages/") && method === "PATCH") {
    const active = requireUser(state); requireRole(active, "manager");
    const id = pathname.split("/").pop();
    const pkg = state.packages.find((p) => p._id === id && p.managerId === active.id && !p.isDeleted);
    if (!pkg) notFound("Package not found.");
    const updates = { ...body };
    if (updates.image) { updates.images = [updates.image]; delete updates.image; }
    delete updates._id; delete updates.id; delete updates.managerId;
    Object.assign(pkg, updates, { updatedAt: isoNow() });
    save(state);
    return asData(enrichPackage(state, pkg), { message: "Package updated successfully." });
  }
  if (pathname.startsWith("/api/manager/packages/") && method === "DELETE") {
    const active = requireUser(state); requireRole(active, "manager");
    const id = pathname.split("/").pop();
    const pkg = state.packages.find((p) => p._id === id && p.managerId === active.id);
    if (!pkg) notFound("Package not found.");
    pkg.isDeleted = true; pkg.updatedAt = isoNow(); save(state);
    return { success: true, message: "Package deleted successfully." };
  }
  if (pathname === "/api/manager/bookings" && method === "GET") {
    const active = requireUser(state); requireRole(active, "manager");
    const status = query.get("status") || "all";
    let items = state.bookings.filter((b) => b.managerId === active.id);
    if (status !== "all") items = items.filter((b) => b.bookingStatus === status);
    return asData(items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map((b) => enrichBooking(state, b)));
  }
  if (pathname.startsWith("/api/manager/bookings/") && pathname.endsWith("/respond") && method === "PATCH") {
    const active = requireUser(state); requireRole(active, "manager");
    const id = pathname.split("/")[4];
    const booking = state.bookings.find((b) => b._id === id && b.managerId === active.id);
    if (!booking) notFound("Booking request not found.");
    if (booking.bookingStatus !== "pending" || !["accept", "reject"].includes(body.action)) {
      const error = new Error("Only pending booking requests can be accepted or rejected."); error.status = 400; throw error;
    }
    const next = body.action === "accept" ? "confirmed" : "rejected";
    updateBookingStatus(booking, next, body.action === "accept" ? "Accepted by catering manager." : "Rejected by catering manager.");
    addEmail(state, getUser(state, booking.customerId), "BOOKING_" + next.toUpperCase(), "Booking " + next, "Your booking request is now " + next + ".");
    save(state);
    return { success: true, message: "Booking " + next + " successfully.", data: enrichBooking(state, booking) };
  }
  if (pathname === "/api/manager/events" && method === "GET") {
    const active = requireUser(state); requireRole(active, "manager");
    const items = state.bookings.filter((b) => b.managerId === active.id && ["confirmed", "preparation", "in_progress", "completed"].includes(b.bookingStatus));
    return asData(items.sort((a, b) => String(a.eventDate).localeCompare(String(b.eventDate))).map((b) => enrichBooking(state, b)));
  }
  if (pathname.startsWith("/api/manager/events/") && method === "PATCH") {
    const active = requireUser(state); requireRole(active, "manager");
    const parts = pathname.split("/");
    const id = parts[4];
    const booking = state.bookings.find((b) => b._id === id && b.managerId === active.id);
    if (!booking) notFound("Event not found.");
    const expected = { confirmed: "preparation", preparation: "in_progress", in_progress: "completed" };
    const next = expected[booking.bookingStatus];
    if (!next || (body.nextStatus && body.nextStatus !== next)) {
      const error = new Error("The event cannot move to that status."); error.status = 400; throw error;
    }
    updateBookingStatus(booking, next, "Event status updated by catering manager.");
    if (next === "completed") addEmail(state, getUser(state, booking.customerId), "EVENT_COMPLETED", "Your CaterPro event is complete", "Your event is marked complete. You can now pay in demo mode.");
    save(state);
    return { success: true, message: "Event status updated to " + next.replace("_", " ") + ".", data: enrichBooking(state, booking) };
  }
  if (pathname === "/api/manager/payments" && method === "GET") {
    const active = requireUser(state); requireRole(active, "manager");
    return asData(state.transactions.filter((t) => t.managerId === active.id));
  }

  // Admin workspace
  if (pathname === "/api/admin/managers" && method === "GET") {
    const active = requireUser(state); requireRole(active, "admin");
    return asData(state.users.filter((u) => u.role === "manager").map((m) => ({
      ...safeUser(m),
      packageCount: state.packages.filter((p) => p.managerId === m.id && !p.isDeleted).length,
      bookingCount: state.bookings.filter((b) => b.managerId === m.id).length,
      totalRevenue: state.transactions.filter((t) => t.managerId === m.id && t.status === "paid").reduce((sum, t) => sum + Number(t.amount || 0), 0),
    })));
  }
  if (pathname === "/api/admin/customers" && method === "GET") {
    const active = requireUser(state); requireRole(active, "admin");
    const role = query.get("role") || "customer";
    const search = (query.get("search") || "").toLowerCase();
    const items = state.users.filter((u) => (role === "all" || u.role === role) && (!search || (u.name + u.email).toLowerCase().includes(search)));
    return asData(items.map(safeUser));
  }
  if (pathname.startsWith("/api/admin/managers/") && pathname.endsWith("/details") && method === "GET") {
    const active = requireUser(state); requireRole(active, "admin");
    const id = pathname.split("/")[4];
    const manager = getUser(state, id);
    if (!manager) notFound("Manager not found.");
    return asData({
      manager: safeUser(manager),
      packages: state.packages.filter((p) => p.managerId === id && !p.isDeleted).map((p) => enrichPackage(state, p)),
      bookings: state.bookings.filter((b) => b.managerId === id).map((b) => enrichBooking(state, b)),
    });
  }
  if (pathname.startsWith("/api/admin/managers/") && pathname.endsWith("/status") && method === "PATCH") {
    const active = requireUser(state); requireRole(active, "admin");
    const id = pathname.split("/")[4]; const target = getUser(state, id);
    if (!target || target.role !== "manager") notFound("Manager not found.");
    target.isActive = body.isActive !== undefined ? Boolean(body.isActive) : !target.isActive; save(state);
    return { success: true, message: target.isActive ? "Manager account activated." : "Manager account suspended.", data: safeUser(target) };
  }
  if (pathname.startsWith("/api/admin/users/") && pathname.endsWith("/role") && method === "PATCH") {
    const active = requireUser(state); requireRole(active, "admin");
    const id = pathname.split("/")[4]; const target = getUser(state, id);
    if (!target) notFound("User not found.");
    if (!["customer", "manager", "admin"].includes(body.role)) {
      const error = new Error("Select a valid user role."); error.status = 400; throw error;
    }
    target.role = body.role; save(state);
    return { success: true, message: "User role updated successfully.", data: safeUser(target) };
  }
  if (pathname === "/api/admin/packages" && method === "GET") {
    const active = requireUser(state); requireRole(active, "admin");
    const search = (query.get("search") || "").toLowerCase();
    const category = query.get("category") || "";
    const items = state.packages.filter((p) => !p.isDeleted && (!search || (p.name + p.description).toLowerCase().includes(search)) && (!category || categoryOf(state, p)?._id === category || categoryOf(state, p)?.slug === category || categoryOf(state, p)?.name === category));
    return asData(items.map((p) => enrichPackage(state, p)));
  }
  if (pathname.startsWith("/api/admin/packages/") && method === "PATCH") {
    const active = requireUser(state); requireRole(active, "admin");
    const id = pathname.split("/").pop(); const pkg = state.packages.find((p) => p._id === id);
    if (!pkg) notFound("Package not found.");
    Object.assign(pkg, body, { updatedAt: isoNow() }); save(state);
    return { success: true, message: "Package updated successfully.", data: enrichPackage(state, pkg) };
  }
  if (pathname.startsWith("/api/admin/packages/") && method === "DELETE") {
    const active = requireUser(state); requireRole(active, "admin");
    const id = pathname.split("/").pop(); const pkg = state.packages.find((p) => p._id === id);
    if (!pkg) notFound("Package not found.");
    pkg.isDeleted = true; save(state);
    return { success: true, message: "Package removed successfully." };
  }
  if (pathname === "/api/admin/categories" && method === "POST") {
    const active = requireUser(state); requireRole(active, "admin");
    if (!body.name) { const error = new Error("Category name is required."); error.status = 400; throw error; }
    const category = { _id: makeId("cat"), id: null, name: String(body.name), slug: String(body.name).toLowerCase().replace(/[^a-z0-9]+/g, "-"), description: String(body.description || ""), iconOrImage: String(body.iconOrImage || ""), createdAt: isoNow() };
    category.id = category._id; state.categories.push(category); save(state);
    return { success: true, message: "Category created successfully.", data: category };
  }
  if (pathname.startsWith("/api/admin/categories/") && method === "PATCH") {
    const active = requireUser(state); requireRole(active, "admin");
    const id = pathname.split("/").pop(); const category = state.categories.find((c) => c._id === id);
    if (!category) notFound("Category not found.");
    Object.assign(category, body, { updatedAt: isoNow() });
    if (body.name) category.slug = body.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    save(state); return { success: true, message: "Category updated successfully.", data: category };
  }
  if (pathname.startsWith("/api/admin/categories/") && method === "DELETE") {
    const active = requireUser(state); requireRole(active, "admin");
    const id = pathname.split("/").pop();
    if (state.packages.some((p) => p.categoryId === id && !p.isDeleted)) {
      const error = new Error("Move or remove packages from this category before deleting it."); error.status = 400; throw error;
    }
    state.categories = state.categories.filter((c) => c._id !== id); save(state);
    return { success: true, message: "Category deleted successfully." };
  }
  if (pathname === "/api/admin/bookings" && method === "GET") {
    const active = requireUser(state); requireRole(active, "admin");
    let items = state.bookings.slice();
    const status = query.get("bookingStatus");
    const payment = query.get("paymentStatus");
    const managerId = query.get("managerId");
    const search = (query.get("search") || "").toLowerCase();
    const eventDate = query.get("eventDate");
    if (status && status !== "all") items = items.filter((b) => b.bookingStatus === status);
    if (payment && payment !== "all") items = items.filter((b) => b.paymentStatus === payment);
    if (managerId && managerId !== "all") items = items.filter((b) => b.managerId === managerId);
    if (eventDate) items = items.filter((b) => b.eventDate === eventDate);
    if (search) items = items.filter((b) => (b.customerName + b.packageSnapshot.name + b.location).toLowerCase().includes(search));
    return asData(items.map((b) => enrichBooking(state, b)));
  }
  if (pathname.startsWith("/api/admin/bookings/") && pathname.endsWith("/flag") && method === "PATCH") {
    const active = requireUser(state); requireRole(active, "admin");
    const id = pathname.split("/")[4]; const booking = state.bookings.find((b) => b._id === id);
    if (!booking) notFound("Booking not found.");
    booking.isReported = body.isReported !== undefined ? Boolean(body.isReported) : !booking.isReported;
    booking.updatedAt = isoNow(); save(state);
    return { success: true, message: "Booking flag updated.", data: enrichBooking(state, booking) };
  }
  if ((pathname === "/api/admin/transactions" || pathname === "/api/manager/payments") && method === "GET") {
    const active = requireUser(state);
    if (pathname.startsWith("/api/admin")) requireRole(active, "admin"); else requireRole(active, "manager");
    let items = state.transactions.slice();
    if (active.role === "manager") items = items.filter((t) => t.managerId === active.id);
    if (query.get("status") && query.get("status") !== "all") items = items.filter((t) => t.status === query.get("status"));
    return asData(items);
  }
  if (pathname === "/api/analytics/customer" && method === "GET") {
    const active = requireUser(state); requireRole(active, "customer");
    const own = state.bookings.filter((b) => b.customerId === active.id);
    return asData({
      summary: {
        totalBookings: own.length,
        pendingRequests: own.filter((b) => b.bookingStatus === "pending").length,
        confirmedBookings: own.filter((b) => ["confirmed", "preparation", "in_progress"].includes(b.bookingStatus)).length,
        completedEvents: own.filter((b) => b.bookingStatus === "completed").length,
        awaitingPayment: own.filter((b) => b.bookingStatus === "completed" && b.paymentStatus !== "paid").length,
        totalAmountPaid: own.filter((b) => b.paymentStatus === "paid").reduce((sum, b) => sum + b.totalAmount, 0),
      },
      statusDistribution: statusDistribution(own),
      recentBookings: own.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5).map((b) => enrichBooking(state, b)),
    });
  }
  if (pathname === "/api/analytics/manager" && method === "GET") {
    const active = requireUser(state); requireRole(active, "manager");
    const ownPackages = state.packages.filter((p) => p.managerId === active.id && !p.isDeleted);
    const ownBookings = state.bookings.filter((b) => b.managerId === active.id);
    const ownTransactions = state.transactions.filter((t) => t.managerId === active.id);
    return asData({
      summary: {
        totalPackages: ownPackages.length, totalBookingRequests: ownBookings.length,
        pendingRequests: ownBookings.filter((b) => b.bookingStatus === "pending").length,
        confirmedBookings: ownBookings.filter((b) => ["confirmed", "preparation", "in_progress"].includes(b.bookingStatus)).length,
        completedEvents: ownBookings.filter((b) => b.bookingStatus === "completed").length,
        totalRevenue: ownTransactions.filter((t) => t.status === "paid").reduce((sum, t) => sum + Number(t.amount || 0), 0),
        awaitingPaymentCount: ownBookings.filter((b) => b.bookingStatus === "completed" && b.paymentStatus !== "paid").length,
        awaitingPaymentAmount: ownBookings.filter((b) => b.bookingStatus === "completed" && b.paymentStatus !== "paid").reduce((sum, b) => sum + b.totalAmount, 0),
      },
      statusDistribution: statusDistribution(ownBookings),
      popularPackages: packagePopularity(ownBookings),
      monthlyRevenue: monthlyRevenue(ownTransactions),
      recentBookings: ownBookings.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6).map((b) => enrichBooking(state, b)),
    });
  }
  if (pathname === "/api/analytics/admin" && method === "GET") {
    const active = requireUser(state); requireRole(active, "admin");
    const completedAwaitingPayment = state.bookings
      .filter((b) => b.bookingStatus === "completed" && b.paymentStatus !== "paid")
      .sort((a, b) => String(b.eventDate).localeCompare(String(a.eventDate)))
      .slice(0, 10)
      .map((b) => enrichBooking(state, b));
    const managers = state.users.filter((u) => u.role === "manager");
    const bookingsPerManager = managers.map((manager) => {
      const own = state.bookings.filter((b) => b.managerId === manager.id);
      return {
        managerId: manager.id,
        managerName: manager.name,
        totalBookings: own.length,
        revenue: own.filter((b) => b.paymentStatus === "paid").reduce((sum, b) => sum + Number(b.totalAmount || 0), 0),
      };
    }).filter((item) => item.totalBookings > 0).sort((a, b) => b.totalBookings - a.totalBookings);
    return asData({
      summary: {
        totalCustomers: state.users.filter((u) => u.role === "customer").length,
        totalManagers: managers.length,
        totalPackages: state.packages.filter((p) => !p.isDeleted).length,
        totalBookings: state.bookings.length,
        totalCompletedEvents: state.bookings.filter((b) => b.bookingStatus === "completed").length,
        totalRevenueReceived: state.transactions.filter((t) => t.status === "paid").reduce((sum, t) => sum + Number(t.amount || 0), 0),
        awaitingPaymentCount: completedAwaitingPayment.length,
        awaitingPaymentAmount: completedAwaitingPayment.reduce((sum, b) => sum + Number(b.totalAmount || 0), 0),
      },
      bookingsPerManager,
      statusDistribution: statusDistribution(state.bookings),
      popularPackages: packagePopularity(state.bookings, true),
      completedAwaitingPayment,
      monthlyRevenue: monthlyRevenue(state.transactions),
      recentBookings: state.bookings.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6).map((b) => enrichBooking(state, b)),
    });
  }
  if (pathname === "/api/emails" && method === "GET") {
    const active = requireUser(state);
    const emails = active.role === "admin" ? state.emails : state.emails.filter((e) => e.recipientUserId === active.id);
    return asData(emails);
  }
  if (pathname === "/api/ai/chat" && method === "POST") {
    const message = String(body.message || "").toLowerCase();
    const numbers = message.match(/\d+/g)?.map(Number) || [];
    const guests = numbers.find((n) => n >= 10 && n <= 1000);
    const budget = numbers.find((n) => n >= 5000);
    let matches = state.packages.filter((p) => !p.isDeleted && p.isAvailable !== false && p.isVisible !== false);
    if (guests) matches = matches.filter((p) => guests >= p.minGuests);
    if (budget && guests) matches = matches.filter((p) => p.pricePerPerson * guests <= budget);
    const reply = matches.length
      ? "Here are some CaterPro options from the demo catalogue:\n\n" + matches.slice(0, 3).map((p) => "- " + p.name + " — " + p.pricePerPerson + " BDT/person (minimum " + p.minGuests + " guests)." + (guests ? " Estimated total for " + guests + " guests: " + (p.pricePerPerson * guests).toLocaleString() + " BDT." : "") + " See /packages/" + p._id).join("\n") + "\n\nCaterPro demo mode: bookings are simulated and payments do not charge real money."
      : "I could not find a package matching those details in the demo catalogue. Try a different guest count or budget.";
    return { success: true, reply, groundedPackagesCount: state.packages.length, demo: true };
  }

  const error = new Error("This demo action is not available: " + method + " " + pathname);
  error.status = 404;
  throw error;
}
