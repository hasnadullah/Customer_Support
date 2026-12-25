export type MenuCategory =
  | "All"
  | "Pizzas"
  | "Burgers & Wraps"
  | "Pasta"
  | "Fries & Drinks";

export interface SignatureItem {
  id: string;
  orderNumber: string;
  category: Exclude<MenuCategory, "All">;
  tag: string;
  name: string;
  subtitle: string;
  description: string;
  price: string | null;
  priceNote?: string;
  image: string;
}

export interface DealOffer {
  id: string;
  name: string;
  price: string;
  tag: string;
  items: string[];
  accent: "red" | "yellow";
  cutoutImage: string;
}

export const TRAVELLING_PIZZA_IMAGE = "/images/cutouts/fajita-top.png";

export const SIGNATURE_CATEGORIES: MenuCategory[] = [
  "All",
  "Pizzas",
  "Burgers & Wraps",
  "Pasta",
  "Fries & Drinks",
];

export const SIGNATURE_ITEMS: SignatureItem[] = [
  {
    id: "chicken-fajita-pizza",
    orderNumber: "NO. 01",
    category: "Pizzas",
    tag: "SIGNATURE OVEN-BAKED",
    name: "Chicken Fajita Pizza",
    subtitle: "Melted Mozzarella & Bell Peppers",
    description:
      "Loaded with flavour, tender grilled fajita chicken, fresh bell peppers, olives, and stretchy cheesy goodness.",
    price: "Rs. 499",
    priceNote: "Small",
    image: "/images/cutouts/fajita-top.png",
  },
  {
    id: "zinger-burger",
    orderNumber: "NO. 02",
    category: "Burgers & Wraps",
    tag: "CRISPY GOLDEN FILLET",
    name: "Zinger Burger",
    subtitle: "Crunchy Chicken & Cheddar Slice",
    description:
      "Crispy golden fried chicken breast, fresh lettuce, melted cheese, and signature sauce in a toasted sesame bun.",
    price: "Rs. 249",
    image: "/images/cutouts/zinger.png",
  },
  {
    id: "chicken-tikka-pizza",
    orderNumber: "NO. 03",
    category: "Pizzas",
    tag: "DESI SMOKE FAVOURITE",
    name: "Chicken Tikka Pizza",
    subtitle: "Tandoori Tikka & Crisp Onions",
    description:
      "Smoky char-spiced chicken tikka chunks layered over rich pizza sauce, mozzarella cheese, and zesty onions.",
    price: null,
    priceNote: "House Special",
    image: "/images/cutouts/tikka-pizza.png",
  },
  {
    id: "crown-crust-pizza",
    orderNumber: "NO. 04",
    category: "Pizzas",
    tag: "ROYAL STUFFED CRUST",
    name: "Crown Crust Pizza",
    subtitle: "Cheese-Stuffed Crown Pockets",
    description:
      "Our showstopper royal crown crust filled with creamy cheese pockets, loaded chicken toppings, olives, and jalapenos.",
    price: null,
    priceNote: "Chef's Signature",
    image: "/images/cutouts/crown-pizza.png",
  },
  {
    id: "chicken-shawarma",
    orderNumber: "NO. 05",
    category: "Burgers & Wraps",
    tag: "FRESH GRILLED WRAP",
    name: "Chicken Shawarma",
    subtitle: "Toasted Pita & Garlic Mayo",
    description:
      "Tender spiced chicken strips wrapped warm in soft toasted pita with crisp veggies and signature garlic sauce.",
    price: null,
    priceNote: "Freshly Rolled",
    image: "/images/cutouts/shawarma.png",
  },
  {
    id: "creamy-alfredo-pasta",
    orderNumber: "NO. 06",
    category: "Pasta",
    tag: "VELVET WHITE SAUCE",
    name: "Creamy Alfredo Pasta",
    subtitle: "Fettuccine & Grilled Chicken",
    description:
      "Silky cheese alfredo sauce tossed with tender pasta ribbons, seasoned grilled chicken slices, and aromatic herbs.",
    price: null,
    priceNote: "Kitchen Classic",
    image: "/images/cutouts/pasta.png",
  },
  {
    id: "loaded-cheese-fries",
    orderNumber: "NO. 07",
    category: "Fries & Drinks",
    tag: "GOLDEN & CHEESY",
    name: "Plain & Loaded Fries",
    subtitle: "Plain Fries Rs. 199 (Medium) • Loaded Option",
    description:
      "Crispy golden fries freshly prepared hot for your cravings — enjoy classic salted Plain Fries or rich cheddar-drizzled Loaded Fries.",
    price: "Rs. 199",
    priceNote: "Plain Medium",
    image: "/images/cutouts/cheese-fries.png",
  },
  {
    id: "refreshing-cold-drink",
    orderNumber: "NO. 08",
    category: "Fries & Drinks",
    tag: "ICE-CHILLED FIZZ",
    name: "Refreshing Cold Drink",
    subtitle: "Served Ice Cold",
    description:
      "The perfect ice-chilled fizzy companion to pair with your favourite hot pizza or crispy zinger.",
    price: null,
    priceNote: "Chilled Beverage",
    image: "/images/cutouts/cold-drink.png",
  },
];

export const PROMOTIONAL_DEALS: DealOffer[] = [
  {
    id: "student-deal",
    name: "Student Deal",
    price: "Rs. 649",
    tag: "Grand Opening Special",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Regular Drink"],
    accent: "yellow",
    cutoutImage: "/images/cutouts/zinger.png",
  },
  {
    id: "family-deal",
    name: "Family Deal",
    price: "Rs. 2,499",
    tag: "Grand Opening Feast",
    items: ["2 Large Pizzas", "1.5 Liter Drink"],
    accent: "red",
    cutoutImage: "/images/cutouts/crown-pizza.png",
  },
];
