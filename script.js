// ============================================
// GMMTHÉ MERCHANDISE STORE
// Inventory is deducted only after purchase confirmation.
// ============================================

const shipNames = ["PondPhuwin", "WilliamEst", "PerthSanta", "GeminiFourth"];

// Each ship has 12 editable product slots: 2 plushies, 3 photocards,
// 4 keychains, and 3 apparel items. PondPhuwin and WilliamEst use the
// product names supplied by the store owner. The other ships have
// clearly labeled starter names that can be edited later.
const shipMerchandise = {
  PondPhuwin: {
    Plushies: ["PondPhuwin Permpoon Station-Master", "GMMTV Plush PondPhuwin"],
    Photocards: ["Photocard PondPhuwin", "PondPhuwin Photobook", "Peach and Me Collectable Card"],
    Keychains: ["GMMTV Keychain PondPhuwin", "Backpack Keychain Acrylic Permpoon", "Photocard Holder PondPhuwin", "GMM CP Haitao Celebrity"],
    Apparel: ["BL Eyes Shirt – PondPhuwin", "LOL Festival Heart Race PondPhuwin", "Starlympics Lightning Cheetah Jersey"]
  },
  WilliamEst: {
    Plushies: ["Wesley Plush Doll", "Thailand GMMTHE CP Plush"],
    Photocards: ["Thai Star WilliamEst", "Thai Instax Set", "Unofficial Thai Star"],
    Keychains: ["New He Tai CP Peripheral", "GMMTHE Keychain Wesley", "Photoholder WilliamEst", "Acrylic Keychain WilliamEst"],
    Apparel: ["LOL Festival Heart Race WilliamEst", "Starlympics Lightning Cheetah Jersey", "Wesley T-shirt"]
  },
  PerthSanta: {
    Plushies: ["PerthSanta Couple Plush 1", "PerthSanta Couple Plush 2"],
    Photocards: ["PerthSanta Photocard Set", "PerthSanta Photo Collection", "PerthSanta Collectable Card"],
    Keychains: ["PerthSanta Acrylic Keychain", "PerthSanta Couple Keychain", "PerthSanta Photocard Holder", "PerthSanta Character Keychain"],
    Apparel: ["PerthSanta Fan Shirt", "PerthSanta Event T-shirt", "PerthSanta Jersey"]
  },
  GeminiFourth: {
    Plushies: ["GeminiFourth Couple Plush 1", "GeminiFourth Couple Plush 2"],
    Photocards: ["GeminiFourth Photocard Set", "GeminiFourth Photo Collection", "GeminiFourth Collectable Card"],
    Keychains: ["GeminiFourth Acrylic Keychain", "GeminiFourth Couple Keychain", "GeminiFourth Photocard Holder", "GeminiFourth Character Keychain"],
    Apparel: ["GeminiFourth Fan Shirt", "GeminiFourth Event T-shirt", "GeminiFourth Jersey"]
  }
};

const categorySettings = {
  Plushies: { prices: [299, 399], filePrefix: "plushie", description: "A cute collectible plush for your shelf." },
  Photocards: { prices: [99, 149, 179], filePrefix: "photocard", description: "A keepsake for your fan collection." },
  Keychains: { prices: [79, 89, 99, 119], filePrefix: "keychain", description: "A little keepsake to bring along every day." },
  Apparel: { prices: [450, 799, 399], filePrefix: "apparel", description: "Comfortable fan-inspired apparel." }
};

let nextProductId = 1;
function distributeApparelStock(total) {
  const sizes = ["S", "M", "L", "XL", "XXL"];
  const result = Object.fromEntries(sizes.map(size => [size, 0]));
  sizes.forEach(size => { if (total > 0) { result[size] += 1; total -= 1; } });
  let index = 1;
  while (total > 0) { result[sizes[index % sizes.length]] += 1; total -= 1; index += 1; }
  return result;
}
const defaultProducts = shipNames.flatMap(ship =>
  Object.entries(shipMerchandise[ship]).flatMap(([category, names]) =>
    names.map((itemName, index) => {
      const settings = categorySettings[category];
      const id = nextProductId++;
      return {
        id,
        name: itemName,
        category,
        ship,
        price: settings.prices[index],
        stock: 8 + ((id * 3) % 10),
        ...(category === "Apparel" ? { sizeStocks: distributeApparelStock(8 + ((id * 3) % 10)) } : {}),
        // Every product has its own image filename. Add your photo using
        // this exact name inside images/ (JPG format).
        image: `images/${ship.toLowerCase()}_${settings.filePrefix}${index + 1}.jpg`,
        description: settings.description
      };
    })
  )
);

