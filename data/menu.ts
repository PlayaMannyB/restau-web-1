import type { MenuItem } from "@/types";

export const menuItems: MenuItem[] = [
  // ================= STARTERS (3) =================
  {
    id: "sisig-croquettes",
    img: "/menu/menu_sisig_croquettes_1797091168304.jpg",
    title: "Crispy Pork & Shiitake Sisig Croquettes",
    price: "₱440",
    category: "Starters",
    description:
      "Golden panko-crusted pork cheek and Cordilleran shiitake croquettes finished with bright calamansi gel, chili threads, and micro cilantro.",
    ingredients: [
      "Charred pork cheek & ear confit",
      "Roasted Benguet shiitake",
      "Fresh calamansi gel",
      "Crisp red chili threads & micro herbs",
    ],
    dietary: ["House Signature"],
    prepTime: "12 min",
    featured: true,
  },
  {
    id: "tuna-kinilaw",
    img: "/menu/menu_tuna_kinilaw_1797091467383.jpg",
    title: "Yellowfin Tuna Kinilaw & Coconut Crudo",
    price: "₱490",
    category: "Starters",
    description:
      "Line-caught General Santos yellowfin tuna cured in spiced cane vinegar and pressed coconut cream with watermelon radish, pomelo, and chili oil.",
    ingredients: [
      "Sashimi-grade yellowfin tuna",
      "Sukang Iloko & pressed coconut milk",
      "Watermelon radish & Davao pomelo",
      "Ginger-infused chili oil & micro cilantro",
    ],
    dietary: ["Gluten-Free", "Chef Selection"],
    prepTime: "10 min",
    featured: true,
  },
  {
    id: "crab-mushroom-ring",
    title: "Coastal Crab & King Mushroom Tasting Ring",
    price: "₱680",
    category: "Starters",
    description:
      "Delicate seared scallops, sweet blue crab leg, and braised king oyster mushrooms arranged around warm aligue foam and toasted garlic crumble.",
    ingredients: [
      "Sweet blue crab & seared scallops",
      "King oyster mushrooms",
      "Whipped crab-fat (aligue) velouté",
      "Pea tendrils & roasted garlic crumb",
    ],
    dietary: ["Gluten-Free", "Tasting Plate"],
    prepTime: "18 min",
    featured: false,
  },

  // ================= BREAKFAST & PASTRY (5) =================
  {
    id: "ube-brioche",
    img: "/menu/menu_ube_brioche_1797091168761.jpg",
    title: "Ube Swirl Brioche & Coconut Whip",
    price: "₱390",
    category: "Breakfast & Pastry",
    description:
      "Thick-cut caramelized purple yam brioche French toast topped with chilled coconut cream, fresh berries, toasted sesame, and wildflower honey.",
    ingredients: [
      "House-baked ube swirl brioche",
      "Whipped coconut mascarpone",
      "Fresh Benguet berries",
      "Toasted black & white sesame",
    ],
    dietary: ["Vegetarian", "Brunch Favorite"],
    prepTime: "14 min",
    featured: true,
  },
  {
    id: "kesong-puti-tartine",
    title: "Kesong Puti & Roasted Fig Tartine",
    price: "₱360",
    category: "Breakfast & Pastry",
    description:
      "Charred country levain layered with whipped Laguna carabao milk cheese, roasted figs, crushed Palawan cashews, and wildflower honey.",
    ingredients: [
      "48h country levain sourdough",
      "Fresh Laguna kesong puti",
      "Roasted figs & lemon thyme",
      "Toasted Palawan cashews",
    ],
    dietary: ["Vegetarian"],
    prepTime: "8 min",
    featured: false,
  },
  {
    id: "longganisa-skillet",
    title: "Longganisa & Heirloom Rice Skillet",
    price: "₱430",
    category: "Breakfast & Pastry",
    description:
      "House-cured Vigan garlic pork longganisa roasted over crispy heirloom black rice with soft-poached farm egg, pickled atchara, and spiced tomato jam.",
    ingredients: [
      "Artisanal Vigan garlic longganisa",
      "Crisp Cordilleran heirloom black rice",
      "63°C free-range farm egg",
      "Green papaya atchara & tomato jam",
    ],
    dietary: ["Gluten-Free", "Morning Classic"],
    prepTime: "15 min",
    featured: false,
  },
  {
    id: "ensaymada-croissant",
    title: "Salted Egg Yolk Ensaymada Croissant",
    price: "₱260",
    category: "Breakfast & Pastry",
    description:
      "Laminated French-butter croissant folded with sweet brioche dough, brushed with whipped cultured butter, aged Edam snow, and cured duck egg yolk.",
    ingredients: [
      "27-layer French butter pastry",
      "Aged Edam & cheddar snow",
      "Grated cured duck egg yolk",
      "Whipped muscovado butter",
    ],
    dietary: ["Vegetarian", "Baked Fresh Daily"],
    prepTime: "6 min",
    featured: false,
  },
  {
    id: "tinapa-benedict",
    title: "Smoked Tinapa & Calamansi Eggs Benedict",
    price: "₱450",
    category: "Breakfast & Pastry",
    description:
      "Toasted pandesal English muffins topped with flaked hardwood-smoked milkfish, poached free-range eggs, and warm calamansi hollandaise.",
    ingredients: [
      "House-baked toasted pandesal rounds",
      "Flaked hardwood-smoked bangus",
      "Two poached free-range eggs",
      "Calamansi & brown-butter hollandaise",
    ],
    dietary: ["Pescatarian"],
    prepTime: "14 min",
    featured: false,
  },

  // ================= MAINS (7) =================
  {
    id: "tamarind-scallops",
    img: "/menu/menu_tamarind_scallops_1797091169823.jpg",
    title: "Seared Scallops in Tamarind Butter",
    price: "₱760",
    category: "Mains",
    description:
      "Pan-seared golden scallops nestled in a velvety roasted tamarind and calamansi beurre blanc with shaved radish, crispy shallots, and herb oil.",
    ingredients: [
      "Pan-seared sea scallops",
      "Tamarind & calamansi butter emulsion",
      "Crisp fried shallots",
      "Shaved radish & tarragon oil",
    ],
    dietary: ["Gluten-Free", "Chef Selection"],
    prepTime: "16 min",
    featured: true,
  },
  {
    id: "karekare-shortrib",
    img: "/menu/menu_karekare_shortrib_1797091169912.jpg",
    title: "Braised Short Rib Kare-Kare",
    price: "₱920",
    category: "Mains",
    description:
      "Slow-braised beef short rib glazed in toasted peanut and annatto reduction with charred baby bok choy, blistered sitaw, and crisp lacy tuile.",
    ingredients: [
      "12-hour braised beef short rib",
      "Roasted peanut & achuete sauce",
      "Charred pechay & sitaw",
      "Crispy rice flour tuile & bagoong side",
    ],
    dietary: ["House Signature"],
    prepTime: "22 min",
    featured: true,
  },
  {
    id: "lechon-belly",
    img: "/menu/menu_lechon_belly_1797091467185.jpg",
    title: "Crackling Tamarind-Glazed Lechon Belly",
    price: "₱740",
    category: "Mains",
    description:
      "Slow-roasted pork belly stuffed with lemongrass and wild garlic, finished with glass-crisp crackling skin, spiced liver jus, and pickled green papaya.",
    ingredients: [
      "24-hour brined pork belly",
      "Lemongrass, pandan & roasted garlic",
      "Spiced tamarind-liver reduction",
      "Chilled papaya atchara",
    ],
    dietary: ["House Signature"],
    prepTime: "20 min",
    featured: true,
  },
  {
    id: "hearth-maya-maya",
    title: "Charcoal-Grilled Palawan Maya-Maya",
    price: "₱890",
    category: "Mains",
    description:
      "Line-caught red snapper seared over mangrove charcoal with banana-leaf aromatics, native tomatoes, and coconut-calamansi jus.",
    ingredients: [
      "Line-caught Palawan red snapper",
      "Native heirloom tomatoes",
      "Pressed coconut-calamansi emulsion",
      "Charred leeks & crispy shallots",
    ],
    dietary: ["Gluten-Free", "Pescatarian"],
    prepTime: "20 min",
    featured: false,
  },
  {
    id: "seafood-achuete-paella",
    title: "Saffron & Achuete Seafood Paella",
    price: "₱860",
    category: "Mains",
    description:
      "Socarrat-crusted bomba rice simmered in roasted crab stock, annatto oil, and saffron with tiger prawns, Manila clams, and charred squid.",
    ingredients: [
      "Bomba rice & annatto-crab stock",
      "Wild tiger prawns & Manila clams",
      "Charred squid & roasted bell peppers",
      "Calamansi garlic aioli",
    ],
    dietary: ["Gluten-Free", "Sharing Plate"],
    prepTime: "25 min",
    featured: false,
  },
  {
    id: "chicken-inasal",
    title: "Wood-Roasted Chicken Inasal & Annatto Rice",
    price: "₱580",
    category: "Mains",
    description:
      "Free-range chicken leg marinated in cane vinegar, lemongrass, and ginger, flame-basted in annatto chicken oil over smoky sinangag rice.",
    ingredients: [
      "Free-range quarter chicken",
      "Lemongrass, ginger & sukang tuba marinade",
      "Achuete garlic oil & crispy garlic",
      "Smoky heirloom sinangag rice",
    ],
    dietary: ["Gluten-Free"],
    prepTime: "18 min",
    featured: false,
  },
  {
    id: "beef-sinigang-confit",
    title: "Braised Beef Brisket Sinigang Confit",
    price: "₱790",
    category: "Mains",
    description:
      "Tender 8-hour beef brisket served over bone-marrow rice with charred heirloom taro purée, baby radish, and reduced roasted-tamarind broth poured tableside.",
    ingredients: [
      "8-hour braised USDA beef brisket",
      "Reduced roasted tamarind & miso broth",
      "Whipped taro (gabi) & bone marrow rice",
      "Heirloom radish & charred kangkong",
    ],
    dietary: ["Comfort Classic"],
    prepTime: "20 min",
    featured: false,
  },

  // ================= DESSERTS (3) =================
  {
    id: "tablea-tart",
    img: "/menu/menu_tablea_tart_1797091170943.jpg",
    title: "Davao Tablea & Calamansi Tart",
    price: "₱360",
    category: "Desserts",
    description:
      "Rich 70% Davao tablea dark chocolate ganache tart ribboned with torched calamansi curd, toasted cacao nibs, and candied peel.",
    ingredients: [
      "Single-origin Davao tablea cacao",
      "Torched calamansi curd",
      "Crisp cocoa pastry shell",
      "Roasted cacao nibs & gold leaf",
    ],
    dietary: ["Vegetarian"],
    prepTime: "10 min",
    featured: true,
  },
  {
    id: "barako-ube-cake",
    img: "/menu/menu_barako_ube_1797091169760.jpg",
    title: "Batangas Barako & Ube Mascarpone",
    price: "₱380",
    category: "Desserts",
    description:
      "Layered Batangas barako espresso sponge and velvet Baguio ube mascarpone, dusted with raw cacao and cacao nibs.",
    ingredients: [
      "Batangas barako espresso sponge",
      "Whipped Baguio ube mascarpone",
      "Dusted raw cacao & nibs",
      "Vanilla bean syrup",
    ],
    dietary: ["Vegetarian", "Guest Favorite"],
    prepTime: "10 min",
    featured: false,
  },
  {
    id: "muscovado-leche-flan",
    title: "Burnt Muscovado & Pandan Leche Flan",
    price: "₱310",
    category: "Desserts",
    description:
      "Silky duck-egg custard infused with fragrant pandan leaves and finished with Negros dark muscovado caramel and toasted coconut crisp.",
    ingredients: [
      "Free-range duck egg yolks",
      "Fresh pandan leaf infusion",
      "Negros burnt muscovado caramel",
      "Toasted coconut tuile",
    ],
    dietary: ["Vegetarian", "Gluten-Free"],
    prepTime: "8 min",
    featured: false,
  },

  // ================= DRINKS (4) =================
  {
    id: "barako-espresso-spritz",
    img: "/menu/menu_barako_spritz_1797091467890.jpg",
    title: "Batangas Barako Espresso Spritz",
    price: "₱230",
    category: "Drinks",
    description:
      "Chilled Lipa Batangas barako double espresso poured over botanical tonic, muscovado reduction, crystal ice, and fresh calamansi peel.",
    ingredients: [
      "Single-origin Lipa barako espresso",
      "Artisanal botanical tonic water",
      "Dark muscovado cane syrup",
      "Expressed fresh calamansi oil",
    ],
    dietary: ["Vegan", "Zero Proof"],
    prepTime: "5 min",
    featured: true,
  },
  {
    id: "iced-ube-latte",
    img: "/menu/menu_ube_latte_1797091467568.jpg",
    title: "Iced Ube Cream Foam Latte",
    price: "₱250",
    category: "Drinks",
    description:
      "Velvety purple yam milk layered under pulled highland Arabica espresso and crowned with salted coconut cream foam.",
    ingredients: [
      "House-steeped Baguio ube milk",
      "Mt. Apo single-origin espresso",
      "Salted coconut cream foam",
      "Toasted ube crumb",
    ],
    dietary: ["Vegetarian", "Bar Favorite"],
    prepTime: "5 min",
    featured: false,
  },
  {
    id: "calamansi-pandan-fizz",
    title: "Charred Calamansi & Pandan Fizz",
    price: "₱195",
    category: "Drinks",
    description:
      "Fire-kissed calamansi juice shaken with fresh pandan syrup, crushed mint, and sparkling mineral water over hand-cut ice.",
    ingredients: [
      "Charred whole calamansi juice",
      "Slow-simmered pandan leaf cordial",
      "Fresh garden mint",
      "Sparkling mineral water",
    ],
    dietary: ["Vegan", "Zero Proof"],
    prepTime: "4 min",
    featured: false,
  },
  {
    id: "guyabano-ginger-cooler",
    title: "Spiced Guyabano & Ginger Cooler",
    price: "₱210",
    category: "Drinks",
    description:
      "Pressed Philippine soursop nectar brightened with young ginger root, lemongrass mist, and a salted rim.",
    ingredients: [
      "Cold-pressed guyabano nectar",
      "Young ginger & lemongrass cordial",
      "Fresh lime juice",
      "Pangasinan sea salt rim",
    ],
    dietary: ["Vegan", "Zero Proof"],
    prepTime: "5 min",
    featured: false,
  },
];
