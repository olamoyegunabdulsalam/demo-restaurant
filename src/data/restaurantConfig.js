// ─────────────────────────────────────────────────────────────────
// RESTAURANT CONFIGURATION
// Change everything about the site for a new client from this file.
// ─────────────────────────────────────────────────────────────────

const restaurantConfig = {
  name: "Ember & Plate",
  shortName: "E&P",
  tagline: "Good food deserves a table worth remembering.",
  eyebrow: "Ibadan • Contemporary Dining",

  // Contact / ordering / reservations
  phone: "+234 800 000 0000",
  phoneHref: "tel:+2348000000000",
  email: "hello@emberandplate.ng",
  address: "14 Bodija Road, Ibadan, Oyo State",
  mapsQuery: "14+Bodija+Road+Ibadan+Oyo+State+Nigeria",

  hours: [
    { days: "Monday – Thursday", time: "11:00 AM – 10:00 PM" },
    { days: "Friday – Sunday", time: "11:00 AM – 11:00 PM" },
  ],

  reservation: {
    partySizes: ["1", "2", "3", "4", "5", "6", "7+"],
    timeSlots: [
      "11:30 AM", "12:30 PM", "1:30 PM", "2:30 PM",
      "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM",
    ],
  },

  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
  },

  // Theme — swap these two and most of the site re-themes.
  theme: {
    primary: "#E15A26", // ember-500
    primaryDark: "#BF461A", // ember-600
    secondary: "#6E6E3E", // olive-500
  },

  images: {
    hero: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1600&auto=format&fit=crop",
    heroSecondary: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=900&auto=format&fit=crop",
    story: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200&auto=format&fit=crop",
    storySecondary: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800&auto=format&fit=crop",
    reservation: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=1200&auto=format&fit=crop",
    cta: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=1800&auto=format&fit=crop",
  },

  stats: [
    { value: "8+", label: "Years of hospitality" },
    { value: "40+", label: "Signature dishes" },
    { value: "10k+", label: "Happy guests" },
  ],

  experience: [
    {
      title: "Freshly prepared",
      description: "Every plate is prepared to order with carefully selected, seasonal ingredients.",
    },
    {
      title: "Made for gatherings",
      description: "From quiet dinners to full-table celebrations, the room is built for company.",
    },
    {
      title: "Warm hospitality",
      description: "Good food is only part of the experience — the welcome is the rest of it.",
    },
  ],

  signatureDishes: [
    {
      id: "suya-steak",
      name: "Charred Suya Steak",
      description: "Dry-aged sirloin, smoked yaji crust, grilled scotch bonnet butter.",
      price: 12500,
      tag: "Grill",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1200&auto=format&fit=crop",
      featured: true,
    },
    {
      id: "jollof-chicken",
      name: "Jollof & Grilled Chicken",
      description: "Smoked-tomato jollof, charcoal chicken thigh, fried plantain.",
      price: 8500,
      tag: "House Favourite",
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1000&auto=format&fit=crop",
    },
    {
      id: "pepper-pasta",
      name: "Creamy Pepper Pasta",
      description: "Tagliatelle, roasted bell pepper cream, aged parmesan, basil oil.",
      price: 9000,
      tag: "Rice & Pasta",
      image: "https://images.unsplash.com/photo-1481931098730-318b6f776db0?q=80&w=1000&auto=format&fit=crop",
    },
    {
      id: "ember-seafood-rice",
      name: "Ember Seafood Rice",
      description: "Smoked jollof rice, prawns, calamari, grilled corn, herb oil.",
      price: 11500,
      tag: "Seafood",
      image: "https://images.unsplash.com/photo-1633436375153-d7045cb93e38?q=80&w=1000&auto=format&fit=crop",
    },
  ],

  menuCategories: [
    {
      id: "starters",
      label: "Starters",
      items: [
        { name: "Suya Spring Rolls", description: "Beef suya, cabbage slaw, yaji dip.", price: 4500, image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400&auto=format&fit=crop" },
        { name: "Grilled Corn & Peppers", description: "Charred sweetcorn, smoked pepper aioli.", price: 3500, tag: "Vegetarian", image: "https://images.unsplash.com/photo-1601315379734-1c489b2dad34?q=80&w=400&auto=format&fit=crop" },
        { name: "Pepper Soup Shooter", description: "Goat meat, uziza leaf, scotch bonnet broth.", price: 5000, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=400&auto=format&fit=crop" },
        { name: "Chapman Prawns", description: "Butter-poached prawns, chapman glaze.", price: 6500, image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?q=80&w=400&auto=format&fit=crop" },
      ],
    },
    {
      id: "mains",
      label: "Main Course",
      items: [
        { name: "Braised Oxtail", description: "Slow-braised oxtail, herb mash, red wine jus.", price: 13500, image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400&auto=format&fit=crop" },
        { name: "Pan-Seared Catfish", description: "Blackened catfish, uziza cream, plantain purée.", price: 10500, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=400&auto=format&fit=crop" },
        { name: "Ofada Duo", description: "Ofada rice, ayamase sauce, assorted meat.", price: 9500, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=400&auto=format&fit=crop" },
        { name: "Herb-Crusted Chicken", description: "Roast chicken breast, garlic confit potatoes.", price: 8000, tag: "Gluten-Free", image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?q=80&w=400&auto=format&fit=crop" },
      ],
    },
    {
      id: "grill",
      label: "Grill",
      items: [
        { name: "Charred Suya Steak", description: "Dry-aged sirloin, yaji crust, pepper butter.", price: 12500, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=400&auto=format&fit=crop" },
        { name: "Whole Grilled Tilapia", description: "Market fish, smoked pepper sauce, plantain.", price: 9500, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=400&auto=format&fit=crop" },
        { name: "Lamb Chops Suya-Style", description: "Grilled lamb, ata-din-din glaze.", price: 14000, image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400&auto=format&fit=crop" },
        { name: "Assorted Skewer Platter", description: "Beef, chicken, shrimp, three house dips.", price: 11000, image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=400&auto=format&fit=crop" },
      ],
    },
    {
      id: "rice-pasta",
      label: "Rice & Pasta",
      items: [
        { name: "Jollof & Grilled Chicken", description: "Smoked-tomato jollof, charcoal chicken.", price: 8500, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=400&auto=format&fit=crop" },
        { name: "Creamy Pepper Pasta", description: "Tagliatelle, roasted pepper cream.", price: 9000, tag: "Vegetarian", image: "https://images.unsplash.com/photo-1481931098730-318b6f776db0?q=80&w=400&auto=format&fit=crop" },
        { name: "Ember Seafood Rice", description: "Smoked jollof, prawns, calamari.", price: 11500, image: "https://images.unsplash.com/photo-1633436375153-d7045cb93e38?q=80&w=400&auto=format&fit=crop" },
        { name: "Coconut Rice & Grilled Prawns", description: "Coconut rice, chilli-lime prawns.", price: 10000, image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?q=80&w=400&auto=format&fit=crop" },
      ],
    },
    {
      id: "drinks",
      label: "Drinks",
      items: [
        { name: "Zobo Spritz", description: "Hibiscus, ginger, orange, soda.", price: 3000, image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=400&auto=format&fit=crop" },
        { name: "Chapman", description: "House classic, citrus, grenadine.", price: 3500, image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?q=80&w=400&auto=format&fit=crop" },
        { name: "Tigernut Horchata", description: "Tigernut milk, cinnamon, vanilla.", price: 3200, image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=400&auto=format&fit=crop" },
        { name: "Palm Wine Cocktail", description: "Fresh palm wine, pineapple, lime.", price: 4000, image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=400&auto=format&fit=crop" },
      ],
    },
    {
      id: "desserts",
      label: "Desserts",
      items: [
        { name: "Chin Chin Crumble", description: "Warm spiced crumble, vanilla ice cream.", price: 4000, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=400&auto=format&fit=crop" },
        { name: "Coconut Puff Doughnuts", description: "Coconut custard filling, toasted coconut.", price: 3800, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=400&auto=format&fit=crop" },
        { name: "Zobo Sorbet", description: "Hibiscus sorbet, candied ginger.", price: 3200, tag: "Vegan", image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?q=80&w=400&auto=format&fit=crop" },
        { name: "Dark Chocolate Fondant", description: "Molten centre, cashew praline.", price: 4500, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=400&auto=format&fit=crop" },
      ],
    },
  ],

  gallery: [
    { src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=900&auto=format&fit=crop", alt: "Plated signature dish at Ember & Plate", tall: true },
    { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=900&auto=format&fit=crop", alt: "Ember & Plate dining room interior" },
    { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=900&auto=format&fit=crop", alt: "Table setting at Ember & Plate" },
    { src: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=900&auto=format&fit=crop", alt: "Chef plating a dish in the kitchen", tall: true },
    { src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=900&auto=format&fit=crop", alt: "Signature cocktail at Ember & Plate" },
    { src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=900&auto=format&fit=crop", alt: "Guests enjoying dinner at Ember & Plate" },
  ],
};

export default restaurantConfig;