// Additional fan merchandise from the latest product-photo ZIP.
// Prices are suggested demo-store prices in Philippine pesos and can be edited later.
const addedMerchandise = [
  {
    "id": 49,
    "name": "GeminiFourth Crown Hamster Acrylic Pin",
    "category": "Accessories",
    "ship": "GeminiFourth",
    "price": 89,
    "stock": 10,
    "image": "images/new_merch_01.jpg",
    "description": "GeminiFourth Crown Hamster Acrylic Pin from the GeminiFourth fan collection."
  },
  {
    "id": 50,
    "name": "PermPoon Phone Grip",
    "category": "Accessories",
    "ship": "PondPhuwin",
    "price": 129,
    "stock": 10,
    "image": "images/new_merch_02.jpg",
    "description": "PermPoon Phone Grip from the PondPhuwin fan collection."
  },
  {
    "id": 51,
    "name": "Wesley Baseball Jersey",
    "category": "Apparel",
    "ship": "WilliamEst",
    "price": 599,
    "stock": 10,
    "image": "images/new_merch_03.jpg",
    "description": "Wesley Baseball Jersey from the WilliamEst fan collection."
  },
  {
    "id": 52,
    "name": "PermPoon Charm Keychain Set",
    "category": "Keychains",
    "ship": "PondPhuwin",
    "price": 149,
    "stock": 10,
    "image": "images/new_merch_04.jpg",
    "description": "PermPoon Charm Keychain Set from the PondPhuwin fan collection."
  },
  {
    "id": 53,
    "name": "Wesley Beaded Bracelet",
    "category": "Accessories",
    "ship": "WilliamEst",
    "price": 99,
    "stock": 10,
    "image": "images/new_merch_05.jpg",
    "description": "Wesley Beaded Bracelet from the WilliamEst fan collection."
  },
  {
    "id": 54,
    "name": "Domjia Acrylic Pin",
    "category": "Accessories",
    "ship": "PerthSanta",
    "price": 89,
    "stock": 10,
    "image": "images/new_merch_06.jpg",
    "description": "Domjia Acrylic Pin from the PerthSanta fan collection."
  },
  {
    "id": 55,
    "name": "Wesley Shark Plush Doll",
    "category": "Plushies",
    "ship": "WilliamEst",
    "price": 499,
    "stock": 10,
    "image": "images/new_merch_07.jpg",
    "description": "Wesley Shark Plush Doll from the WilliamEst fan collection."
  },
  {
    "id": 56,
    "name": "GeminiFourth Character Hair Clips",
    "category": "Accessories",
    "ship": "GeminiFourth",
    "price": 119,
    "stock": 10,
    "image": "images/new_merch_08.jpg",
    "description": "GeminiFourth Character Hair Clips from the GeminiFourth fan collection."
  },
  {
    "id": 57,
    "name": "GeminiFourth Heart Lightstick",
    "category": "Accessories",
    "ship": "GeminiFourth",
    "price": 499,
    "stock": 10,
    "image": "images/new_merch_09.jpg",
    "description": "GeminiFourth Heart Lightstick from the GeminiFourth fan collection."
  },
  {
    "id": 58,
    "name": "Wesley Heart Lightstick",
    "category": "Accessories",
    "ship": "WilliamEst",
    "price": 499,
    "stock": 10,
    "image": "images/new_merch_10.jpg",
    "description": "Wesley Heart Lightstick from the WilliamEst fan collection."
  },
  {
    "id": 59,
    "name": "PondPhuwin Fanmade Photocard Set",
    "category": "Photocards",
    "ship": "PondPhuwin",
    "price": 179,
    "stock": 10,
    "image": "images/new_merch_11.jpg",
    "description": "PondPhuwin Fanmade Photocard Set from the PondPhuwin fan collection."
  },
  {
    "id": 60,
    "name": "PermPoon Acrylic Keychain",
    "category": "Keychains",
    "ship": "PondPhuwin",
    "price": 99,
    "stock": 10,
    "image": "images/new_merch_12.jpg",
    "description": "PermPoon Acrylic Keychain from the PondPhuwin fan collection."
  },
  {
    "id": 61,
    "name": "PermPoon Character Pillow",
    "category": "Plushies",
    "ship": "PondPhuwin",
    "price": 149,
    "stock": 10,
    "image": "images/new_merch_13.jpg",
    "description": "PermPoon character pillow from the PondPhuwin fan collection."
  },
  {
    "id": 62,
    "name": "PermPoon Canvas Tote Bag",
    "category": "Bags",
    "ship": "PondPhuwin",
    "price": 349,
    "stock": 10,
    "image": "images/new_merch_14.jpg",
    "description": "PermPoon Canvas Tote Bag from the PondPhuwin fan collection."
  },
  {
    "id": 63,
    "name": "Domjia Multi-Charm Keychain",
    "category": "Keychains",
    "ship": "PerthSanta",
    "price": 159,
    "stock": 10,
    "image": "images/new_merch_15.jpg",
    "description": "Domjia Multi-Charm Keychain from the PerthSanta fan collection."
  },
  {
    "id": 64,
    "name": "GeminiFourth Character Shoulder Bag",
    "category": "Bags",
    "ship": "GeminiFourth",
    "price": 399,
    "stock": 10,
    "image": "images/new_merch_16.jpg",
    "description": "GeminiFourth Character Shoulder Bag from the GeminiFourth fan collection."
  },
  {
    "id": 65,
    "name": "Domjia Fanmade Chipbag Set",
    "category": "Keychains",
    "ship": "PerthSanta",
    "price": 149,
    "stock": 10,
    "image": "images/new_merch_17.jpg",
    "description": "Domjia Fanmade Chipbag Set from the PerthSanta fan collection."
  },
  {
    "id": 66,
    "name": "Domjia Face Acrylic Pin",
    "category": "Accessories",
    "ship": "PerthSanta",
    "price": 89,
    "stock": 10,
    "image": "images/new_merch_18.jpg",
    "description": "Domjia Face Acrylic Pin from the PerthSanta fan collection."
  },
  {
    "id": 67,
    "name": "Wesley Character Acrylic Pin",
    "category": "Accessories",
    "ship": "WilliamEst",
    "price": 89,
    "stock": 10,
    "image": "images/new_merch_19.jpg",
    "description": "Wesley Character Acrylic Pin from the WilliamEst fan collection."
  },
  {
    "id": 68,
    "name": "GeminiFourth Hamster Acrylic Pin",
    "category": "Accessories",
    "ship": "GeminiFourth",
    "price": 89,
    "stock": 10,
    "image": "images/new_merch_20.jpg",
    "description": "GeminiFourth Hamster Acrylic Pin from the GeminiFourth fan collection."
  },
  {
    "id": 69,
    "name": "Wesley Canvas Tote Bag",
    "category": "Bags",
    "ship": "WilliamEst",
    "price": 349,
    "stock": 10,
    "image": "images/new_merch_21.jpg",
    "description": "Wesley Canvas Tote Bag from the WilliamEst fan collection."
  },
  {
    "id": 70,
    "name": "PermPoon Mini Plush Doll",
    "category": "Plushies",
    "ship": "PondPhuwin",
    "price": 299,
    "stock": 10,
    "image": "images/new_merch_22.jpg",
    "description": "PermPoon Mini Plush Doll from the PondPhuwin fan collection."
  },
  {
    "id": 71,
    "name": "GeminiFourth Printed Tote Bag",
    "category": "Bags",
    "ship": "GeminiFourth",
    "price": 349,
    "stock": 10,
    "image": "images/new_merch_23.jpg",
    "description": "GeminiFourth Printed Tote Bag from the GeminiFourth fan collection."
  },
  {
    "id": 72,
    "name": "PermPoon Heart Lightstick",
    "category": "Accessories",
    "ship": "PondPhuwin",
    "price": 499,
    "stock": 10,
    "image": "images/new_merch_24.jpg",
    "description": "PermPoon Heart Lightstick from the PondPhuwin fan collection."
  },
  {
    "id": 73,
    "name": "PermPoon Character Jersey",
    "category": "Apparel",
    "ship": "PondPhuwin",
    "price": 599,
    "stock": 10,
    "image": "images/new_merch_25.jpg",
    "description": "PermPoon Character Jersey from the PondPhuwin fan collection."
  },
  {
    "id": 74,
    "name": "Domjia Canvas Tote Bag",
    "category": "Bags",
    "ship": "PerthSanta",
    "price": 349,
    "stock": 10,
    "image": "images/new_merch_26.jpg",
    "description": "Domjia Canvas Tote Bag from the PerthSanta fan collection."
  },
  {
    "id": 75,
    "name": "Domjia Pink Shoulder Bag",
    "category": "Bags",
    "ship": "PerthSanta",
    "price": 399,
    "stock": 10,
    "image": "images/new_merch_27.jpg",
    "description": "Domjia Pink Shoulder Bag from the PerthSanta fan collection."
  },
  {
    "id": 76,
    "name": "Wesley Phone Grip",
    "category": "Accessories",
    "ship": "WilliamEst",
    "price": 129,
    "stock": 10,
    "image": "images/new_merch_28.jpg",
    "description": "Wesley Phone Grip from the WilliamEst fan collection."
  },
  {
    "id": 77,
    "name": "Wesley Fanmade Photocard and Chipbag Set",
    "category": "Keychains",
    "ship": "WilliamEst",
    "price": 179,
    "stock": 10,
    "image": "images/new_merch_29.jpg",
    "description": "Wesley Fanmade Photocard and Chipbag Set from the WilliamEst fan collection."
  },
  {
    "id": 78,
    "name": "PermPoon Character Hair Clips",
    "category": "Accessories",
    "ship": "PondPhuwin",
    "price": 119,
    "stock": 10,
    "image": "images/new_merch_30.jpg",
    "description": "PermPoon Character Hair Clips from the PondPhuwin fan collection."
  },
  {
    "id": 79,
    "name": "Wesley Printed Tote Bag",
    "category": "Bags",
    "ship": "WilliamEst",
    "price": 349,
    "stock": 10,
    "image": "images/new_merch_31.jpg",
    "description": "Wesley Printed Tote Bag from the WilliamEst fan collection."
  },
  {
    "id": 80,
    "name": "PermPoon Chipbag Keychain",
    "category": "Keychains",
    "ship": "PondPhuwin",
    "price": 149,
    "stock": 10,
    "image": "images/new_merch_32.jpg",
    "description": "PermPoon character chipbag-style keychain from the PondPhuwin fan collection."
  },
  {
    "id": 81,
    "name": "Wesley Blue Canvas Tote Bag",
    "category": "Bags",
    "ship": "WilliamEst",
    "price": 349,
    "stock": 10,
    "image": "images/new_merch_33.jpg",
    "description": "Wesley Blue Canvas Tote Bag from the WilliamEst fan collection."
  },
  {
    "id": 82,
    "name": "GeminiFourth Character Pillow",
    "category": "Plushies",
    "ship": "GeminiFourth",
    "price": 399,
    "stock": 10,
    "image": "images/new_merch_34.jpg",
    "description": "GeminiFourth Character Pillow from the GeminiFourth fan collection."
  },
  {
    "id": 83,
    "name": "PermPoon Character Acrylic Pin",
    "category": "Accessories",
    "ship": "PondPhuwin",
    "price": 89,
    "stock": 10,
    "image": "images/new_merch_35.jpg",
    "description": "PermPoon Character Acrylic Pin from the PondPhuwin fan collection."
  },
  {
    "id": 84,
    "name": "GeminiFourth Photocard Collection",
    "category": "Photocards",
    "ship": "GeminiFourth",
    "price": 179,
    "stock": 10,
    "image": "images/new_merch_36.jpg",
    "description": "GeminiFourth Photocard Collection from the GeminiFourth fan collection."
  },
  {
    "id": 85,
    "name": "Domjia Character Pillow",
    "category": "Plushies",
    "ship": "PerthSanta",
    "price": 399,
    "stock": 10,
    "image": "images/new_merch_37.jpg",
    "description": "Domjia Character Pillow from the PerthSanta fan collection."
  },
  {
    "id": 86,
    "name": "Wesley Photocard Collection",
    "category": "Photocards",
    "ship": "WilliamEst",
    "price": 179,
    "stock": 10,
    "image": "images/new_merch_39.jpg",
    "description": "Wesley Photocard Collection from the WilliamEst fan collection."
  },
  {
    "id": 87,
    "name": "GeminiFourth Instax-Style Photocard Set",
    "category": "Keychains",
    "ship": "GeminiFourth",
    "price": 179,
    "stock": 10,
    "image": "images/new_merch_40.jpg",
    "description": "GeminiFourth Instax-Style Photocard Set from the GeminiFourth fan collection."
  },
  {
    "id": 88,
    "name": "Wesley Character Hair Clips",
    "category": "Accessories",
    "ship": "WilliamEst",
    "price": 119,
    "stock": 10,
    "image": "images/new_merch_41.jpg",
    "description": "Wesley Character Hair Clips from the WilliamEst fan collection."
  },
  {
    "id": 89,
    "name": "PermPoon Beaded Charm Bracelet",
    "category": "Accessories",
    "ship": "PondPhuwin",
    "price": 99,
    "stock": 10,
    "image": "images/new_merch_42.jpg",
    "description": "PermPoon Beaded Charm Bracelet from the PondPhuwin fan collection."
  },
  {
    "id": 90,
    "name": "GeminiFourth Hamster Jersey",
    "category": "Apparel",
    "ship": "GeminiFourth",
    "price": 599,
    "stock": 10,
    "image": "images/new_merch_43.jpg",
    "description": "GeminiFourth Hamster Jersey from the GeminiFourth fan collection."
  },
  {
    "id": 91,
    "name": "Wesley Character Acrylic Phone Stand",
    "category": "Accessories",
    "ship": "WilliamEst",
    "price": 159,
    "stock": 10,
    "image": "images/new_merch_44.jpg",
    "description": "Wesley Character Acrylic Phone Stand from the WilliamEst fan collection."
  },
  {
    "id": 92,
    "name": "Wesley Multi-Shape Charm Keychain",
    "category": "Keychains",
    "ship": "WilliamEst",
    "price": 159,
    "stock": 10,
    "image": "images/new_merch_45.jpg",
    "description": "Wesley Multi-Shape Charm Keychain from the WilliamEst fan collection."
  },
  {
    "id": 93,
    "name": "Domjia Character Hair Clips",
    "category": "Accessories",
    "ship": "PerthSanta",
    "price": 119,
    "stock": 10,
    "image": "images/new_merch_46.jpg",
    "description": "Domjia Character Hair Clips from the PerthSanta fan collection."
  },
  {
    "id": 94,
    "name": "Wesley Blue Shark Pillow",
    "category": "Plushies",
    "ship": "WilliamEst",
    "price": 399,
    "stock": 10,
    "image": "images/new_merch_47.jpg",
    "description": "Wesley Blue Shark Pillow from the WilliamEst fan collection."
  },
  {
    "id": 95,
    "name": "Domjia PerthSanta Jersey",
    "category": "Apparel",
    "ship": "PerthSanta",
    "price": 599,
    "stock": 10,
    "image": "images/new_merch_48.jpg",
    "description": "Domjia PerthSanta Jersey from the PerthSanta fan collection."
  },
  {
    "id": 96,
    "name": "PerthSanta Fanmade Photocard and Instax Set",
    "category": "Photocards",
    "ship": "PerthSanta",
    "price": 199,
    "stock": 10,
    "image": "images/new_merch_49.jpg",
    "description": "PerthSanta Fanmade Photocard and Instax Set from the PerthSanta fan collection."
  },
  {
    "id": 97,
    "name": "Domjia Heart Lightstick",
    "category": "Accessories",
    "ship": "PerthSanta",
    "price": 499,
    "stock": 10,
    "image": "images/new_merch_50.jpg",
    "description": "Domjia Heart Lightstick from the PerthSanta fan collection."
  }
];
defaultProducts.push(...addedMerchandise);

// Refreshes older saved catalogue entries with the current named collections.
const PRODUCT_KEY = "gmmthe_products_v5";
const CART_KEY = "gmmthe_cart_v1";
const ORDER_KEY = "gmmthe_orders_v1";
const WISHLIST_KEY = "gmmthe_wishlist_v1";
let wishlist = loadJSON(WISHLIST_KEY, []);
let wishlistOnly = false;

function loadJSON(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    return fallback;
  }
}

// Restore the full built-in catalogue even if an older browser session saved an
// incomplete/empty product list. Keep saved edits for matching product IDs.
const savedProducts = loadJSON(PRODUCT_KEY, null);
const productsById = new Map(
  (Array.isArray(savedProducts) ? savedProducts : []).map(product => [Number(product.id), product])
);
let products = defaultProducts.map(defaultProduct => {
  const savedProduct = productsById.get(Number(defaultProduct.id));
  return savedProduct
    ? { ...defaultProduct, ...savedProduct, ship: savedProduct.ship || defaultProduct.ship,
        category: savedProduct.category === "Collectibles" ? "Accessories" : (savedProduct.category || defaultProduct.category),
        image: savedProduct.image || defaultProduct.image,
        ...(defaultProduct.category === "Apparel" ? { sizeStocks: savedProduct.sizeStocks || { ...defaultProduct.sizeStocks } } : {}) }
    : { ...defaultProduct };
});
// Keep these corrected PondPhuwin product names and categories even when an older
// browser catalogue has saved the previous labels/categories.
const correctedPondPhuwinProducts = {
  80: { name: "PermPoon Chipbag Keychain", category: "Keychains", ship: "PondPhuwin", description: "PermPoon character chipbag-style keychain from the PondPhuwin fan collection." },
  61: { name: "PermPoon Character Pillow", category: "Plushies", ship: "PondPhuwin", description: "PermPoon character pillow from the PondPhuwin fan collection." },
  65: { category: "Keychains" },
  77: { category: "Keychains" }
};
products = products.map(product => correctedPondPhuwinProducts[Number(product.id)]
  ? { ...product, ...correctedPondPhuwinProducts[Number(product.id)] }
  : product);

const defaultProductIds = new Set(defaultProducts.map(product => Number(product.id)));
if (Array.isArray(savedProducts)) {
  savedProducts.forEach(savedProduct => {
    if (savedProduct && !defaultProductIds.has(Number(savedProduct.id))) {
      products.push({ ...savedProduct, category: savedProduct.category === "Collectibles" ? "Accessories" : savedProduct.category });
    }
  });
}

// Bags are grouped under Accessories throughout the store. This also migrates
// older browser-saved catalogue entries so the removed Bags filter cannot return.
products = products.map(product => ({
  ...product,
  category: (product.category === "Bags" || product.category === "Collectibles") ? "Accessories" : product.category
}));

// The tote with the turquoise PermPoon character belongs to PondPhuwin.
// Keep the Wesley printed tote (ID 79) under WilliamEst.
const permPoonCanvasTote = products.find(product => Number(product.id) === 69);
if (permPoonCanvasTote) {
  permPoonCanvasTote.name = "PermPoon Canvas Tote Bag";
  permPoonCanvasTote.ship = "PondPhuwin";
  permPoonCanvasTote.category = "Accessories";
  permPoonCanvasTote.description = "PermPoon Canvas Tote Bag from the PondPhuwin fan collection.";
}

