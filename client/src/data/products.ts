export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  unit: string;
  stock: number;
  description: string;
  badge?: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Fresh Red Apples",
    category: "Fruits",
    price: 180,
    oldPrice: 220,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=900",
    unit: "1 kg",
    stock: 25,
    description:
      "Fresh and juicy red apples, carefully selected for quality and taste.",
    badge: "20% OFF",
  },
  {
    id: 2,
    name: "Fresh Broccoli",
    category: "Vegetables",
    price: 90,
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=900",
    unit: "500 g",
    stock: 18,
    description:
      "Fresh green broccoli packed with nutrients for healthy meals.",
  },
  {
    id: 3,
    name: "Organic Milk",
    category: "Dairy",
    price: 85,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=900",
    unit: "1 liter",
    stock: 30,
    description: "Fresh milk for your daily nutrition and healthy lifestyle.",
  },
  {
    id: 4,
    name: "Fresh Bananas",
    category: "Fruits",
    price: 60,
    oldPrice: 75,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=900",
    unit: "1 dozen",
    stock: 20,
    description:
      "Naturally sweet bananas, a nutritious snack for the whole family.",
    badge: "20% OFF",
  },
  {
    id: 5,
    name: "Fresh Tomatoes",
    category: "Vegetables",
    price: 50,
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=900",
    unit: "500 g",
    stock: 15,
    description:
      "Fresh tomatoes ideal for salads, sauces and everyday cooking.",
  },
  {
    id: 6,
    name: "Farm Fresh Eggs",
    category: "Dairy",
    price: 140,
    image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=900",
    unit: "12 pieces",
    stock: 40,
    description: "Quality farm fresh eggs for nutritious breakfasts and meals.",
  },
  {
    id: 7,
    name: "Fresh Oranges",
    category: "Fruits",
    price: 160,
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=900",
    unit: "1 kg",
    stock: 22,
    description: "Sweet and refreshing oranges, perfect for fresh juice.",
  },
  {
    id: 8,
    name: "Fresh Carrots",
    category: "Vegetables",
    price: 70,
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=900",
    unit: "1 kg",
    stock: 28,
    description:
      "Fresh and crunchy carrots for salads, soups and everyday recipes.",
  },
];

export const categories = ["All", "Fruits", "Vegetables", "Dairy"];
