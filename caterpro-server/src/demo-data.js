export const demoCategories = [
  { _id: "cat-corporate", id: "cat-corporate", name: "Corporate Catering", slug: "corporate-catering", description: "Reliable business lunches, conferences and corporate events.", iconOrImage: "/images/pkg-corporate-buffet.jpg" },
  { _id: "cat-family", id: "cat-family", name: "Family Catering", slug: "family-catering", description: "Warm family dawats and intimate celebrations.", iconOrImage: "/images/pkg-family-dawat.jpg" },
  { _id: "cat-outdoor", id: "cat-outdoor", name: "Outdoor Catering", slug: "outdoor-catering", description: "Garden parties, outdoor celebrations and BBQ menus.", iconOrImage: "/images/pkg-outdoor-bbq.jpg" },
  { _id: "cat-party", id: "cat-party", name: "Party Catering", slug: "party-catering", description: "Birthday, engagement and special occasion packages.", iconOrImage: "/images/pkg-birthday-feast.jpg" },
  { _id: "cat-wedding", id: "cat-wedding", name: "Wedding Catering", slug: "wedding-catering", description: "Elegant wedding menus and full-service banquet experiences.", iconOrImage: "/images/pkg-wedding-kacchi.jpg" },
];

const managers = {
  "user-manager-001": {
    _id: "user-manager-001",
    id: "user-manager-001",
    name: "Rafiqul Islam",
    image: "/images/avatars/manager1.svg",
    businessProfile: {
      businessName: "Royal Dawat Catering Co.",
      description: "Heritage Bangladeshi and Mughlai banquet specialists for weddings and corporate events.",
      contactNumber: "+880 1711-112233",
      address: "House 14, Road 27, Dhanmondi, Dhaka",
      businessImage: "/images/hero-banquet.jpg",
    },
  },
  "user-manager-002": {
    _id: "user-manager-002",
    id: "user-manager-002",
    name: "Nusrat Jahan",
    image: "/images/avatars/manager2.svg",
    businessProfile: {
      businessName: "Saffron & Sage Events",
      description: "Contemporary event catering, garden feasts and celebration menus.",
      contactNumber: "+880 1811-445566",
      address: "Road 11, Banani, Dhaka",
      businessImage: "/images/hero-feast-card.jpg",
    },
  },
};

const categoryById = Object.fromEntries(demoCategories.map((category) => [category._id, category]));