// Correct the bracelet listing to WilliamEst even when an older browser session
// has a previously saved product record under PondPhuwin.
const wesleyBracelet = products.find(product => Number(product.id) === 53);
if (wesleyBracelet) {
  wesleyBracelet.name = "Wesley Beaded Bracelet";
  wesleyBracelet.ship = "WilliamEst";
  wesleyBracelet.category = "Accessories";
  wesleyBracelet.description = "Wesley Beaded Bracelet from the WilliamEst fan collection.";
}
// Shuffle product display order once per page load; filters keep that same shuffled order.
const shuffleProducts = list => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
let shuffledProductIds = shuffleProducts(products).map(product => product.id);
let cart = loadJSON(CART_KEY, []).map(item => { const product = products.find(p => Number(p.id) === Number(item.id)); return { ...item, ...(product?.category === "Apparel" && !item.size ? { size: "M" } : {}), selected: item.selected !== false }; });
let activeCategory = "All";
let activeShip = document.body.dataset.shipPage || "All";
let searchTerm = "";


const productList = document.getElementById("productList");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const checkoutBackdrop = document.getElementById("checkoutBackdrop");
const toast = document.getElementById("toast");

function saveData() {
  localStorage.setItem(PRODUCT_KEY, JSON.stringify(products));
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
}

function money(value) {
  return "₱" + Number(value).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

function getProduct(id) {
  return products.find(product => product.id === Number(id));
}


function gmmtheProductRatingMarkup(productId) {
  const entries = gmmtheLoadReviews().filter(review => Number(review.productId) === Number(productId));
  if (!entries.length) return '<div class="product-rating-empty">♡ Be the first to review</div>';
  const average = entries.reduce((sum, review) => sum + Number(review.rating || 0), 0) / entries.length;
  return `<div class="product-rating"><span>★ ${average.toFixed(1)}</span><small>(${entries.length} ${entries.length === 1 ? "review" : "reviews"})</small></div>`;
}

function renderProducts() {
  if (!productList) return;

  let shown = products.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesShip = activeShip === "All" || product.ship === activeShip;
    const text = (product.name + " " + product.category + " " + product.description + " " + (product.ship || "")).toLowerCase();
    const matchesWishlist = !wishlistOnly || wishlist.includes(product.id);
    return matchesCategory && matchesShip && matchesWishlist && text.includes(searchTerm.toLowerCase());
  });

  const sort = document.getElementById("sortSelect").value;
  if (sort === "low") shown.sort((a, b) => a.price - b.price);
  else if (sort === "high") shown.sort((a, b) => b.price - a.price);
  else if (sort === "name") shown.sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === "featured") shown.sort((a, b) => (wishlist.includes(b.id) ? 1 : 0) - (wishlist.includes(a.id) ? 1 : 0) || a.id - b.id);
  else shown.sort((a, b) => shuffledProductIds.indexOf(a.id) - shuffledProductIds.indexOf(b.id));

  document.getElementById("resultMessage").textContent =
    shown.length ? `${shown.length} item(s) to explore${wishlistOnly ? " · Your wishlist" : ""}` : (wishlistOnly ? "Your wishlist is empty. Tap a heart on any product to save it." : "No products found. Try another search.");
  const wishlistToggle = document.getElementById("wishlistToggle");
  if (wishlistToggle) { wishlistToggle.classList.toggle("active", wishlistOnly); wishlistToggle.textContent = wishlistOnly ? "♥ Viewing Wishlist" : `♡ Wishlist (${wishlist.length})`; }
  const title = document.getElementById("productsTitle");
  if (title) title.textContent = activeShip === "All" ? "More Merch to Explore" : `${activeShip} Collection`;
  const note = document.getElementById("shipSelectionNote");
  if (note) note.textContent = activeShip === "All" ? "Select a ship to see its merchandise collection." : `Browse the ${activeShip} collection. Choose “Show all merch” to explore every collection.`;

  productList.innerHTML = shown.map((product, index) => {
    const available = product.stock > 0;
    const isSaved = wishlist.includes(product.id);
    const isFeatured = index < 4 && !wishlistOnly;
    const sizeOptions = product.category === "Apparel" ? `<label class="size-picker-label">Choose size<select class="size-select" data-size-for="${product.id}">${["S","M","L","XL","XXL"].map(size => `<option value="${size}" ${Number(product.sizeStocks?.[size] || 0) < 1 ? "disabled" : ""}>${size} · ${Number(product.sizeStocks?.[size] || 0) < 1 ? "Sold out" : product.sizeStocks[size] + " available"}</option>`).join("")}</select></label>` : "";
    return `
      <article class="product-card" id="product-${product.id}" data-product-id="${product.id}">
        <div class="product-image">
          ${isFeatured ? '<span class="featured-badge">✦ Featured pick</span>' : ""}
          <button class="wishlist-button ${isSaved ? "saved" : ""}" type="button" data-wishlist="${product.id}" aria-label="${isSaved ? "Remove from" : "Add to"} wishlist">${isSaved ? "♥" : "♡"}</button>
          <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false">
          <span class="image-placeholder" hidden>♡</span>
        </div>
        <div class="product-info">
          <span class="product-category">${product.ship || "Mixed Merch"} · ${product.category}</span>
          <h3>${product.name}</h3>
          ${gmmtheProductRatingMarkup(product.id)}
          <div class="product-price">${money(product.price)}</div>
          ${sizeOptions}
          <div class="stock-line">
            <span>${available ? `${product.stock} in stock` : "Currently sold out"}</span>
            <span class="stock-status ${available ? "" : "sold-out"}">${available ? "Available" : "Unavailable"}</span>
          </div>
          <div class="product-actions"><button class="add-button" type="button" data-add="${product.id}" ${available ? "" : "disabled"}>${available ? "＋ Add to cart" : "Out of stock"}</button><button class="quick-view-button" type="button" data-quick-view="${product.id}">Quick view</button></div>
        </div>
      </article>`;
  }).join("");
}

// Quick view and recently viewed products
const RECENT_KEY = "gmmthe_recently_viewed_v1";
let recentlyViewed = loadJSON(RECENT_KEY, []);

function gmmtheAppendReviewsToQuickView(productId) {
  const content = document.querySelector("#quickViewModal .quick-view-content");
  if (!content) return;
  content.querySelector(".customer-review-list")?.remove();
  const reviews = gmmtheLoadReviews().filter(review => Number(review.productId) === Number(productId));
  const section = document.createElement("section");
  section.className = "customer-review-list";
  section.innerHTML = `<h3>Customer Reviews (${reviews.length})</h3>` + (reviews.length
    ? reviews.map(review => `<article class="customer-review-entry"><div class="customer-review-stars">${"★".repeat(Math.max(1,Math.min(5,Number(review.rating)||1)))}</div><p>${escapeReceiptText(review.comment || "")}</p>${review.photo ? `<img src="${review.photo}" alt="Customer review photo">` : ""}<small>Verified purchase · ${escapeReceiptText(review.date || "")}</small></article>`).join("")
    : '<p class="no-customer-reviews">No reviews yet. Purchased this item? Share your experience from Order History.</p>');
  content.appendChild(section);
}

function openProductQuickView(id) {
  const product = getProduct(id);
  if (!product) return;
  recentlyViewed = [product.id, ...recentlyViewed.filter(value => Number(value) !== product.id)].slice(0, 6);
  localStorage.setItem(RECENT_KEY, JSON.stringify(recentlyViewed));
  const gallery = Array.isArray(product.gallery) && product.gallery.length ? product.gallery : [product.image];
  let modal = document.getElementById("quickViewModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "quickViewModal"; modal.className = "quick-view-modal";
    modal.innerHTML = '<div class="quick-view-panel product-detail-panel" role="dialog" aria-modal="true" aria-label="Product details"><button type="button" class="quick-view-close" aria-label="Close">×</button><div class="quick-view-content"></div></div>';
    document.body.appendChild(modal);
    modal.addEventListener("click", event => { if (event.target === modal || event.target.closest(".quick-view-close")) modal.classList.remove("open"); });
  }
  const sizeOptions = product.category === "Apparel" ? `<label class="size-picker-label">SIZE<select class="size-select" id="quickViewSize">${["S","M","L","XL","XXL"].map(size => `<option value="${size}" ${Number(product.sizeStocks?.[size] || 0) < 1 ? "disabled" : ""}>${size} · ${Number(product.sizeStocks?.[size] || 0) < 1 ? "Sold out" : product.sizeStocks[size] + " available"}</option>`).join("")}</select></label>` : "";
  const colors = product.category === "Apparel" ? ["Black","Cream","Blue","Pink"] : [];
  const colorOptions = colors.length ? `<div class="variant-label">COLOR</div><div class="color-options">${colors.map((color,index)=>`<button type="button" class="color-swatch ${index===0?"selected":""}" data-color="${color}" aria-label="${color}" title="${color}"><i class="swatch-${color.toLowerCase()}"></i><small>${color}</small></button>`).join("")}</div>` : "";
  modal.querySelector(".quick-view-content").innerHTML = `
    <div class="detail-gallery"><img class="quick-view-image" id="quickViewMainImage" src="${gallery[0]}" alt="${product.name}">
      <div class="detail-thumbnails">${gallery.map((src,index)=>`<button type="button" class="detail-thumb ${index===0?"active":""}" data-gallery-src="${src}"><img src="${src}" alt="Product view ${index+1}"></button>`).join("")}</div>
      ${gallery.length===1?'<small class="gallery-note">More product views can be added to this item’s gallery.</small>':""}
    </div>
    <div class="quick-view-copy"><span class="product-category">${product.ship} · ${product.category}</span><h2>${product.name}</h2><strong class="product-price">${money(product.price)}</strong>
      <p class="quick-view-stock">${product.stock > 0 ? product.stock + " in stock" : "Currently sold out"}</p>
      ${sizeOptions}${colorOptions}
      <button type="button" class="add-button" id="quickViewAdd" ${product.stock < 1 ? "disabled" : ""}>＋ Add to cart</button>
      <details class="detail-accordion" open><summary>Product description</summary><p>${product.description || "A special GMMTHÉ collection find, selected with love for fans."}</p></details>
      <details class="detail-accordion"><summary>Product details</summary><p>Collection: ${product.ship}<br>Category: ${product.category}<br>Availability: ${product.stock > 0 ? "In stock" : "Sold out"}</p></details>
      <details class="detail-accordion"><summary>Delivery & returns</summary><p>Delivery arrangements and applicable return options will be confirmed with your order before dispatch. Please keep your order number for support.</p></details>
    </div>`;
  modal.querySelectorAll("[data-gallery-src]").forEach(button => button.addEventListener("click",()=>{
    modal.querySelector("#quickViewMainImage").src=button.dataset.gallerySrc;
    modal.querySelectorAll(".detail-thumb").forEach(el=>el.classList.toggle("active",el===button));
  }));
  modal.querySelectorAll("[data-color]").forEach(button=>button.addEventListener("click",()=>{
    modal.querySelectorAll("[data-color]").forEach(el=>el.classList.toggle("selected",el===button));
  }));
  modal.querySelector("#quickViewAdd").addEventListener("click", () => {
    const size = modal.querySelector("#quickViewSize")?.value || null;
    const color = modal.querySelector("[data-color].selected")?.dataset.color || "";
    addToCart(product.id, size, color);
    renderRecentlyViewed();
  });
  modal.classList.add("open");
  gmmtheAppendReviewsToQuickView(id);
}

function renderRecentlyViewed() {
  let section = document.getElementById("recentlyViewed");
  if (!section) {
    section = document.createElement("section");
    section.id = "recentlyViewed";
    section.className = "recently-viewed-section";
    const list = document.getElementById("productList");
    if (list?.parentElement) list.parentElement.appendChild(section);
  }
  const items = recentlyViewed.map(getProduct).filter(Boolean);
  section.innerHTML = items.length ? `<h2>Recently Viewed</h2><div class="recently-viewed-list">${items.map(item => `<button type="button" class="recent-view-card" data-recent-view="${item.id}"><img src="${item.image}" alt=""><span>${item.name}</span><b>${money(item.price)}</b></button>`).join("")}</div>` : "";
  section.querySelectorAll("[data-recent-view]").forEach(button => button.addEventListener("click", () => openProductQuickView(button.dataset.recentView)));
}

