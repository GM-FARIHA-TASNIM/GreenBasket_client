export type CustomerOrder = {
  id: string;
  date: string;
  items: {
    name: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  status: "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
  paymentMethod: string;
  address: string;
};

export const customerOrders: CustomerOrder[] = [
  {
    id: "GB-1001",
    date: "18 Dec 2026",
    items: [
      { name: "Fresh Apples", quantity: 2, price: 180 },
      { name: "Organic Milk", quantity: 1, price: 90 },
      { name: "Fresh Carrots", quantity: 2, price: 100 },
    ],
    total: 650,
    status: "Delivered",
    paymentMethod: "Cash on Delivery",
    address: "Cumilla, Bangladesh",
  },
  {
    id: "GB-1002",
    date: "19 Dec 2026",
    items: [
      { name: "Fresh Bananas", quantity: 2, price: 120 },
      { name: "Farm Eggs", quantity: 1, price: 300 },
    ],
    total: 420,
    status: "Processing",
    paymentMethod: "Cash on Delivery",
    address: "Cumilla, Bangladesh",
  },
  {
    id: "GB-1003",
    date: "20 Dec 2026",
    items: [
      { name: "Fresh Tomatoes", quantity: 2, price: 140 },
      { name: "Potatoes", quantity: 2, price: 80 },
      { name: "Orange Juice", quantity: 1, price: 250 },
    ],
    total: 890,
    status: "Pending",
    paymentMethod: "Online Payment",
    address: "Cumilla, Bangladesh",
  },
];
