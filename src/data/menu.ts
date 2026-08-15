export type MenuCategory = "Coffee" | "Cold Drinks" | "Waffles" | "Sandwiches" | "Desserts";

export type MenuItem = {
  name: string;
  category: MenuCategory;
  description: string;
  price: string;
  tag?: "Bestseller" | "New" | "Vegetarian";
  image: string;
  alt: string;
};

export const categories: MenuCategory[] = [
  "Coffee",
  "Cold Drinks",
  "Waffles",
  "Sandwiches",
  "Desserts"
];

export const menuItems: MenuItem[] = [
  {
    name: "Classic Cappuccino",
    category: "Coffee",
    description: "Balanced espresso, steamed milk and a cloud of fine foam.",
    price: "₹169",
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=720&q=82",
    alt: "Cappuccino in a ceramic cup with latte art"
  },
  {
    name: "Cafe Latte",
    category: "Coffee",
    description: "Smooth espresso with creamy milk for an easy daily favourite.",
    price: "₹179",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=720&q=82",
    alt: "Cafe latte served on a wooden table"
  },
  {
    name: "Hazelnut Mocha",
    category: "Coffee",
    description: "Chocolate-rich mocha finished with warm hazelnut notes.",
    price: "₹209",
    tag: "New",
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=720&q=82",
    alt: "Mocha coffee topped with chocolate"
  },
  {
    name: "Spanish Latte",
    category: "Coffee",
    description: "Silky espresso, milk and a mellow caramel sweetness.",
    price: "₹219",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=720&q=82",
    alt: "Layered Spanish latte in a clear glass"
  },
  {
    name: "Iced Americano",
    category: "Cold Drinks",
    description: "Bright espresso over ice, crisp and refreshingly clean.",
    price: "₹169",
    tag: "Vegetarian",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=720&q=82",
    alt: "Iced coffee in a glass with cubes of ice"
  },
  {
    name: "Cold Coffee",
    category: "Cold Drinks",
    description: "Creamy, chilled and lightly sweet for Lucknow afternoons.",
    price: "₹199",
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1468730533502-216da872eab2?auto=format&fit=crop&w=720&q=82",
    alt: "Cold coffee in a tall glass"
  },
  {
    name: "Caramel Frappe",
    category: "Cold Drinks",
    description: "Blended coffee, caramel and a soft whipped finish.",
    price: "₹239",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=720&q=82",
    alt: "Caramel frappe with whipped cream"
  },
  {
    name: "Classic Belgian Waffle",
    category: "Waffles",
    description: "Golden waffle with butter, maple and a dusting of sugar.",
    price: "₹189",
    tag: "Vegetarian",
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=720&q=82",
    alt: "Belgian waffle with syrup"
  },
  {
    name: "Chocolate Overload",
    category: "Waffles",
    description: "Warm waffle layered with chocolate sauce and brownie crumbs.",
    price: "₹239",
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=720&q=82",
    alt: "Chocolate waffle dessert on a plate"
  },
  {
    name: "Biscoff Crunch Waffle",
    category: "Waffles",
    description: "Cookie butter, crisp crumbs and vanilla cream on a fresh waffle.",
    price: "₹259",
    tag: "New",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=720&q=82",
    alt: "Waffles with cream and crunchy toppings"
  },
  {
    name: "Grilled Veg Pesto",
    category: "Sandwiches",
    description: "Toasted sourdough, basil pesto and grilled seasonal vegetables.",
    price: "₹229",
    tag: "Vegetarian",
    image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=720&q=82",
    alt: "Grilled vegetable sandwich cut in half"
  },
  {
    name: "Paneer Tikka Melt",
    category: "Sandwiches",
    description: "Spiced paneer, peppers and cheese in a crisp grilled sandwich.",
    price: "₹249",
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&w=720&q=82",
    alt: "Toasted sandwich served with greens"
  },
  {
    name: "Baked Cheesecake",
    category: "Desserts",
    description: "Creamy baked cheesecake with a berry finish.",
    price: "₹249",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=720&q=82",
    alt: "Slice of baked cheesecake with berries"
  },
  {
    name: "Chocolate Brownie",
    category: "Desserts",
    description: "Dense cocoa brownie served warm with a soft centre.",
    price: "₹189",
    tag: "Vegetarian",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=720&q=82",
    alt: "Chocolate brownie squares on parchment"
  },
  {
    name: "Tiramisu Cup",
    category: "Desserts",
    description: "Coffee-soaked layers, mascarpone cream and cocoa dust.",
    price: "₹229",
    tag: "New",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=720&q=82",
    alt: "Tiramisu dessert cup dusted with cocoa"
  }
];

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=82",
    alt: "Warm cafe counter with coffee equipment"
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=82",
    alt: "Fresh coffee being poured at a cafe table"
  },
  {
    src: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=82",
    alt: "Dessert plate with berries and cream"
  },
  {
    src: "https://images.unsplash.com/photo-1513442542250-854d436a73f2?auto=format&fit=crop&w=900&q=82",
    alt: "Cafe table with drinks and food"
  },
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=82",
    alt: "Comfortable cafe interior seating"
  },
  {
    src: "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?auto=format&fit=crop&w=900&q=82",
    alt: "Waffles served with fruit and coffee"
  }
];