function cartQuantity() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function selectedCartItems() {
  return cart.filter(item => item.selected !== false);
}

let appliedCoupon = null;
const COUPONS = {
  GMMTHE10: { type: "percent", value: 10, label: "10% off your order" },
  WELCOME15: { type: "percent", value: 15, label: "15% off your order", minSpend: 500 },
};
function couponDiscount(subtotal) {
  let couponAmount = 0;
  if (appliedCoupon) {
    const coupon = COUPONS[appliedCoupon];
    if (coupon && coupon.type === "percent" && (!coupon.minSpend || subtotal >= coupon.minSpend)) {
      couponAmount = Math.round(subtotal * coupon.value) / 100;
    }
  }
  const rewardCredit = Math.min(gmmtheRewardCreditSafe(), Math.max(0, subtotal - couponAmount));
  return couponAmount + rewardCredit;
}
function gmmtheRewardCreditSafe() {
  try { return Number(localStorage.getItem("gmmthe_reward_credit_v1") || 0); } catch (error) { return 0; }
}
function updateCheckoutTotals() {
  const subtotal = cartSubtotal();
  const discount = couponDiscount(subtotal);
  const total = Math.max(0, subtotal - discount);
  const subtotalEl = document.getElementById("checkoutSubtotal");
  const discountEl = document.getElementById("checkoutDiscount");
  const totalEl = document.getElementById("checkoutTotal");
  if (subtotalEl) subtotalEl.textContent = money(subtotal);
  if (discountEl) discountEl.textContent = discount ? `−${money(discount)}` : money(0);
  if (totalEl) totalEl.textContent = money(total);
  const couponSummary = document.getElementById("appliedCouponSummary");
  if (couponSummary) couponSummary.textContent = appliedCoupon ? `${appliedCoupon} applied` : "No coupon applied";
}
function applyCoupon() {
  const input = document.getElementById("couponCode");
  const message = document.getElementById("couponMessage");
  const code = String(input?.value || "").trim().toUpperCase();
  if (!code) {
    appliedCoupon = null;
    if (message) { message.textContent = ""; message.className = "coupon-message"; }
    updateCheckoutTotals(); return;
  }
  if (!COUPONS[code]) {
    appliedCoupon = null;
    if (message) { message.textContent = "Please choose an available voucher."; message.className = "coupon-message error"; }
    updateCheckoutTotals(); return;
  }
  const coupon = COUPONS[code];
  if (coupon.minSpend && cartSubtotal() < coupon.minSpend) {
    appliedCoupon = null;
    if (message) { message.textContent = `${code} requires a minimum order of ${money(coupon.minSpend)}. Add more items to qualify.`; message.className = "coupon-message error"; }
    updateCheckoutTotals(); return;
  }
  appliedCoupon = code;
  if (message) { message.textContent = `${coupon.label} applied to your order!`; message.className = "coupon-message success"; }
  updateCheckoutTotals();
}
function cartSubtotal(items = selectedCartItems()) {
  return items.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const selectedItems = selectedCartItems();
  document.getElementById("cartCount").textContent = cartQuantity();
  const floatingCount = document.getElementById("floatingCartCount");
  if (floatingCount) floatingCount.textContent = cartQuantity();
  document.getElementById("cartTotal").textContent = money(cartSubtotal());
  updateCheckoutTotals();

  if (!cart.length) {
    cartItems.innerHTML = '<div class="empty-cart">Your cart is waiting for something cute. ♡<br>Explore the collection and add a favorite!</div>';
    document.getElementById("checkoutButton").disabled = true;
    return;
  }

  document.getElementById("checkoutButton").disabled = selectedItems.length === 0;
  cartItems.innerHTML = `
    <label class="select-all-row"><input type="checkbox" id="selectAllCart" ${selectedItems.length === cart.length ? "checked" : ""}> Select all items</label>
    ${cart.map(item => {
      const product = getProduct(item.id);
      if (!product) return "";
      return `
        <div class="cart-item ${item.selected === false ? "not-selected" : ""}">
          <label class="cart-select"><input type="checkbox" data-select="${cartItemKey(item)}" ${item.selected !== false ? "checked" : ""} aria-label="Select ${product.name} for checkout"></label>
          <div class="cart-thumb"><img src="${product.image}" alt="" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span hidden>♡</span></div>
          <div class="cart-item-details">
            <h3>${product.name}</h3>
            ${item.size ? `<p class="cart-size">Size: <strong>${item.size}</strong>${item.color && item.color !== "Standard" ? ` · Color: <strong>${item.color}</strong>` : ""}</p>` : ""}
            <p class="item-price">${money(product.price)} each</p>
            <div class="quantity-controls">
              <button type="button" data-decrease="${cartItemKey(item)}" aria-label="Decrease quantity">−</button>
              <span>${item.quantity}</span>
              <button type="button" data-increase="${cartItemKey(item)}" aria-label="Increase quantity">+</button>
              <button class="remove-item" type="button" data-remove="${cartItemKey(item)}">Remove</button>
            </div>
          </div>
          <strong>${money(product.price * item.quantity)}</strong>
        </div>`;
    }).join("")}`;

  const selectAll = document.getElementById("selectAllCart");
  selectAll.indeterminate = selectedItems.length > 0 && selectedItems.length < cart.length;
  selectAll.addEventListener("change", () => {
    cart.forEach(item => item.selected = selectAll.checked);
    saveData();
    renderCart();
  });
}
function openCart() {
  document.body.classList.add("cart-is-open");
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}
function closeCart() {
  document.body.classList.remove("cart-is-open");
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}
function openCheckout() {
  const itemsToBuy = selectedCartItems();
  if (!itemsToBuy.length) { showToast("Please select at least one item to checkout."); return; }
  // Check current inventory before showing checkout.
  for (const item of itemsToBuy) {
    const product = getProduct(item.id);
    const available = product ? (item.size ? Number(product.sizeStocks?.[item.size] || 0) : product.stock) : 0;
    if (!product || item.quantity > available) {
      showToast(`${product ? product.name : "An item"} no longer has enough stock${item.size ? " in size " + item.size : ""}. Please update your cart.`);
      renderProducts();
      renderCart();
      return;
    }
  }
  closeCart();
  const savedProfile = (typeof gmmtheProfile === "function") ? gmmtheProfile() : {};
  const checkoutFormEl = document.getElementById("checkoutForm");
  if (checkoutFormEl) {
    const n = checkoutFormEl.querySelector('[name="customerName"]');
    const p = checkoutFormEl.querySelector('[name="phone"]');
    const a = checkoutFormEl.querySelector('[name="address"]');
    if (n && !n.value) n.value = savedProfile.name || "";
    if (p && !p.value) p.value = savedProfile.phone || "";
    if (a && !a.value) a.value = savedProfile.address || "";
  }
  updateCheckoutTotals();
  checkoutBackdrop.classList.add("open");
}
function closeCheckout() {
  checkoutBackdrop.classList.remove("open");
}

function addToCart(id, size = null, color = "") {
  const product = getProduct(id);
  if (!product) return;
  if (product.category === "Apparel") {
    if (!size) { showToast("Please choose an apparel size first."); return; }
    color = color || "Standard";
    const sizeStock = Number(product.sizeStocks?.[size] || 0);
    if (sizeStock < 1) { showToast(`Size ${size} is sold out.`); return; }
    const item = cart.find(entry => entry.id === product.id && entry.size === size && (entry.color || "") === color);
    if (item) {
      if (item.quantity >= sizeStock) { showToast(`Only ${sizeStock} available in size ${size}.`); return; }
      item.quantity += 1;
    } else cart.push({ id: product.id, size, color, quantity: 1, selected: true });
  } else {
    if (product.stock < 1) { showToast("Sorry, this item is unavailable."); return; }
    const item = cart.find(entry => entry.id === product.id && !entry.size);
    if (item) {
      if (item.quantity >= product.stock) { showToast("You have reached the available stock limit."); return; }
      item.quantity += 1;
    } else cart.push({ id: product.id, quantity: 1, selected: true });
  }
  saveData(); renderCart();
  showToast(`${product.name}${size ? " · Size " + size : ""} added to your cart!`);
}

function cartItemKey(item) { return `${item.id}::${item.size || ""}::${item.color || ""}`; }

function changeQuantity(key, amount) {
  const item = cart.find(entry => cartItemKey(entry) === String(key));
  if (!item) return;
  const product = getProduct(item.id);
  if (!product) return;
  const available = item.size ? Number(product.sizeStocks?.[item.size] || 0) : product.stock;
  const next = item.quantity + amount;
  if (next <= 0) cart = cart.filter(entry => cartItemKey(entry) !== String(key));
  else if (next > available) { showToast("You cannot exceed the available stock for this size."); return; }
  else item.quantity = next;
  saveData(); renderCart();
}

function removeFromCart(key) {
  cart = cart.filter(item => cartItemKey(item) !== String(key));
  saveData(); renderCart();
}

let pendingSimulatedOrder = null;

function confirmPurchase(event) {
  event.preventDefault();
  const itemsToBuy = selectedCartItems();
  if (!itemsToBuy.length) {
    showToast("Please select at least one item to checkout.");
    closeCheckout();
    return;
  }
  for (const item of itemsToBuy) {
    const product = getProduct(item.id);
    const available = product ? (item.size ? Number(product.sizeStocks?.[item.size] || 0) : product.stock) : 0;
    if (!product || item.quantity > available) {
      showToast(`${product ? product.name : "An item"} has insufficient stock${item.size ? " in size " + item.size : ""}. Your order was not placed.`);
      closeCheckout(); renderProducts(); renderCart(); return;
    }
  }
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const formData = new FormData(form);
  const orderItems = itemsToBuy.map(item => {
    const product = getProduct(item.id);
    return {id:product.id,name:product.name,image:product.image,size:item.size||"",color:item.color||"",price:product.price,quantity:item.quantity,subtotal:product.price*item.quantity};
  });
  const subtotal = cartSubtotal(itemsToBuy);
  const discount = couponDiscount(subtotal);
  const total = Math.max(0, subtotal - discount);
  const payment = String(formData.get("payment"));
  pendingSimulatedOrder = {
    itemsToBuy: itemsToBuy.map(item=>({...item})),
    order: {
      orderNumber:"GTH-"+Date.now().toString().slice(-7),
      customer:String(formData.get("customerName")).trim(),
      phone:String(formData.get("phone")).trim(),
      address:String(formData.get("address")).trim(),
      payment,
      paymentStatus: payment === "Cash on Delivery (COD)" ? "PAYMENT UPON DELIVERY" : "PAID (SIMULATED)",
      transactionReference: payment === "Cash on Delivery (COD)" ? "Not required" : "SIM-"+Date.now().toString().slice(-9),
      sellerMessage:String(formData.get("sellerMessage")||"").trim(),
      couponCode:appliedCoupon||"",subtotal,discount,items:orderItems,total,
      date:new Date().toLocaleString(),createdAt:new Date().toISOString()
    }
  };
  if (payment === "Cash on Delivery (COD)") {
    completePendingOrder();
    return;
  }
  openSimulatedPayment(pendingSimulatedOrder.order);
}

