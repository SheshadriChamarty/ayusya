export interface Product {
  id: number;
  name: string;
  description: string;
  benefits: string[];
  usage: string[];
  shelfLife: string;
  image: string;
  categories: string[];
  forAges: string[];
  isPopular?: boolean;
  isNew?: boolean;
}

export const productData: Product[] = [
  // ── Super foods ──────────────────────────────────────────────────────────
  {
    id: 1,
    name: "Moringa Powder",
    description:
      "Sun-dehydrated and powdered moringa leaves rich in essential vitamins, minerals, and antioxidants.",
    benefits: [
      "High in vitamins A, C, and E",
      "Rich source of plant protein",
      "Supports immune health",
      "Natural energy booster",
    ],
    usage: [
      "Add to smoothies and juices",
      "Mix into soups and curries",
      "Sprinkle over salads",
      "Brew as herbal tea",
    ],
    shelfLife: "12 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Immunity", "Energy", "Nutrition"],
    forAges: ["All Ages"],
    isPopular: true,
  },
  {
    id: 2,
    name: "Carrot Powder",
    description:
      "Sun-dehydrated carrots milled into a fine, naturally sweet powder rich in colour and beta-carotene.",
    benefits: [
      "Rich in beta-carotene",
      "Natural orange colour for food",
      "Supports eye health",
      "Mild, sweet flavour kids accept",
    ],
    usage: [
      "Blend into juices and smoothies",
      "Knead into roti or dosa batter",
      "Stir into soups and gravies",
      "Add to baking and porridge",
    ],
    shelfLife: "10 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Nutrition", "Kids Favorite", "Antioxidants"],
    forAges: ["All Ages", "Kids"],
    isNew: true,
  },
  {
    id: 3,
    name: "Beetroot Powder",
    description:
      "Deep-red beetroot, solar dehydrated and powdered for earthy sweetness and vivid colour.",
    benefits: [
      "Natural source of iron and folate",
      "Bold colour without artificial dye",
      "Supports circulation",
      "Earthy-sweet flavour",
    ],
    usage: [
      "Mix into morning drinks",
      "Colour rice, dosa or chapati dough",
      "Blend into smoothies and lassi",
      "Stir into soups and dips",
    ],
    shelfLife: "10 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Blood Health", "Energy", "Nutrition"],
    forAges: ["All Ages"],
    isNew: true,
  },
  {
    id: 4,
    name: "ABC Powder",
    description:
      "A ready blend of amla, beetroot and carrot — the familiar ABC drink, without peeling, chopping or a juicer.",
    benefits: [
      "Vitamin C from amla",
      "Iron and colour from beetroot",
      "Beta-carotene from carrot",
      "One spoon replaces three ingredients",
    ],
    usage: [
      "Mix 1–2 tsp into water or buttermilk",
      "Blend into smoothies and juices",
      "Stir into dosa or chapati batter",
      "Add to soups and rice mixes",
    ],
    shelfLife: "10 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Immunity", "Energy", "Nutrition"],
    forAges: ["All Ages", "Kids"],
    isNew: true,
    isPopular: true,
  },
  {
    id: 5,
    name: "Amla Powder",
    description:
      "Tangy Indian gooseberry, sun-dehydrated and ground — sharp, bright, and pantry-ready.",
    benefits: [
      "Exceptionally high in vitamin C",
      "Supports immunity",
      "Bright, tart flavour",
      "Traditional daily tonic ingredient",
    ],
    usage: [
      "Stir into warm water or buttermilk",
      "Mix into chutneys and pickles",
      "Add a pinch to rice mixes",
      "Blend into sherbet with jaggery",
    ],
    shelfLife: "12 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Immunity", "Digestion", "Antioxidants"],
    forAges: ["All Ages"],
    isNew: true,
  },
  {
    id: 6,
    name: "Spinach Powder",
    description:
      "Nutrient-dense spinach leaves, carefully sun-dehydrated and ground to preserve maximum nutrition.",
    benefits: [
      "Excellent source of iron",
      "High in folate and vitamin K",
      "Supports bone health",
      "Rich in antioxidants",
    ],
    usage: [
      "Blend into green smoothies",
      "Mix into pasta sauces",
      "Add to homemade bread dough",
      "Stir into soups and stews",
    ],
    shelfLife: "10 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Bone Health", "Blood Health", "Nutrition"],
    forAges: ["All Ages", "Kids", "Elderly"],
  },
  {
    id: 7,
    name: "Gongura Powder",
    description:
      "Tangy gongura leaves dehydrated and powdered for a citrusy, antioxidant-rich boost.",
    benefits: [
      "Rich in vitamin C",
      "Supports immunity",
      "Bright, tangy flavor",
      "Antioxidant support",
    ],
    usage: [
      "Stir into soups and stews",
      "Add to chutneys and dips",
      "Blend into smoothies",
      "Use in marinades and dressings",
    ],
    shelfLife: "8 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Immunity", "Antioxidants", "Culinary"],
    forAges: ["All Ages"],
  },
  {
    id: 8,
    name: "Sweet Potato Powder",
    description:
      "Naturally sweet, fiber-rich powder made from gently dehydrated sweet potatoes.",
    benefits: [
      "Good source of complex carbs",
      "Rich in beta-carotene",
      "Supports gut health",
      "Naturally sweet flavor",
    ],
    usage: [
      "Add to smoothies or shakes",
      "Use in pancakes and baking",
      "Thicken soups and stews",
      "Blend into baby food",
    ],
    shelfLife: "10 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Energy", "Kids Favorite", "Nutrition"],
    forAges: ["All Ages", "Kids"],
  },
  {
    id: 9,
    name: "Bitter Gourd Powder",
    description:
      "Sun-dehydrated bitter gourd crafted into a fine powder for metabolic and blood-sugar support.",
    benefits: [
      "Supports healthy blood sugar",
      "Rich in antioxidants",
      "Traditional metabolic support",
      "Helps digestive balance",
    ],
    usage: [
      "Blend into smoothies with greens",
      "Stir into warm water or soups",
      "Add to savory batters and doughs",
      "Mix with spices for curries",
    ],
    shelfLife: "9 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Metabolism", "Digestion", "Nutrition"],
    forAges: ["Adults", "Elderly"],
  },

  // ── Rice mixes ────────────────────────────────────────────────────────────
  {
    id: 10,
    name: "Moringa Rice Mix",
    description:
      "A podi-style mix built around moringa — spoon over hot rice with ghee or oil.",
    benefits: [
      "Ready like a homemade podi",
      "Leafy depth without grinding",
      "Works on plain steamed rice",
      "Consistent taste every pack",
    ],
    usage: [
      "Mix a spoon into hot rice",
      "Add ghee or sesame oil to taste",
      "Carry for office or travel lunch",
      "Sprinkle over curd rice",
    ],
    shelfLife: "9 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Culinary", "Convenience", "Nutrition"],
    forAges: ["All Ages"],
    isNew: true,
  },
  {
    id: 11,
    name: "Carrot Rice Mix",
    description:
      "Mild, slightly sweet rice mix with carrot — colour and flavour for everyday meals.",
    benefits: [
      "Gentle flavour for kids",
      "Natural colour on the plate",
      "No roasting or grinding at home",
      "Finishes lunch in one spoon",
    ],
    usage: [
      "Mix into hot rice with ghee",
      "Pack with lunchboxes",
      "Toss through lemon rice",
      "Use as a quick mid-week podi",
    ],
    shelfLife: "9 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Culinary", "Kids Favorite", "Convenience"],
    forAges: ["All Ages", "Kids"],
    isNew: true,
  },
  {
    id: 12,
    name: "Beetroot Rice Mix",
    description:
      "Earthy beetroot rice mix that turns plain rice into a finished plate in seconds.",
    benefits: [
      "Deep colour without food dye",
      "Savory-sweet beetroot note",
      "Podi convenience, sealed fresh",
      "Same strength every serving",
    ],
    usage: [
      "Spoon over hot rice with oil or ghee",
      "Mix into curd rice",
      "Carry for travel meals",
      "Finish leftover plain rice",
    ],
    shelfLife: "9 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Culinary", "Convenience", "Nutrition"],
    forAges: ["All Ages"],
    isNew: true,
  },
  {
    id: 13,
    name: "Gongura Rice Mix",
    description:
      "Tangy Andhra-style gongura rice mix — the sour punch of gongura, ready for hot rice.",
    benefits: [
      "Classic gongura tang",
      "No grinding of leaves at home",
      "Pairs with ghee or sesame oil",
      "Familiar Andhra lunch flavour",
    ],
    usage: [
      "Mix into hot steamed rice",
      "Add a little oil or ghee",
      "Serve with papad or pickle",
      "Use as a quick weekday podi",
    ],
    shelfLife: "9 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Culinary", "Flavor", "Convenience"],
    forAges: ["All Ages", "Adults"],
    isNew: true,
  },
  {
    id: 14,
    name: "Bitter Gourd Rice Mix",
    description:
      "A bitter-gourd rice mix for those who want the traditional taste without the chopping.",
    benefits: [
      "Bitter-gourd flavour, ready mixed",
      "No frying or grinding needed",
      "Everyday rice companion",
      "Sealed for steady taste",
    ],
    usage: [
      "Stir into hot rice with oil",
      "Balance with a little ghee",
      "Pack for office lunch",
      "Use when you skip a full curry",
    ],
    shelfLife: "9 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Culinary", "Metabolism", "Convenience"],
    forAges: ["Adults", "Elderly"],
    isNew: true,
  },

  // ── Wellness teas ─────────────────────────────────────────────────────────
  {
    id: 15,
    name: "Moringa Ginger Cinnamon Tea",
    description:
      "A warming blend of moringa, ginger and cinnamon — steep, sip, done.",
    benefits: [
      "Warming ginger heat",
      "Cinnamon aroma in the cup",
      "Moringa in an easy tea format",
      "Morning or evening friendly",
    ],
    usage: [
      "Steep in hot water 3–5 minutes",
      "Add honey or jaggery if you like",
      "Drink warm after meals",
      "Serve iced over cold water",
    ],
    shelfLife: "12 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Immunity", "Digestion", "Relaxation"],
    forAges: ["All Ages"],
    isNew: true,
  },
  {
    id: 16,
    name: "Amla Mint Tea",
    description:
      "Bright amla with cooling mint — a sharp, refreshing cup without brewing leaves from scratch.",
    benefits: [
      "Tart amla lift",
      "Cooling mint finish",
      "Light enough for any time of day",
      "No fresh leaves to wash",
    ],
    usage: [
      "Steep in hot water and strain",
      "Chill for a summer cooler",
      "Add a squeeze of lemon",
      "Sip after heavy meals",
    ],
    shelfLife: "12 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Immunity", "Freshness", "Digestion"],
    forAges: ["All Ages"],
    isNew: true,
  },
  {
    id: 17,
    name: "Beetroot Ginger Tea",
    description:
      "Earthy beetroot rounded with ginger heat — a simple cup from the pouch.",
    benefits: [
      "Beetroot body in a tea",
      "Ginger warmth",
      "Natural colour in the cup",
      "Easy daily ritual",
    ],
    usage: [
      "Steep in freshly boiled water",
      "Sweeten lightly if preferred",
      "Drink warm in the morning",
      "Pair with a light snack",
    ],
    shelfLife: "12 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Energy", "Digestion", "Nutrition"],
    forAges: ["All Ages"],
    isNew: true,
  },

  // ── Fruits ────────────────────────────────────────────────────────────────
  {
    id: 18,
    name: "Banana Powder",
    description:
      "Naturally sweet, energy-rich banana powder made from sun-dehydrated, ripe bananas.",
    benefits: [
      "Natural source of energy",
      "Rich in potassium and magnesium",
      "Contains digestive enzymes",
      "Supports gut health",
    ],
    usage: [
      "Add to smoothies and shakes",
      "Mix into oatmeal and breakfast cereals",
      "Use in baking as natural sweetener",
      "Blend into homemade energy bars",
    ],
    shelfLife: "8 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Energy", "Digestion", "Kids Favorite"],
    forAges: ["All Ages", "Kids"],
    isPopular: true,
  },
  {
    id: 19,
    name: "Sapota Powder",
    description:
      "Naturally sweet sapota (chikoo), sun-dehydrated and powdered for breakfast bowls and desserts.",
    benefits: [
      "Natural sweetness without refined sugar",
      "Familiar chikoo flavour",
      "Good in kids' snacks",
      "Fibre-friendly fruit powder",
    ],
    usage: [
      "Blend into milkshakes and smoothies",
      "Mix into porridge and oats",
      "Use in baking and ice cream",
      "Stir into yogurt bowls",
    ],
    shelfLife: "8 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Kids Favorite", "Energy", "Digestion"],
    forAges: ["All Ages", "Kids"],
    isNew: true,
  },
  {
    id: 20,
    name: "Mango Powder",
    description:
      "Sun-kissed mango powder delivering bright, naturally sweet flavor.",
    benefits: [
      "Rich in vitamins A and C",
      "Antioxidant support",
      "Naturally sweet and tangy",
      "Great for kids' favorites",
    ],
    usage: [
      "Add to smoothies and lassi",
      "Use in desserts and ice creams",
      "Mix into yogurts and cereals",
      "Flavor marinades and sauces",
    ],
    shelfLife: "8 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Kids Favorite", "Antioxidants", "Energy"],
    forAges: ["All Ages", "Kids"],
  },

  // ── Spices & aromatics ────────────────────────────────────────────────────
  {
    id: 21,
    name: "Onion Powder",
    description:
      "Slow-dehydrated onions milled into a convenient, flavor-packed powder.",
    benefits: [
      "Adds savory depth",
      "No tears, ready to use",
      "Natural antioxidants",
      "Consistent flavor",
    ],
    usage: [
      "Season soups and curries",
      "Add to marinades and rubs",
      "Mix into dips and sauces",
      "Enhance roasted veggies",
    ],
    shelfLife: "12 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Culinary", "Convenience", "Flavor"],
    forAges: ["All Ages"],
  },
  {
    id: 22,
    name: "Ginger Powder",
    description:
      "Aromatic dehydrated ginger powder to add warmth and digestive support to dishes and drinks.",
    benefits: [
      "Supports digestion",
      "Helps nausea relief",
      "Anti-inflammatory properties",
      "Boosts circulation",
    ],
    usage: [
      "Add to teas and kadha",
      "Mix into curries and marinades",
      "Blend into baked goods",
      "Sprinkle over soups",
    ],
    shelfLife: "12 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Digestion", "Immunity", "Spices"],
    forAges: ["All Ages"],
  },
  {
    id: 23,
    name: "Garlic Powder",
    description:
      "Aromatic garlic dehydrated and ground for an easy, consistent punch of flavor.",
    benefits: [
      "Supports heart health",
      "Natural antimicrobial properties",
      "Rich flavor, no peeling",
      "Convenient seasoning",
    ],
    usage: [
      "Use in curries and sauces",
      "Add to marinades and rubs",
      "Sprinkle on roasted veggies",
      "Blend into dips and dressings",
    ],
    shelfLife: "12 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Culinary", "Heart Health", "Flavor"],
    forAges: ["All Ages"],
  },
  {
    id: 24,
    name: "Coriander Powder",
    description:
      "Fresh coriander leaves, sun-dehydrated at peak freshness and ground into a versatile culinary powder.",
    benefits: [
      "Supports digestive health",
      "Rich in vitamins A, C and K",
      "Contains essential minerals",
      "Natural detoxifying properties",
    ],
    usage: [
      "Add to curries and soups",
      "Mix into marinades and dressings",
      "Sprinkle over finished dishes",
      "Blend into chutneys and dips",
    ],
    shelfLife: "10 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Digestion", "Detox", "Culinary"],
    forAges: ["All Ages"],
  },
  {
    id: 25,
    name: "Mint Powder",
    description:
      "Refreshing mint leaves, carefully sun-dehydrated and ground to preserve their aromatic oils and benefits.",
    benefits: [
      "Supports digestive health",
      "Natural breath freshener",
      "Cooling and calming properties",
      "Rich in antioxidants",
    ],
    usage: [
      "Add to teas and cold drinks",
      "Mix into yogurt and desserts",
      "Sprinkle over fruit salads",
      "Use in savory dishes and sauces",
    ],
    shelfLife: "9 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Digestion", "Relaxation", "Freshness"],
    forAges: ["All Ages"],
  },
  {
    id: 26,
    name: "Curry Leaves Powder",
    description:
      "Fragrant curry leaves, dehydrated at peak aroma and ground — the tadka leaf, without the stripping.",
    benefits: [
      "Authentic curry-leaf aroma",
      "No stripping stems at the sink",
      "Steady flavour in every spoon",
      "South Indian kitchen staple",
    ],
    usage: [
      "Add to tempering and rasam",
      "Mix into chutneys and podis",
      "Stir into rice and dals",
      "Sprinkle over finished curries",
    ],
    shelfLife: "10 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Culinary", "Flavor", "Spices"],
    forAges: ["All Ages"],
    isNew: true,
  },
  {
    id: 27,
    name: "Green Chilli Powder",
    description:
      "Sun-dehydrated green chillies ground into a fine, flavor-packed powder that adds heat and depth to any dish.",
    benefits: [
      "Natural metabolism booster",
      "Rich in vitamin C",
      "Contains capsaicin for pain relief",
      "Supports respiratory health",
    ],
    usage: [
      "Add to curries and marinades",
      "Sprinkle on roasted vegetables",
      "Mix into dips and sauces",
      "Season grilled meats and fish",
    ],
    shelfLife: "12 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Metabolism", "Immunity", "Digestion"],
    forAges: ["Adults", "Elderly"],
  },

  // ── Others ────────────────────────────────────────────────────────────────
  {
    id: 28,
    name: "Dried Chintachiguru",
    description:
      "Tender tamarind leaves (chintachiguru), dried for the classic Andhra sour note in dals and curries.",
    benefits: [
      "Traditional chintachiguru tang",
      "No seasonal hunt for tender leaves",
      "Ready for pappu and pulusu",
      "Sealed to hold aroma",
    ],
    usage: [
      "Add to chintachiguru pappu",
      "Use in Andhra-style pulusu",
      "Temper into vegetable curries",
      "Rehydrate briefly before cooking",
    ],
    shelfLife: "10 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Culinary", "Flavor", "Regional"],
    forAges: ["All Ages"],
    isNew: true,
  },
  {
    id: 29,
    name: "Dried Ponnaganti Aaku",
    description:
      "Ponnaganti greens, dried and ready — the familiar leafy vegetable without the morning market trip.",
    benefits: [
      "Classic Telugu green, preserved",
      "No washing and picking stems daily",
      "Fits pappu and fry preparations",
      "Pantry backup when fresh stock runs out",
    ],
    usage: [
      "Cook as ponnaganti pappu",
      "Use in simple thotakura-style fries",
      "Add to dals and millets",
      "Rehydrate before tempering",
    ],
    shelfLife: "10 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Culinary", "Nutrition", "Regional"],
    forAges: ["All Ages"],
    isNew: true,
  },
  {
    id: 30,
    name: "Dried Moringa Leaves",
    description:
      "Whole dried moringa leaves — for cooking, tea, or grinding at home when you want the leaf, not the powder.",
    benefits: [
      "Leaf form, not milled powder",
      "Familiar murungai keerai use",
      "Brew as tea or cook into dals",
      "Longer keep than fresh bunches",
    ],
    usage: [
      "Add to sambar and dal",
      "Steep as herbal tea",
      "Crush into batters and chutneys",
      "Cook with lentils and vegetables",
    ],
    shelfLife: "12 months when stored in a cool, dry place",
    image: "/placeholder.svg",
    categories: ["Nutrition", "Culinary", "Immunity"],
    forAges: ["All Ages"],
    isNew: true,
  },
];