const packageSeeds = [
  {
    _id: "pkg-wedding-001",
    name: "Shahi Mughlai Wedding Banquet",
    categoryId: "cat-wedding",
    managerId: "user-manager-001",
    description: "A royal wedding feast with fragrant basmati mutton kacchi, chicken roast, kebabs and chilled borhani.",
    images: ["/images/pkg-wedding-kacchi.jpg", "/images/menu-appetizers-platter.jpg"],
    pricePerPerson: 950,
    minGuests: 150,
    additionalInfo: "Uniformed waitstaff, chafing dishes and porcelain crockery included.",
    menuItems: [
      { _id: "menu-w1", name: "Old Dhaka Basmati Mutton Kacchi", foodCategory: "Main Course", shortDescription: "Aromatic aged basmati layered with marinated mutton.", image: "/images/pkg-wedding-kacchi.jpg" },
      { _id: "menu-w2", name: "Shahi Biye Bari Chicken Roast", foodCategory: "Main Course", shortDescription: "Ghee-braised chicken roast with fried shallots.", image: "/images/pkg-wedding-kacchi.jpg" },
      { _id: "menu-w3", name: "Beef Jali Kabab", foodCategory: "Appetizer", shortDescription: "Classic spiced minced-beef kebab.", image: "/images/menu-appetizers-platter.jpg" },
      { _id: "menu-w4", name: "Chilled Borhani", foodCategory: "Beverage", shortDescription: "Traditional yogurt-based spiced drink.", image: "/images/menu-desserts-drinks.jpg" },
    ],
    isAvailable: true, isVisible: true, isFeatured: true, isDeleted: false,
    createdAt: "2026-12-20T10:00:00.000Z",
  },
  {
    _id: "pkg-corporate-001",
    name: "Executive Corporate Lunch Buffet",
    categoryId: "cat-corporate",
    managerId: "user-manager-002",
    description: "A balanced corporate buffet with rice, grilled chicken, seasonal vegetables and dessert.",
    images: ["/images/pkg-corporate-buffet.jpg", "/images/menu-appetizers-platter.jpg"],
    pricePerPerson: 650,
    minGuests: 40,
    additionalInfo: "On-time office delivery, buffet setup and serving support included.",
    menuItems: [
      { _id: "menu-c1", name: "Steamed Fragrant Rice", foodCategory: "Main Course", shortDescription: "Lightly aromatic long-grain rice.", image: "/images/pkg-corporate-buffet.jpg" },
      { _id: "menu-c2", name: "Grilled Chicken", foodCategory: "Main Course", shortDescription: "Herb-marinated grilled chicken.", image: "/images/pkg-corporate-buffet.jpg" },
      { _id: "menu-c3", name: "Seasonal Vegetable Medley", foodCategory: "Side Dish", shortDescription: "Fresh seasonal vegetables.", image: "/images/menu-appetizers-platter.jpg" },
      { _id: "menu-c4", name: "Caramel Custard", foodCategory: "Dessert", shortDescription: "Classic chilled caramel custard.", image: "/images/menu-desserts-drinks.jpg" },
    ],
    isAvailable: true, isVisible: true, isFeatured: true, isDeleted: false,
    createdAt: "2026-12-18T10:00:00.000Z",
  },
  {
    _id: "pkg-outdoor-001",
    name: "Garden Fusion Engagement Feast",
    categoryId: "cat-outdoor",
    managerId: "user-manager-002",
    description: "An open-air celebration menu featuring BBQ favourites, fresh salads and elegant desserts.",
    images: ["/images/pkg-outdoor-bbq.jpg", "/images/hero-feast-card.jpg"],
    pricePerPerson: 780,
    minGuests: 60,
    additionalInfo: "Outdoor buffet stations and event serving assistance included.",
    menuItems: [
      { _id: "menu-o1", name: "Smoky BBQ Chicken", foodCategory: "Main Course", shortDescription: "Char-grilled chicken with house marinade.", image: "/images/pkg-outdoor-bbq.jpg" },
      { _id: "menu-o2", name: "Beef Seekh Kebab", foodCategory: "Appetizer", shortDescription: "Grilled minced beef kebab.", image: "/images/menu-appetizers-platter.jpg" },
      { _id: "menu-o3", name: "Garden Fresh Salad", foodCategory: "Side Dish", shortDescription: "Crisp greens and seasonal vegetables.", image: "/images/hero-feast-card.jpg" },
      { _id: "menu-o4", name: "Seasonal Fruit Dessert", foodCategory: "Dessert", shortDescription: "Fresh seasonal fruit selection.", image: "/images/menu-desserts-drinks.jpg" },
    ],
    isAvailable: true, isVisible: true, isFeatured: true, isDeleted: false,
    createdAt: "2026-12-16T10:00:00.000Z",
  },
  {
    _id: "pkg-family-001",
    name: "Family Dawat Celebration",
    categoryId: "cat-family",
    managerId: "user-manager-001",
    description: "A homely family dawat menu with aromatic biryani, chicken roast, kebabs and traditional dessert.",
    images: ["/images/pkg-family-dawat.jpg", "/images/menu-desserts-drinks.jpg"],
    pricePerPerson: 550,
    minGuests: 25,
    additionalInfo: "Delivery, buffet arrangement and serving assistance included.",
    menuItems: [
      { _id: "menu-f1", name: "Chicken Biryani", foodCategory: "Main Course", shortDescription: "Fragrant rice with tender chicken.", image: "/images/pkg-family-dawat.jpg" },
      { _id: "menu-f2", name: "Chicken Roast", foodCategory: "Main Course", shortDescription: "Traditional sweet-spiced roast.", image: "/images/pkg-family-dawat.jpg" },
      { _id: "menu-f3", name: "Vegetable Chop", foodCategory: "Appetizer", shortDescription: "Crisp seasonal vegetable snack.", image: "/images/menu-appetizers-platter.jpg" },
      { _id: "menu-f4", name: "Shahi Firni", foodCategory: "Dessert", shortDescription: "Creamy rice pudding with nuts.", image: "/images/menu-desserts-drinks.jpg" },
    ],
    isAvailable: true, isVisible: true, isFeatured: true, isDeleted: false,
    createdAt: "2026-12-14T10:00:00.000Z",
  },
  {
    _id: "pkg-birthday-001",
    name: "Premium Birthday Party Spread",
    categoryId: "cat-party",
    managerId: "user-manager-002",
    description: "A party-ready spread of savoury bites, grilled mains, drinks and sweet treats.",
    images: ["/images/pkg-birthday-feast.jpg", "/images/menu-appetizers-platter.jpg"],
    pricePerPerson: 600,
    minGuests: 20,
    additionalInfo: "Themed buffet table and event serving support included.",
    menuItems: [
      { _id: "menu-b1", name: "Crispy Chicken Strips", foodCategory: "Appetizer", shortDescription: "Golden crispy chicken strips.", image: "/images/pkg-birthday-feast.jpg" },
      { _id: "menu-b2", name: "BBQ Chicken", foodCategory: "Main Course", shortDescription: "Sweet and smoky grilled chicken.", image: "/images/pkg-birthday-feast.jpg" },
      { _id: "menu-b3", name: "Pasta Salad", foodCategory: "Side Dish", shortDescription: "Creamy pasta with fresh vegetables.", image: "/images/menu-appetizers-platter.jpg" },
      { _id: "menu-b4", name: "Celebration Cupcakes", foodCategory: "Dessert", shortDescription: "Assorted mini celebration cupcakes.", image: "/images/menu-desserts-drinks.jpg" },
    ],
    isAvailable: true, isVisible: true, isFeatured: true, isDeleted: false,
    createdAt: "2026-12-12T10:00:00.000Z",
  },
  {
    _id: "pkg-holud-001",
    name: "Traditional Holud Tasting Menu",
    categoryId: "cat-party",
    managerId: "user-manager-001",
    description: "A colourful holud celebration menu with Bengali favourites, light snacks and festive sweets.",
    images: ["/images/pkg-holud-tasting.jpg", "/images/menu-appetizers-platter.jpg"],
    pricePerPerson: 720,
    minGuests: 50,
    additionalInfo: "Traditional serving arrangement and event support included.",
    menuItems: [
      { _id: "menu-h1", name: "Mini Kacchi Biryani", foodCategory: "Main Course", shortDescription: "Small-portion aromatic kacchi biryani.", image: "/images/pkg-holud-tasting.jpg" },
      { _id: "menu-h2", name: "Chicken Tikka", foodCategory: "Appetizer", shortDescription: "Spiced grilled chicken bites.", image: "/images/menu-appetizers-platter.jpg" },
      { _id: "menu-h3", name: "Jilapi", foodCategory: "Dessert", shortDescription: "Traditional syrup-soaked sweet.", image: "/images/menu-desserts-drinks.jpg" },
    ],
    isAvailable: true, isVisible: true, isFeatured: false, isDeleted: false,
    createdAt: "2026-12-10T10:00:00.000Z",
  },
];

