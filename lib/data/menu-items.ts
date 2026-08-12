export type MenuCategory =
  | "Rooftop Starters"
  | "Signature Grills & Kebabs"
  | "Mains (Pakistani & Continental)"
  | "Biryani & Rice"
  | "Mocktails & Beverages"
  | "Desserts";

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  imageUrl: string;
  isPlaceholder: true;
};

export const MENU_CATEGORIES: MenuCategory[] = [
  "Rooftop Starters",
  "Signature Grills & Kebabs",
  "Mains (Pakistani & Continental)",
  "Biryani & Rice",
  "Mocktails & Beverages",
  "Desserts",
];

export const menuItems: MenuItem[] = [
  {
    id: "dahi-phulki-chaat",
    name: "Dahi Phulki Chaat",
    category: "Rooftop Starters",
    price: 850,
    description:
      "Crisp lentil phulki layered with whipped yogurt, tamarind chutney, and pomegranate — served chilled.",
    imageUrl:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "paneer-malai-tikka",
    name: "Paneer Malai Tikka",
    category: "Rooftop Starters",
    price: 950,
    description:
      "Charcoal-grilled cottage cheese marinated in cream, cheese, and green chilli, finished with mint chutney.",
    imageUrl:
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "chicken-seekh-bites",
    name: "Chicken Seekh Bites",
    category: "Rooftop Starters",
    price: 1050,
    description: "Hand-minced chicken seekh bites, lightly spiced and skewer-grilled over open flame.",
    imageUrl:
      "https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "reshmi-seekh-kebab",
    name: "Reshmi Seekh Kebab Platter",
    category: "Signature Grills & Kebabs",
    price: 1650,
    description:
      "Silken chicken kebabs finished with cream and roasted spices, served with mint raita and roghni naan.",
    imageUrl:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "chicken-malai-boti",
    name: "Chicken Malai Boti",
    category: "Signature Grills & Kebabs",
    price: 1450,
    description: "Tender chicken chunks marinated overnight in cream and secret spice blend, chargrilled to order.",
    imageUrl:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "mutton-chops",
    name: "Mutton Chops",
    category: "Signature Grills & Kebabs",
    price: 2400,
    description: "Prime mutton chops slow-marinated in papaya and house spices, finished on the rooftop grill.",
    imageUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "mehfil-special-handi",
    name: "Mehfil Special Handi",
    category: "Mains (Pakistani & Continental)",
    price: 2200,
    description: "Slow-cooked boneless chicken in a rich tomato-cream gravy, tempered with ginger and green chilli.",
    imageUrl:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "continental-grill-platter",
    name: "Continental Grill Platter",
    category: "Mains (Pakistani & Continental)",
    price: 2650,
    description: "Grilled chicken supreme with herb butter, sautéed vegetables, and rosemary potato wedges.",
    imageUrl:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "peri-peri-chicken",
    name: "Peri Peri Chicken",
    category: "Mains (Pakistani & Continental)",
    price: 1950,
    description: "Flame-grilled peri peri spiced chicken served with a citrus-chilli glaze and garlic bread.",
    imageUrl:
      "https://images.unsplash.com/photo-1519690889869-e705e59f72e1?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "karachi-biryani",
    name: "Karachi-Style Biryani",
    category: "Biryani & Rice",
    price: 1350,
    description: "Fragrant basmati layered with slow-cooked chicken, caramelised onions, and Mehfil's own masala.",
    imageUrl:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "mehfil-kabuli-pulao",
    name: "Mehfil Kabuli Pulao",
    category: "Biryani & Rice",
    price: 1500,
    description: "Aromatic rice tossed with tender lamb, caramelised carrots, raisins, and toasted almonds.",
    imageUrl:
      "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "rooftop-mutton-biryani",
    name: "Rooftop Mutton Biryani",
    category: "Biryani & Rice",
    price: 1850,
    description: "A richer take on the classic — slow-braised mutton, whole spices, and saffron-infused rice.",
    imageUrl:
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "virgin-mojito",
    name: "Virgin Mojito",
    category: "Mocktails & Beverages",
    price: 650,
    description: "Fresh mint and lime muddled with soda over crushed ice — crisp, cooling rooftop classic.",
    imageUrl:
      "https://images.unsplash.com/photo-1546171753-97d7676e4602?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "rose-falooda-cooler",
    name: "Rose Falooda Cooler",
    category: "Mocktails & Beverages",
    price: 700,
    description: "Rose syrup, basil seeds, vermicelli, and milk layered over ice — a Karachi evening favourite.",
    imageUrl:
      "https://images.unsplash.com/photo-1497534446932-c925b458314e?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "mehfil-signature-lemonade",
    name: "Mehfil Signature Lemonade",
    category: "Mocktails & Beverages",
    price: 600,
    description: "House-pressed lemonade with a hint of mint and rock salt, served over hand-cut ice.",
    imageUrl:
      "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "sheer-khurma",
    name: "Sheer Khurma",
    category: "Desserts",
    price: 550,
    description: "Vermicelli simmered in cardamom milk with dates, pistachio, and almonds — a festive classic.",
    imageUrl:
      "https://images.unsplash.com/photo-1541544181051-e46607bc22a4?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "gulab-jamun-cheesecake",
    name: "Gulab Jamun Cheesecake",
    category: "Desserts",
    price: 750,
    description: "A fusion nod — baked cheesecake base topped with warm gulab jamun and rose syrup drizzle.",
    imageUrl:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "rooftop-chocolate-fondant",
    name: "Rooftop Chocolate Fondant",
    category: "Desserts",
    price: 800,
    description: "Warm molten chocolate fondant with a scoop of vanilla bean ice cream, finished tableside.",
    imageUrl:
      "https://images.unsplash.com/photo-1536935338788-846bb9981813?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
];

export function getMenuItemsByCategory(category: MenuCategory): MenuItem[] {
  return menuItems.filter((item) => item.category === category);
}

export function getMenuItemById(id: string): MenuItem | undefined {
  return menuItems.find((item) => item.id === id);
}