function openSimulatedPayment(order) {
  const backdrop=document.getElementById("paymentSimBackdrop");
  const brand=document.getElementById("paymentSimBrand");
  const details=document.getElementById("paymentSimDetails");
  const amount=document.getElementById("paymentSimAmount");
  const confirm=document.getElementById("paymentSimConfirm");
  const agree=document.getElementById("paymentSimAgree");
  if(!backdrop){showToast("Payment screen unavailable. Please refresh the page.");return;}
  const labels={
    "GCash":"GCash · Simulated payment",
    "Maya":"Maya · Simulated payment",
    "Credit Card":"Credit card · Simulated payment",
    "Debit Card":"Debit card · Simulated payment"
  };
  brand.textContent=labels[order.payment]||"GMMTHÉ SECURE CHECKOUT";
  amount.textContent=money(order.total);
  details.innerHTML=`<div><span>Payment method</span><strong>${escapeReceiptText(order.payment)}</strong></div><div><span>Order reference</span><strong>${escapeReceiptText(order.orderNumber)}</strong></div><div><span>Payment type</span><strong>Simulation only</strong></div>`;
  agree.checked=false;confirm.disabled=true;
  backdrop.classList.add("open");backdrop.setAttribute("aria-hidden","false");
}
function closeSimulatedPayment() {
  const backdrop=document.getElementById("paymentSimBackdrop");
  if(backdrop){backdrop.classList.remove("open");backdrop.setAttribute("aria-hidden","true");}
}
function completePendingOrder() {
  if(!pendingSimulatedOrder)return;
  const {itemsToBuy,order}=pendingSimulatedOrder;
  order.customerEmail = window.gmmtheCurrentCustomer ? (window.gmmtheCurrentCustomer()?.email || "") : "";
  for(const item of itemsToBuy){
    const product=getProduct(item.id);
    if(item.size){
      product.sizeStocks[item.size]=Math.max(0,Number(product.sizeStocks[item.size]||0)-item.quantity);
      product.stock=Object.values(product.sizeStocks).reduce((sum,count)=>sum+Number(count||0),0);
    } else product.stock-=item.quantity;
  }
  const orders=loadJSON(ORDER_KEY,[]);
  const rewardUsed = Math.min(gmmtheRewardCreditSafe(), Math.max(0, Number(order.subtotal || 0) - (appliedCoupon && COUPONS[appliedCoupon] ? Math.round(Number(order.subtotal || 0) * COUPONS[appliedCoupon].value) / 100 : 0)));
  order.rewardCreditUsed = rewardUsed;
  orders.push(order);localStorage.setItem(ORDER_KEY,JSON.stringify(orders));
  if (rewardUsed > 0) localStorage.setItem(GMMTHE_REWARD_CREDIT_KEY, String(Math.max(0, gmmtheRewardCreditSafe() - rewardUsed)));
  gmmtheAwardPoints(order);
  const purchasedKeys=new Set(itemsToBuy.map(cartItemKey));
  cart=cart.filter(item=>!purchasedKeys.has(cartItemKey(item)));
  saveData();
  const form=document.getElementById("checkoutForm");
  form?.reset();appliedCoupon=null;
  const couponMessage=document.getElementById("couponMessage");
  const couponSelect=document.getElementById("couponCode");
  if(couponSelect)couponSelect.value="";
  if(couponMessage){couponMessage.textContent="";couponMessage.className="coupon-message";}
  closeSimulatedPayment();closeCheckout();renderProducts();renderCart();
  pendingSimulatedOrder=null;showOrderReceipt(order);
}
document.getElementById("paymentSimAgree")?.addEventListener("change",event=>{
  const button=document.getElementById("paymentSimConfirm");
  if(button)button.disabled=!event.target.checked;
});
document.getElementById("paymentSimConfirm")?.addEventListener("click",()=>{
  if(!document.getElementById("paymentSimAgree")?.checked)return;
  completePendingOrder();
});
document.getElementById("paymentSimCancel")?.addEventListener("click",()=>{
  closeSimulatedPayment();pendingSimulatedOrder=null;
});
document.getElementById("paymentSimClose")?.addEventListener("click",()=>{
  closeSimulatedPayment();pendingSimulatedOrder=null;
});


function escapeReceiptText(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function showOrderReceipt(order) {
  activeReceiptOrderNumber = order.orderNumber;
  const backdrop = document.getElementById("receiptBackdrop");
  document.getElementById("receiptOrderNumber").textContent = order.orderNumber;
  document.getElementById("receiptDate").textContent = order.date;
  document.getElementById("receiptCustomer").textContent = order.customer;
  document.getElementById("receiptPhone").textContent = order.phone;
  document.getElementById("receiptAddress").textContent = order.address;
  document.getElementById("receiptPayment").textContent = `${order.payment} · ${order.paymentStatus || "PAYMENT UPON DELIVERY"}${order.transactionReference ? " · " + order.transactionReference : ""}`;
  document.getElementById("receiptTotal").textContent = money(order.total);
  const couponLine = document.getElementById("receiptCoupon");
  if (couponLine) couponLine.textContent = order.couponCode ? `${order.couponCode} · −${money(order.discount || 0)}` : "No coupon used";
  const messageLine = document.getElementById("receiptSellerMessage");
  if (messageLine) messageLine.textContent = order.sellerMessage || "No message";
  const subtotalLine = document.getElementById("receiptSubtotal");
  if (subtotalLine) subtotalLine.textContent = money(order.subtotal ?? order.total);
  const discountLine = document.getElementById("receiptDiscount");
  if (discountLine) discountLine.textContent = `−${money(order.discount || 0)}`;
  document.getElementById("receiptItems").innerHTML = order.items.map(item => `
    <div class="receipt-item-row">
      <span class="receipt-item-main">
        <img class="receipt-product-thumb" src="${escapeReceiptText(item.image || "")}" alt="${escapeReceiptText(item.name)}" onerror="this.style.display='none'">
        <span class="receipt-item-copy"><strong>${escapeReceiptText(item.name)}</strong><small>${item.size ? "Size " + escapeReceiptText(item.size) + (item.color ? " · " + escapeReceiptText(item.color) : "") + " · " : ""}${item.quantity} × ${money(item.price)}</small></span>
      </span>
      <b>${money(item.subtotal)}</b>
    </div>`).join("");
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.classList.add("receipt-open");
  launchReceiptConfetti();
}

function launchReceiptConfetti() {
  const layer = document.createElement("div");
  layer.className = "receipt-confetti-layer";
  layer.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 90; i++) {
    const piece = document.createElement("i");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDelay = `${Math.random() * 0.7}s`;
    piece.style.animationDuration = `${2.5 + Math.random() * 1.8}s`;
    piece.style.setProperty("--fall-x", `${Math.round((Math.random() - 0.5) * 220)}px`);
    piece.style.setProperty("--spin", `${Math.round(Math.random() * 900 - 450)}deg`);
    piece.style.setProperty("--piece-color", ["#78b8b8", "#f5cd58", "#d6a33d", "#b9dce5", "#d99a9a", "#594333"][i % 6]);
    layer.appendChild(piece);
  }
  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), 5200);
}

function closeOrderReceipt() {
  const backdrop = document.getElementById("receiptBackdrop");
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
  document.body.classList.remove("receipt-open");
}