export const demoPackages = packageSeeds.map((pkg) => {
  const category = categoryById[pkg.categoryId];
  const manager = managers[pkg.managerId];
  return {
    ...pkg,
    id: pkg._id,
    category,
    manager: { ...manager, businessName: manager.businessProfile.businessName },
    managerName: manager.name,
    businessName: manager.businessProfile.businessName,
    avgRating: 4.8,
    reviewCount: 12,
  };
});

export const demoReviews = [
  { _id: "review-001", customerName: "Ayesha Rahman", rating: 5, comment: "Excellent food quality and very professional service. The family loved the menu.", packageName: "Family Dawat Celebration", createdAt: "2026-12-16T10:00:00.000Z" },
  { _id: "review-002", customerName: "Tanvir Ahmed", rating: 5, comment: "The corporate buffet was fresh, punctual and beautifully presented.", packageName: "Executive Corporate Lunch Buffet", createdAt: "2026-12-12T10:00:00.000Z" },
  { _id: "review-003", customerName: "Nadia Karim", rating: 4, comment: "A lovely outdoor event experience with friendly staff.", packageName: "Garden Fusion Engagement Feast", createdAt: "2026-12-06T10:00:00.000Z" },
];

export function queryDemoPackages(params = {}) {
  const search = String(params.search || "").trim().toLowerCase();
  const category = String(params.category || "").trim().toLowerCase();
  const sort = String(params.sort || "newest");
  const page = Math.max(1, Number.parseInt(params.page, 10) || 1);
  const limit = Math.min(24, Math.max(1, Number.parseInt(params.limit, 10) || 9));
  const minPrice = params.minPrice === undefined || params.minPrice === "" ? null : Number(params.minPrice);
  const maxPrice = params.maxPrice === undefined || params.maxPrice === "" ? null : Number(params.maxPrice);

  if (minPrice !== null && (!Number.isFinite(minPrice) || minPrice < 0)) {
    const error = new Error("minPrice must be a non-negative number.");
    error.status = 400;
    throw error;
  }
  if (maxPrice !== null && (!Number.isFinite(maxPrice) || maxPrice < 0)) {
    const error = new Error("maxPrice must be a non-negative number.");
    error.status = 400;
    throw error;
  }
  if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
    const error = new Error("minPrice cannot be greater than maxPrice.");
    error.status = 400;
    throw error;
  }

  let rows = demoPackages.filter((pkg) => {
    if (pkg.isDeleted || pkg.isVisible === false || pkg.isAvailable === false) return false;
    if (search && !pkg.name.toLowerCase().includes(search)) return false;
    if (category && category !== "all") {
      const cat = categoryById[pkg.categoryId];
      if (![pkg.categoryId, cat?.slug, cat?.name.toLowerCase()].includes(category)) return false;
    }
    if (minPrice !== null && pkg.pricePerPerson < minPrice) return false;
    if (maxPrice !== null && pkg.pricePerPerson > maxPrice) return false;
    return true;
  });

  if (sort === "price_asc") rows.sort((a, b) => a.pricePerPerson - b.pricePerPerson);
  else if (sort === "price_desc") rows.sort((a, b) => b.pricePerPerson - a.pricePerPerson);
  else rows.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const total = rows.length;
  const totalPages = total === 0 ? 0 : Math.ceil(total / limit);
  const items = rows.slice((page - 1) * limit, page * limit);
  return {
    data: items,
    pagination: { total, page, limit, totalPages },
  };
}
