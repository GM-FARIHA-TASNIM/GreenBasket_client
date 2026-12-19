import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingCart,
  CheckCircle,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import toast from "react-hot-toast";
import type { Product } from "../../data/products";

const products: Product[] = [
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
      "Enjoy fresh and juicy red apples, carefully selected for quality and taste. A healthy choice for your everyday diet.",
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
      "Fresh green broccoli packed with nutrients. Perfect for healthy meals, salads and everyday cooking.",
  },
  {
    id: 3,
    name: "Organic Milk",
    category: "Dairy",
    price: 85,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=900",
    unit: "1 liter",
    stock: 30,
    description:
      "Fresh milk for your daily nutrition. Enjoy it with breakfast, tea, coffee or your favourite recipes.",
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
      "Naturally sweet and fresh bananas, a convenient and nutritious snack for the whole family.",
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
      "Fresh tomatoes selected for their rich flavour. Ideal for salads, sauces and everyday cooking.",
  },
  {
    id: 6,
    name: "Farm Fresh Eggs",
    category: "Dairy",
    price: 140,
    image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=900",
    unit: "12 pieces",
    stock: 40,
    description:
      "Quality farm fresh eggs for a nutritious breakfast and delicious homemade meals.",
  },
  {
    id: 7,
    name: "Fresh Oranges",
    category: "Fruits",
    price: 160,
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=900",
    unit: "1 kg",
    stock: 22,
    description:
      "Sweet and refreshing oranges, perfect for enjoying fresh or making delicious juice.",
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
      "Fresh and crunchy carrots, a versatile vegetable for salads, soups and everyday recipes.",
  },
];

const ProductDetails = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="font-heading text-4xl font-bold text-brand-dark">
          Product Not Found
        </h1>

        <p className="mt-3 text-gray-500">
          Sorry, this product is not available.
        </p>

        <Link
          to="/shop"
          className="mt-6 rounded-xl bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
        >
          Back to Shop
        </Link>
      </section>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/shop"
          className="mb-8 inline-flex items-center gap-2 font-semibold text-brand transition hover:text-brand-dark"
        >
          <ArrowLeft size={18} />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 gap-10 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
          <div className="overflow-hidden rounded-2xl bg-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="h-96 w-full rounded-2xl object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <span className="w-fit rounded-full bg-brand-light px-4 py-2 text-sm font-bold text-brand">
              {product.category}
            </span>

            <h1 className="mt-5 font-heading text-3xl font-extrabold text-brand-dark sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-3 text-gray-500">Unit: {product.unit}</p>

            <div className="mt-5 flex items-center gap-3">
              <span className="text-3xl font-extrabold text-brand-dark">
                ৳{product.price}
              </span>

              {product.oldPrice && (
                <span className="text-lg text-gray-400 line-through">
                  ৳{product.oldPrice}
                </span>
              )}

              {product.oldPrice && (
                <span className="rounded-full bg-red-50 px-3 py-1 text-sm font-bold text-red-500">
                  SALE
                </span>
              )}
            </div>

            <div className="mt-6 border-t border-gray-100 pt-6">
              <h2 className="font-heading text-lg font-bold text-brand-dark">
                Product Description
              </h2>

              <p className="mt-3 leading-7 text-gray-600">
                {product.description}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-green-700">
              <CheckCircle size={18} />

              {product.stock > 0
                ? `${product.stock} items available in stock`
                : "Currently out of stock"}
            </div>

            <div className="mt-7">
              <p className="mb-3 font-semibold text-brand-dark">
                Select Quantity
              </p>

              <div className="flex w-fit items-center gap-5 rounded-xl border border-gray-200 p-2">
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => Math.max(1, current - 1))
                  }
                  disabled={quantity <= 1}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-brand-dark disabled:opacity-40"
                  aria-label="Decrease quantity"
                >
                  <Minus size={17} />
                </button>

                <span className="min-w-6 text-center font-bold">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) =>
                      Math.min(product.stock, current + 1),
                    )
                  }
                  disabled={quantity >= product.stock}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-light text-brand disabled:opacity-40"
                  aria-label="Increase quantity"
                >
                  <Plus size={17} />
                </button>
              </div>
            </div>

            <div className="mt-7 rounded-xl bg-brand-light p-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-600">Total Price</span>

                <span className="text-2xl font-extrabold text-brand-dark">
                  ৳{product.price * quantity}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-brand px-6 py-4 font-bold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