function downloadOrderReceipt() {
  const get = id => document.getElementById(id).textContent;
  const rows = [...document.querySelectorAll("#receiptItems .receipt-item-row")].map(row => {
    const name = row.querySelector("strong")?.textContent || "";
    const detail = row.querySelector("small")?.textContent || "";
    const amount = row.querySelector("b")?.textContent || "";
    return `<tr><td>${escapeReceiptText(name)}<br><small>${escapeReceiptText(detail)}</small></td><td>${escapeReceiptText(amount)}</td></tr>`;
  }).join("");
  const receipt = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>GMMTHÉ Receipt ${escapeReceiptText(get("receiptOrderNumber"))}</title>
<style>
*{box-sizing:border-box}body{margin:0;padding:32px 15px;background:#f4f0e7;color:#594333;font:14px Arial,sans-serif}
.paper{max-width:620px;margin:auto;padding:42px 46px;background:#fffdf7;border-top:8px solid #78b8b8;box-shadow:0 12px 40px #59433320}
.brand{text-align:center;color:#3c7777;font-size:28px;font-weight:800;letter-spacing:4px}.tag{text-align:center;color:#b18b4e;font-size:10px;letter-spacing:2px;margin:8px 0 30px}
h1{text-align:center;font:36px/1.15 Georgia,serif;margin:0}h1 span{color:#4f9695;font-style:italic}.sub{text-align:center;color:#88796b;margin:12px 0 25px}
.status{text-align:center;color:#477d6c;background:#e7f1e9;border-radius:30px;padding:9px;margin:0 auto 22px;width:max-content;font-size:11px;font-weight:bold;letter-spacing:1px}
.meta,.customer{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:16px 0;border-top:1px dashed #d8cdbd}
small{color:#9a8a78;font-size:10px}.meta strong,.customer strong{display:block;margin-top:5px;overflow-wrap:anywhere}.wide{grid-column:1/-1}
.items{width:100%;border-collapse:collapse;margin-top:10px}.items th{color:#9a8057;font-size:10px;letter-spacing:1px;text-align:left;border-block:1px solid #d9cdbd;padding:12px 0}.items th:last-child,.items td:last-child{text-align:right}.items td{padding:12px 0;border-bottom:1px dashed #e6ded2}
.download-order-extras{border-top:1px dashed #d8cdbd;padding:12px 0}.download-order-extras div{display:flex;justify-content:space-between;gap:15px;padding:5px 0}.download-order-extras strong{max-width:65%;text-align:right;overflow-wrap:anywhere}.total{display:flex;justify-content:space-between;border-bottom:3px solid #594333;padding:18px 0;font-weight:bold}.total b{font-size:24px;color:#3d7777}
.thanks{text-align:center;font:italic 15px/1.7 Georgia,serif;color:#88796b;margin:28px 0 8px}.foot{text-align:center;color:#b28e52;font-size:10px;letter-spacing:2px;font-weight:bold}
@media(max-width:480px){.paper{padding:28px 22px}.meta,.customer{gap:10px}}@media print{body{background:white;padding:0}.paper{box-shadow:none;margin:0 auto}}
</style></head><body><main class="paper">
<div class="brand">GMMTHÉ ♡</div><div class="tag">A LITTLE HAPPINESS IN EVERY PACKAGE</div>
<h1>Thank you for<br><span>shopping with us!</span></h1><p class="sub">Your order has been received. Thank you for choosing GMMTHÉ.</p>
<div class="status">✓ ORDER RECEIVED</div>
<div class="meta"><div><small>ORDER NUMBER</small><strong>${escapeReceiptText(get("receiptOrderNumber"))}</strong></div><div><small>DATE</small><strong>${escapeReceiptText(get("receiptDate"))}</strong></div></div>
<div class="customer"><div><small>ORDERED BY</small><strong>${escapeReceiptText(get("receiptCustomer"))}</strong></div><div><small>CONTACT</small><strong>${escapeReceiptText(get("receiptPhone"))}</strong></div>
<div class="wide"><small>DELIVERY ADDRESS</small><strong>${escapeReceiptText(get("receiptAddress"))}</strong></div><div class="wide"><small>PAYMENT METHOD</small><strong>${escapeReceiptText(get("receiptPayment"))}</strong></div></div>
<table class="items"><thead><tr><th>YOUR LITTLE FINDS</th><th>AMOUNT</th></tr></thead><tbody>${rows}</tbody></table>
<div class="download-order-extras">
<div><span>Subtotal</span><strong>${escapeReceiptText(get("receiptSubtotal"))}</strong></div>
<div><span>Coupon / discount</span><strong>${escapeReceiptText(get("receiptCoupon"))}</strong></div>
<div><span>Discount amount</span><strong>${escapeReceiptText(get("receiptDiscount"))}</strong></div>
<div><span>Message to seller</span><strong>${escapeReceiptText(get("receiptSellerMessage"))}</strong></div>
</div><div class="total"><span>TOTAL TO PAY</span><b>${escapeReceiptText(get("receiptTotal"))}</b></div>
<p class="thanks">Thank you for shopping with GMMTHÉ.<br>We hope your order brings you joy!</p><div class="foot">MADE WITH LOVE · GMMTHÉ</div>
</main></body></html>`;
  const blob = new Blob([receipt], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `GMMTHE_Receipt_${get("receiptOrderNumber") || "Order"}.html`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

let activeReceiptOrderNumber = "";
function openTracking(orderNumber = "") {
  const backdrop = document.getElementById("trackingBackdrop");
  if (!backdrop) return;
  backdrop.classList.add("open"); backdrop.setAttribute("aria-hidden","false");
  const input = document.getElementById("trackingInput");
  const result = document.getElementById("trackingResult");
  if (orderNumber) { input.value = orderNumber; displayTracking(orderNumber); }
  else { input.value = ""; result.innerHTML = "<p>Enter the order number from your receipt to view its current order status.</p>"; }
}
function displayTracking(orderNumber) {
  const orders = loadJSON(ORDER_KEY, []);
  const order = orders.find(item => String(item.orderNumber).toLowerCase() === String(orderNumber).trim().toLowerCase());
  const result = document.getElementById("trackingResult");
  if (!order) { result.innerHTML = '<p class="tracking-error">We could not find that order number. Please check your receipt and try again.</p>'; return; }
  const placed = new Date(order.createdAt || order.date);
  const fmt = date => isNaN(date) ? "Order received" : date.toLocaleString("en-PH",{day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit"});
  const steps = [
    ["Order Received","Your order details have been recorded.",true],
    ["Processing","Your order is waiting to be prepared.",false],
    ["Ready for Dispatch","Dispatch details will be added when available.",false],
    ["Delivered","Delivery will be confirmed once your order arrives.",false]
  ];
  result.innerHTML = `<div class="tracking-order-heading"><strong>Order #${order.orderNumber}</strong><span>Placed ${escapeReceiptText(order.date || "")}</span></div>
    <div class="tracking-summary"><div><small>ORDER STATUS</small><b>Order Received</b></div><div><small>DELIVERY UPDATE</small><b>To be confirmed</b></div></div>
    <h3>Order progress</h3><ol class="tracking-timeline">${steps.map((step,index)=>`<li class="${step[2]?"completed":""}"><span class="timeline-dot">${step[2]?"✓":""}</span><div><strong>${step[0]}</strong><p>${step[1]}</p></div><small>${index===0?fmt(placed):"Awaiting update"}</small></li>`).join("")}</ol>`;
}
function closeTracking() {
  const backdrop=document.getElementById("trackingBackdrop");
  if(backdrop){backdrop.classList.remove("open");backdrop.setAttribute("aria-hidden","true");}
}
document.getElementById("openTracking")?.addEventListener("click",()=>openTracking());
document.getElementById("closeTracking")?.addEventListener("click",closeTracking);
document.getElementById("trackingBackdrop")?.addEventListener("click",event=>{if(event.target.id==="trackingBackdrop")closeTracking();});
document.getElementById("trackingForm")?.addEventListener("submit",event=>{event.preventDefault();displayTracking(document.getElementById("trackingInput").value);});
document.getElementById("receiptTrackOrder")?.addEventListener("click",()=>{closeOrderReceipt();openTracking(activeReceiptOrderNumber);});

const downloadReceiptButton = document.getElementById("downloadReceipt");
const printReceiptButton = document.getElementById("printReceipt");
const closeReceiptButton = document.getElementById("closeReceipt");
const doneReceiptButton = document.getElementById("doneReceipt");
const receiptBackdrop = document.getElementById("receiptBackdrop");

if (downloadReceiptButton) downloadReceiptButton.addEventListener("click", downloadOrderReceipt);
if (printReceiptButton) printReceiptButton.addEventListener("click", () => window.print());
if (closeReceiptButton) closeReceiptButton.addEventListener("click", closeOrderReceipt);
if (doneReceiptButton) doneReceiptButton.addEventListener("click", closeOrderReceipt);
if (receiptBackdrop) receiptBackdrop.addEventListener("click", event => {
  if (event.target.id === "receiptBackdrop") closeOrderReceipt();
});


// Product buttons (event delegation).
productList.addEventListener("click", event => {
  const heart = event.target.closest("[data-wishlist]");
  if (heart) {
    const id = Number(heart.dataset.wishlist);
    wishlist = wishlist.includes(id) ? wishlist.filter(savedId => savedId !== id) : [...wishlist, id];
    saveData(); renderProducts(); showToast(wishlist.includes(id) ? "Added to your wishlist ♡" : "Removed from your wishlist.");
    return;
  }
  const quick = event.target.closest("[data-quick-view]");
  if (quick) { openProductQuickView(quick.dataset.quickView); return; }
  const button = event.target.closest("button[data-add]");
  if (button) {
    event.preventDefault();
    event.stopPropagation();
    if (button.disabled) return;
    const id = Number(button.dataset.add);
    const selector = document.querySelector(`select[data-size-for="${id}"]`);
    const size = selector ? selector.value : null;
    addToCart(id, size);
  }
});
// Cart controls.
document.getElementById("cartItems").addEventListener("click", event => {
  const decrease = event.target.closest("[data-decrease]");
  const increase = event.target.closest("[data-increase]");
  const remove = event.target.closest("[data-remove]");
  const selection = event.target.closest("[data-select]");
  if (selection) {
    const item = cart.find(entry => cartItemKey(entry) === selection.dataset.select);
    if (item) { item.selected = selection.checked; saveData(); renderCart(); }
  }
  if (decrease) changeQuantity(decrease.dataset.decrease, -1);
  if (increase) changeQuantity(increase.dataset.increase, 1);
  if (remove) removeFromCart(remove.dataset.remove);
});

// Ship cards on the homepage navigate to their own collection pages.
document.querySelectorAll(".ship-card[data-page]").forEach(card => {
  card.addEventListener("click", () => { window.location.href = card.dataset.page; });
});

// Category filters.
document.querySelectorAll(".category-chip").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category-chip").forEach(chip => chip.classList.remove("selected"));
    button.classList.add("selected");
    activeCategory = button.dataset.category;
    activeShip = document.body.dataset.shipPage || "All";
    document.querySelectorAll(".ship-card").forEach(card => card.classList.remove("active"));
    renderProducts();
  });
});

// Search and sorting.
document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  searchTerm = document.getElementById("searchInput").value.trim();
  activeShip = document.body.dataset.shipPage || "All";
  document.querySelectorAll(".ship-card").forEach(card => card.classList.remove("active"));
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("searchInput").addEventListener("input", event => {
  searchTerm = event.target.value.trim();
  activeShip = document.body.dataset.shipPage || "All";
  document.querySelectorAll(".ship-card").forEach(card => card.classList.remove("active"));
  renderProducts();
});
document.getElementById("sortSelect").addEventListener("change", renderProducts);

// Drawer and checkout actions.
document.getElementById("cartShortcut").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("continueShopping").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);
document.getElementById("checkoutButton").addEventListener("click", openCheckout);
document.getElementById("closeCheckout").addEventListener("click", closeCheckout);
checkoutBackdrop.addEventListener("click", event => {
  if (event.target === checkoutBackdrop) closeCheckout();
});
document.getElementById("checkoutForm").addEventListener("submit", confirmPurchase);
document.getElementById("couponCode")?.addEventListener("change", applyCoupon);

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeCheckout();
  }
});

// Wishlist control is shared by homepage, category page, and ship pages.
const productHeading = document.querySelector(".product-heading");
if (productHeading && !document.getElementById("wishlistToggle")) {
  const control = document.createElement("button");
  control.id = "wishlistToggle"; control.type = "button"; control.className = "wishlist-toggle";
  control.addEventListener("click", () => { wishlistOnly = !wishlistOnly; renderProducts(); });
  productHeading.appendChild(control);
}

// First render.
renderProducts();
renderCart();


// Ship videos use native browser controls and explicit MP4 source paths.





document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.ship-media-video video').forEach(video => {
    const note = video.parentElement.querySelector('.video-load-note');
    const hideNote = () => { if (note) note.hidden = true; };
    const showNote = () => { if (note) note.hidden = false; };
    video.addEventListener('loadeddata', hideNote);
    video.addEventListener('canplay', hideNote);
    video.addEventListener('error', showNote);
    if (video.readyState >= 2) hideNote();
    if (video.error) showNote();
  });
});


// Ship collection videos: keep looping when playback is started.
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('video.ship-lazy-video').forEach(video => {
    video.loop = true;
    video.addEventListener('loadedmetadata', () => { video.loop = true; });
  });
});


// Homepage feature video: repeat continuously after the visitor starts playback.
document.addEventListener('DOMContentLoaded', () => {
  const homeVideo = document.getElementById('homeVideo');
  if (homeVideo) {
    homeVideo.loop = true;
    homeVideo.addEventListener('loadedmetadata', () => { homeVideo.loop = true; });
  }
});


// Homepage video: native controls remain available; show a useful error only if the file cannot load.
document.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('homeVideo');
  if (!video) return;
  video.loop = true;
  video.preload = 'metadata';
  video.addEventListener('error', () => {
    console.error('Homepage video could not load. Check videos/homepage_video.mp4 and the MP4 encoding.');
  });
});


// Homepage video: repeat continuously after playback starts.
document.addEventListener('DOMContentLoaded', () => {
  const homeVideo = document.getElementById('homeVideo');
  if (!homeVideo) return;
  homeVideo.loop = true;
  homeVideo.addEventListener('loadedmetadata', () => {
    homeVideo.loop = true;
  });
  homeVideo.addEventListener('ended', () => {
    homeVideo.currentTime = 0;
    homeVideo.play().catch(() => {});
  });
});


// Homepage video: keep looping even after browser metadata loads.
document.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('homeVideo');
  if (!video) return;
  video.loop = true;
  video.addEventListener('loadedmetadata', () => { video.loop = true; });
});


// Homepage feature video: autoplay silently and keep looping, matching ship pages.
document.addEventListener("DOMContentLoaded", () => {
  const homeVideo = document.getElementById("homeVideo");
  if (!homeVideo) return;
  homeVideo.muted = true;
  homeVideo.defaultMuted = true;
  homeVideo.loop = true;
  homeVideo.autoplay = true;
  homeVideo.playsInline = true;
  const startHomeVideo = () => {
    const playAttempt = homeVideo.play();
    if (playAttempt && typeof playAttempt.catch === "function") {
      playAttempt.catch(() => {
        // Muted autoplay is supported by modern browsers; if blocked, native controls remain available.
      });
    }
  };
  if (homeVideo.readyState >= 2) startHomeVideo();
  else homeVideo.addEventListener("canplay", startHomeVideo, { once: true });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && homeVideo.paused) startHomeVideo();
  });
});


// GMMTHÉ Seller Chat: instant catalogue-based replies for product questions.
// Replies are generated locally from the same product and stock data used by the shop.
(function initSellerChat(){
  const panel=document.getElementById("sellerChatPanel");
  const open=document.getElementById("sellerChatOpen");
  const close=document.getElementById("sellerChatClose");
  const form=document.getElementById("sellerChatForm");
  const input=document.getElementById("sellerChatInput");
  const list=document.getElementById("sellerChatMessages");
  const key="gmmthe_seller_messages_v1";
  if(!panel||!form||!list)return;
  let messages=[];
  try{messages=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(messages))messages=[];}catch(error){messages=[];}

  const timeNow=()=>new Date().toLocaleString();
  const stockSummary=product=>{
    if(product.category==="Apparel"&&product.sizeStocks){
      return Object.entries(product.sizeStocks).filter(([,qty])=>Number(qty)>0).map(([size,qty])=>`${size} (${qty})`).join(", ")||"all sizes are currently sold out";
    }
    return Number(product.stock)>0?`${product.stock} in stock`:"currently sold out";
  };
  const availableSizes=product=>{
    if(product.category!=="Apparel"||!product.sizeStocks)return "";
    const sizes=Object.entries(product.sizeStocks).filter(([,qty])=>Number(qty)>0).map(([size])=>size);
    return ` Available sizes: ${sizes.length?sizes.join(", "):"none at the moment"}.`;
  };
  const normalizeChatText=value=>String(value||"").toLowerCase().replace(/[^a-z0-9\s-]/g," ").replace(/\s+/g," ").trim();
  const findMentionedProduct=question=>{
    const q=normalizeChatText(question);
    let best=null,bestScore=0;
    for(const product of products){
      const name=normalizeChatText(product.name);
      let score=0;
      if(name&&q.includes(name))score=100;
      else {
        const qWords=q.split(" ").filter(word=>word.length>2);
        const nameWords=name.split(/\s+/).filter(word=>word.length>2);
        score=qWords.reduce((sum,word)=>sum+(nameWords.some(n=>n.includes(word)||word.includes(n))?1:0),0);
      }
      if(score>bestScore){bestScore=score;best=product;}
    }
    return best&&(bestScore>=2||q.includes(normalizeChatText(best.name)))?best:null;
  };
  const getProductSuggestions=question=>{
    const q=normalizeChatText(question);
    const shipAliases={
      PondPhuwin:["pondphuwin","pond phuwin"],
      WilliamEst:["williamest","william est","william","est"],
      PerthSanta:["perthsanta","perth santa","perth","santa"],
      GeminiFourth:["geminifourth","gemini fourth","gemini","fourth"]
    };
    const categoryAliases={
      Keychains:["keychain","keychains","key chain","key chains"],
      Plushies:["plushie","plushies","plush","doll"],
      Photocards:["photocard","photocards","photo card","photo cards","photobook","photo book"],
      Apparel:["apparel","shirt","shirts","jersey","jerseys","hoodie","hoodies","clothes","clothing","t-shirt","tshirt"]
    };
    const matchedShips=Object.entries(shipAliases).filter(([,aliases])=>aliases.some(alias=>q.includes(alias))).map(([ship])=>ship);
    const matchedCategories=Object.entries(categoryAliases).filter(([,aliases])=>aliases.some(alias=>q.includes(alias))).map(([category])=>category);
    if(!matchedShips.length||!matchedCategories.length)return null;
    const matching=products.filter(product=>matchedShips.includes(product.ship)&&matchedCategories.includes(product.category));
    if(!matching.length)return {products:[],text:`I couldn't find any ${matchedCategories.join(" / ")} for ${matchedShips.join(" / ")} in the current catalogue. You can ask me about another collection or category.`};
    const available=matching.filter(product=>Number(product.stock)>0);
    const unavailable=matching.filter(product=>Number(product.stock)<=0);
    const chosen=available.length?available:matching;
    const intro=available.length
      ?`Yes! Here are the ${available.length} available ${matchedShips.join(" / ")} ${matchedCategories.join(" / ")} products I found:`
      :`I found these ${matchedShips.join(" / ")} ${matchedCategories.join(" / ")} products, but they are currently sold out:`;
    const soldOutNote=unavailable.length&&available.length?` ${unavailable.length} other matching item(s) are currently sold out.`:"";
    return {products:chosen,text:intro+soldOutNote};
  };
  const makeProductReply=question=>{
    const q=normalizeChatText(question);
    const suggestions=getProductSuggestions(question);
    if(suggestions)return suggestions;
    const best=findMentionedProduct(question);
    if(!best)return null;
    const stockText=stockSummary(best);
    const asksPrice=/how much|price|cost|pila|magkano|hm\b/.test(q);
    const asksStock=/available|availability|in stock|stock|naa pa|naa bay|have this|still have|sold out/.test(q);
    const asksSize=/size|sizing|small|medium|large|xl|xxl/.test(q);
    let text;
    if(asksPrice)text=`${best.name} costs ${money(best.price)}. Would you like to add it to your cart?`;
    else if(asksSize&&best.category==="Apparel")text=`${best.name} — available sizes: ${stockText}. Please choose your size on the product card before adding it to your cart.`;
    else if(asksStock)text=`${best.name} is ${Number(best.stock)>0?"available":"currently sold out"}. Stock: ${stockText}.${availableSizes(best)}`;
    else text=`Yes! I found ${best.name} in the ${best.ship} ${best.category} collection. Price: ${money(best.price)}. Stock: ${stockText}.${availableSizes(best)} Here is the product photo and a link to view it.`;
    return {text,products:[best]};
  };
  const getReply=question=>{
    const q=normalizeChatText(question);
    const productReply=makeProductReply(question);
    if(productReply)return productReply;
    if(/what products|show.*products|product list|catalog|catalogue|what do you sell|merchandise/.test(q)){
      return {text:"Here are some available GMMTHÉ picks:",products:products.filter(p=>Number(p.stock)>0).slice(0,8)};
    }
    if(/coupon|voucher|discount|promo/.test(q))return {text:"You can choose an available coupon in checkout. Try GMMTHE10, WELCOME15 (₱500 minimum), or FREESHIP. Select the code from the coupon options and tap Apply."};
    if(/shipping|delivery|deliver/.test(q))return {text:"Shipping fees will be confirmed with your order. Please enter your complete delivery address during checkout."};
    if(/order status|track|where.*order/.test(q))return {text:"For this website preview, orders are saved in this browser. Please check the Track Order section using your order details. This chat is an automatic store assistant, not a live seller inbox."};
    if(/hello|hi\b|hey\b|good morning|good afternoon/.test(q))return {text:"Hi! Welcome to GMMTHÉ 💗 Ask about a ship and product category, like “Do you have any PondPhuwin keychains?” I can show matching available products with photos and links."};
    return {text:"I'd be happy to help! Mention a ship and category, such as “PondPhuwin keychains” or “GeminiFourth plushies,” and I'll show matching available products with photos and links."};
  };
  const draw=()=>{
    list.innerHTML=messages.length?messages.map(item=>{
      const productItems=Array.isArray(item.products)?item.products:(item.product?[item.product]:[]);
      const previews=item.sender==="assistant"?productItems.map(product=>`
        <a class="chat-product-preview" href="index.html#product-${encodeURIComponent(product.id)}" data-chat-product-link="${escapeReceiptText(product.id)}">
          <img src="${escapeReceiptText(product.image||"")}" alt="${escapeReceiptText(product.name)}" onerror="this.hidden=true">
          <span class="chat-product-preview-info"><strong>${escapeReceiptText(product.name)}</strong><b>${money(product.price)}</b><em>${Number(product.stock)>0?"Available · View product →":"Sold out · View product →"}</em></span>
        </a>`).join(""):"";
      return `<div class="chat-bubble ${item.sender==="assistant"?"seller":"customer"}"><p>${escapeReceiptText(item.text)}</p>${previews}<small>${escapeReceiptText(item.time)} · ${item.sender==="assistant"?"GMMTHÉ Assistant":"Sent"}</small></div>`;
    }).join(""):'<p class="chat-welcome">Hi, welcome to GMMTHÉ! Ask me about product prices, stock, availability, or apparel sizes.</p>';
    list.scrollTop=list.scrollHeight;
  };
  const save=()=>{messages=messages.slice(-60);try{localStorage.setItem(key,JSON.stringify(messages));}catch(error){}};
  const show=()=>{panel.classList.add("open");panel.setAttribute("aria-hidden","false");input?.focus();};
  const hide=()=>{panel.classList.remove("open");panel.setAttribute("aria-hidden","true");};
  list.addEventListener("click",event=>{
    const link=event.target.closest("[data-chat-product-link]");
    if(!link)return;
    const productId=link.getAttribute("data-chat-product-link");
    const target=document.getElementById(`product-${productId}`);
    if(target){
      event.preventDefault();
      hide();
      target.scrollIntoView({behavior:"smooth",block:"center"});
      target.classList.add("chat-product-highlight");
      window.setTimeout(()=>target.classList.remove("chat-product-highlight"),2200);
    }
  });
  open?.addEventListener("click",show);

  close?.addEventListener("click",hide);

  // Let customers drag the seller chat window by its header.
  const chatHeader=panel.querySelector(":scope > header");
  if(chatHeader){
    chatHeader.style.cursor="grab";
    chatHeader.style.touchAction="none";
    chatHeader.title="Drag to move this chat window";
    let dragging=false,startX=0,startY=0,startLeft=0,startTop=0;
    chatHeader.addEventListener("pointerdown",event=>{
      if(event.target.closest("button")) return;
      const rect=panel.getBoundingClientRect();
      dragging=true;
      startX=event.clientX; startY=event.clientY;
      startLeft=rect.left; startTop=rect.top;
      panel.style.left=rect.left+"px";
      panel.style.top=rect.top+"px";
      panel.style.right="auto";
      panel.style.bottom="auto";
      chatHeader.style.cursor="grabbing";
      try{chatHeader.setPointerCapture(event.pointerId);}catch(error){}
      event.preventDefault();
    });
    chatHeader.addEventListener("pointermove",event=>{
      if(!dragging)return;
      const maxLeft=Math.max(8,window.innerWidth-panel.offsetWidth-8);
      const maxTop=Math.max(8,window.innerHeight-panel.offsetHeight-8);
      const nextLeft=Math.min(maxLeft,Math.max(8,startLeft+event.clientX-startX));
      const nextTop=Math.min(maxTop,Math.max(8,startTop+event.clientY-startY));
      panel.style.left=nextLeft+"px";
      panel.style.top=nextTop+"px";
    });
    const stopDrag=()=>{
      dragging=false;
      chatHeader.style.cursor="grab";
    };
    chatHeader.addEventListener("pointerup",stopDrag);
    chatHeader.addEventListener("pointercancel",stopDrag);
    window.addEventListener("resize",()=>{
      if(!panel.style.left || !panel.style.top)return;
      const maxLeft=Math.max(8,window.innerWidth-panel.offsetWidth-8);
      const maxTop=Math.max(8,window.innerHeight-panel.offsetHeight-8);
      panel.style.left=Math.min(maxLeft,Math.max(8,panel.offsetLeft))+"px";
      panel.style.top=Math.min(maxTop,Math.max(8,panel.offsetTop))+"px";
    });
  }

  // Suggested questions fill the composer so customers can add a product name before sending.
  panel.querySelectorAll(".chat-suggestion").forEach(button=>{
    button.addEventListener("click",()=>{
      const prompt=button.dataset.message||"";
      input.value=prompt;
      input.focus();
      input.setSelectionRange(input.value.length,input.value.length);
    });
  });
  document.getElementById("bottomMessages")?.addEventListener("click",show);
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const text=String(input.value||"").trim();
    if(!text)return;
    messages.push({sender:"customer",text,time:timeNow()});
    const reply=getReply(text);
    messages.push({sender:"assistant",text:reply.text,products:Array.isArray(reply.products)?reply.products.map(product=>({id:product.id,name:product.name,image:product.image,price:product.price,stock:product.stock})):[],time:timeNow()});
    save();input.value="";draw();
  });
  draw();
})();


// Floating Back to Top button: appears after scrolling and smoothly returns to page start.
(function initBackToTop(){
  const button=document.getElementById("backToTop");
  if(!button)return;
  const update=()=>button.classList.toggle("visible",window.scrollY>350);
  window.addEventListener("scroll",update,{passive:true});
  button.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
  update();
})();


// Floating cart pill, styled like the reference screenshot.
(function initFloatingCart(){
  const button=document.getElementById("floatingCartButton");
  if(!button)return;
  button.addEventListener("click",()=>{
    if(typeof openCart==="function") openCart();
  });
})();


// ============================================
// ORDER HISTORY + VERIFIED PRODUCT REVIEWS
// ============================================
const GMMTHE_REVIEW_KEY = "gmmthe_product_reviews_v1";
function gmmtheLoadReviews() {
  try { return JSON.parse(localStorage.getItem(GMMTHE_REVIEW_KEY) || "[]"); }
  catch (error) { return []; }
}
function gmmtheSaveReviews(reviews) {
  localStorage.setItem(GMMTHE_REVIEW_KEY, JSON.stringify(reviews));
}
function gmmtheOpenOrderHistory() {
  gmmtheRenderOrderHistory();
  const backdrop = document.getElementById("orderHistoryBackdrop");
  if (!backdrop) return;
  backdrop.classList.add("open");
  backdrop.style.display = "flex";
  backdrop.style.visibility = "visible";
  backdrop.style.opacity = "1";
  backdrop.setAttribute("aria-hidden", "false");
  document.body.classList.add("order-history-open");
}
function gmmtheCloseOrderHistory() {
  const backdrop = document.getElementById("orderHistoryBackdrop");
  if (!backdrop) return;
  backdrop.classList.remove("open");
  backdrop.style.display = "none";
  backdrop.style.visibility = "hidden";
  backdrop.style.opacity = "0";
  backdrop.setAttribute("aria-hidden", "true");
  document.body.classList.remove("order-history-open");
}
function gmmtheRenderOrderHistory() {
  const container = document.getElementById("orderHistoryList");
  if (!container) return;
  const activeEmail = window.gmmtheCurrentCustomer ? (window.gmmtheCurrentCustomer()?.email || "") : "";
  const orders = loadJSON(ORDER_KEY, []).filter(order => order.customerEmail === activeEmail).slice().reverse();
  if (!orders.length) {
    container.innerHTML = '<div class="history-empty"><span>♡</span><h3>No orders yet</h3><p>Your completed purchases will appear here.</p></div>';
    return;
  }
  const reviews = gmmtheLoadReviews();
  container.innerHTML = orders.map(order => {
    const itemHtml = (order.items || []).map(item => {
      const product = item.id ? getProduct(item.id) : products.find(p => p.name === item.name);
      const productId = product ? product.id : "";
      const reviewed = reviews.some(review => review.orderNumber === order.orderNumber && Number(review.productId) === Number(productId));
      const image = item.image || (product && product.image) || "";
      const sizeText = item.size ? "Size " + item.size + " · " : "";
      const action = productId
        ? (reviewed ? '<span class="review-submitted">✓ Reviewed</span>' :
          `<button class="history-review-button" type="button" data-review-product="${productId}" data-order-number="${String(order.orderNumber || "").replace(/"/g, "&quot;")}">Review Product</button>`)
        : '<span class="review-submitted">Review unavailable</span>';
      return `<div class="history-product"><img src="${image}" alt=""><div class="history-product-info"><strong>${item.name || "Product"}</strong><small>${sizeText}${Number(item.quantity || 1)} × ${money(item.price || 0)}</small></div>${action}</div>`;
    }).join("");
    return `<article class="history-order-card"><div class="history-order-heading"><div><strong>Order ${order.orderNumber || ""}</strong><small>${order.date || ""}</small></div><span class="history-status">${order.paymentStatus || "ORDER PLACED"}</span></div>${itemHtml}<div class="history-order-total"><span>Order total</span><strong>${money(order.total || 0)}</strong></div></article>`;
  }).join("");
}
function gmmtheOpenReview(productId, orderNumber) {
  const product = getProduct(productId);
  const order = loadJSON(ORDER_KEY, []).find(entry => entry.orderNumber === orderNumber);
  if (!product || !order) { showToast("Purchase not found."); return; }
  const isPurchased = (order.items || []).some(item => Number(item.id || (products.find(p => p.name === item.name) || {}).id) === Number(productId));
  if (!isPurchased) { showToast("You can only review products you purchased."); return; }
  const existing = gmmtheLoadReviews().find(review => review.orderNumber === orderNumber && Number(review.productId) === Number(productId));
  document.getElementById("reviewProductName").textContent = product.name;
  document.getElementById("reviewProductId").value = product.id;
  document.getElementById("reviewOrderNumber").value = orderNumber;
  document.getElementById("reviewComment").value = existing ? existing.comment : "";
  document.getElementById("reviewRating").value = String(existing ? existing.rating : 5);
  const photoInput = document.getElementById("reviewPhoto");
  const photoPreview = document.getElementById("reviewPhotoPreview");
  if (photoInput) photoInput.value = "";
  if (photoPreview) { photoPreview.src = existing?.photo || ""; photoPreview.hidden = !existing?.photo; }
  document.getElementById("reviewFormTitle").textContent = existing ? "Edit your review" : "Write a review";
  document.getElementById("reviewSubmitButton").textContent = existing ? "Update Review" : "Submit Review";
  const backdrop = document.getElementById("productReviewBackdrop");
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
}
function gmmtheCloseReview() {
  const backdrop = document.getElementById("productReviewBackdrop");
  if (backdrop) { backdrop.classList.remove("open"); backdrop.setAttribute("aria-hidden", "true"); }
}
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("openOrderHistory")?.addEventListener("click", gmmtheOpenOrderHistory);
  document.getElementById("closeOrderHistory")?.addEventListener("click", gmmtheCloseOrderHistory);
  document.getElementById("orderHistoryBackdrop")?.addEventListener("click", event => {
    if (event.target.id === "orderHistoryBackdrop") gmmtheCloseOrderHistory();
  });
  document.getElementById("orderHistoryList")?.addEventListener("click", event => {
    const button = event.target.closest("[data-review-product]");
    if (button) gmmtheOpenReview(button.dataset.reviewProduct, button.dataset.orderNumber);
  });
  document.getElementById("closeProductReview")?.addEventListener("click", gmmtheCloseReview);
  document.getElementById("productReviewBackdrop")?.addEventListener("click", event => {
    if (event.target.id === "productReviewBackdrop") gmmtheCloseReview();
  });
  document.getElementById("productReviewForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const productId = Number(document.getElementById("reviewProductId").value);
    const orderNumber = document.getElementById("reviewOrderNumber").value;
    const product = getProduct(productId);
    const order = loadJSON(ORDER_KEY, []).find(entry => entry.orderNumber === orderNumber);
    const purchased = product && order && (order.items || []).some(item => Number(item.id || (products.find(p => p.name === item.name) || {}).id) === productId);
    if (!purchased) { showToast("Only verified purchases can be reviewed."); return; }
    const reviews = gmmtheLoadReviews();
    const review = {
      productId, productName: product.name, orderNumber,
      rating: Number(document.getElementById("reviewRating").value),
      comment: document.getElementById("reviewComment").value.trim(),
      photo: document.getElementById("reviewPhotoPreview")?.src && !document.getElementById("reviewPhotoPreview").hidden ? document.getElementById("reviewPhotoPreview").src : "",
      date: new Date().toLocaleDateString()
    };
    const index = reviews.findIndex(item => item.orderNumber === orderNumber && Number(item.productId) === productId);
    if (index >= 0) reviews[index] = review; else reviews.push(review);
    gmmtheSaveReviews(reviews);
    gmmtheCloseReview();
    gmmtheRenderOrderHistory();
    showToast("Thank you! Your review has been saved.");
  });
});


document.getElementById("reviewPhoto")?.addEventListener("change", event => {
  const file = event.target.files?.[0];
  const preview = document.getElementById("reviewPhotoPreview");
  if (!file || !preview) return;
  if (!file.type.startsWith("image/")) { showToast("Please choose an image file."); event.target.value = ""; return; }
  if (file.size > 1024 * 1024) { showToast("Please choose a photo smaller than 1 MB."); event.target.value = ""; return; }
  const reader = new FileReader();
  reader.onload = () => { preview.src = reader.result; preview.hidden = false; };
  reader.readAsDataURL(file);
});


// ============================================
// CUSTOMER PROFILE + LOYALTY REWARDS
// ============================================
const GMMTHE_PROFILE_KEY = "gmmthe_customer_profile_v1";
const GMMTHE_POINTS_KEY = "gmmthe_loyalty_points_v1";
const GMMTHE_REWARD_CREDIT_KEY = "gmmthe_reward_credit_v1";
const GMMTHE_POINTS_LEDGER_KEY = "gmmthe_points_ledger_v1";
function gmmtheProfile() { return loadJSON(GMMTHE_PROFILE_KEY, {name:"",email:"",phone:"",address:""}); }
function gmmthePoints() { return Number(localStorage.getItem(GMMTHE_POINTS_KEY) || 0); }
function gmmtheRewardCredit() { return Number(localStorage.getItem(GMMTHE_REWARD_CREDIT_KEY) || 0); }
function gmmtheRefreshAccount() {
  const profile = gmmtheProfile();
  const points = document.getElementById("memberPoints");
  const name = document.getElementById("memberName");
  if (points) points.textContent = gmmthePoints().toLocaleString("en-PH");
  if (name) name.textContent = (profile.name || "GMMTHÉ FAN").toUpperCase();
}
function gmmtheOpenAccount() {
  const profile = gmmtheProfile();
  document.getElementById("accountName").value = profile.name || "";
  document.getElementById("accountEmail").value = profile.email || "";
  document.getElementById("accountPhone").value = profile.phone || "";
  document.getElementById("accountAddress").value = profile.address || "";
  const feedback = document.getElementById("accountFeedback");
  if (feedback) feedback.textContent = gmmtheRewardCredit() ? `Available reward credit: ${money(gmmtheRewardCredit())}` : "Earn 1 point for every ₱100 spent on a completed order.";
  gmmtheRefreshAccount();
  const backdrop = document.getElementById("accountBackdrop");
  if (backdrop) { backdrop.classList.add("open"); backdrop.style.display="flex"; backdrop.setAttribute("aria-hidden","false"); }
}
function gmmtheCloseAccount() {
  const backdrop = document.getElementById("accountBackdrop");
  if (backdrop) { backdrop.classList.remove("open"); backdrop.style.display="none"; backdrop.setAttribute("aria-hidden","true"); }
}
document.getElementById("closeAccount")?.addEventListener("click", gmmtheCloseAccount);
document.getElementById("accountBackdrop")?.addEventListener("click", event => { if (event.target.id === "accountBackdrop") gmmtheCloseAccount(); });
document.getElementById("accountForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const profile = {
    name: document.getElementById("accountName").value.trim(),
    email: document.getElementById("accountEmail").value.trim(),
    phone: document.getElementById("accountPhone").value.trim(),
    address: document.getElementById("accountAddress").value.trim()
  };
  localStorage.setItem(GMMTHE_PROFILE_KEY, JSON.stringify(profile));
  const checkout = document.getElementById("checkoutForm");
  if (checkout) {
    const name = checkout.querySelector('[name="customerName"]');
    const phone = checkout.querySelector('[name="phone"]');
    const address = checkout.querySelector('[name="address"]');
    if (name) name.value = profile.name;
    if (phone) phone.value = profile.phone;
    if (address) address.value = profile.address;
  }
  gmmtheRefreshAccount();
  showToast("Your profile has been saved.");
});
document.getElementById("redeemPoints")?.addEventListener("click", () => {
  const points = gmmthePoints();
  if (points < 100) {
    const feedback = document.getElementById("accountFeedback");
    if (feedback) feedback.textContent = `You need ${100 - points} more points to redeem ₱50.`;
    return;
  }
  localStorage.setItem(GMMTHE_POINTS_KEY, String(points - 100));
  localStorage.setItem(GMMTHE_REWARD_CREDIT_KEY, String(gmmtheRewardCredit() + 50));
  gmmtheRefreshAccount();
  const feedback = document.getElementById("accountFeedback");
  if (feedback) feedback.textContent = "Success! ₱50 reward credit will be applied automatically at your next checkout.";
  showToast("₱50 reward credit added!");
});
function gmmtheAwardPoints(order) {
  const ledger = loadJSON(GMMTHE_POINTS_LEDGER_KEY, []);
  if (ledger.includes(order.orderNumber)) return;
  const earned = Math.floor(Math.max(0, Number(order.total || 0)) / 100);
  if (earned > 0) {
    localStorage.setItem(GMMTHE_POINTS_KEY, String(gmmthePoints() + earned));
    ledger.push(order.orderNumber);
    localStorage.setItem(GMMTHE_POINTS_LEDGER_KEY, JSON.stringify(ledger));
  }
  gmmtheRefreshAccount();
}
document.addEventListener("DOMContentLoaded", gmmtheRefreshAccount);

// Compact account shortcuts menu
function gmmtheToggleAccountMenu(forceState){
 const menu=document.getElementById("floatingAccountMenu");
 const toggle=document.getElementById("floatingAccountToggle");
 const actions=document.getElementById("floatingAccountActions");
 if(!menu||!toggle||!actions)return;
 const open=typeof forceState==="boolean"?forceState:!menu.classList.contains("is-open");
 menu.classList.toggle("is-open",open);
 toggle.setAttribute("aria-expanded",String(open));
 toggle.setAttribute("aria-label",open?"Close account shortcuts":"Open account shortcuts");
 const icon=toggle.querySelector(".account-toggle-icon");
 if(icon)icon.textContent=open?"×":"☰";
 actions.setAttribute("aria-hidden",String(!open));
 document.body.classList.toggle("more-menu-open",open);
}
document.addEventListener("click",event=>{
 const menu=document.getElementById("floatingAccountMenu");
 if(menu&&!menu.contains(event.target))gmmtheToggleAccountMenu(false);
 if(event.target.closest(".floating-account-action"))gmmtheToggleAccountMenu(false);
});
