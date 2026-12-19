import { ArrowRight, Heart, ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Fresh Red Apples",
    category: "Fresh Fruits",
    price: 180,
    oldPrice: 220,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&auto=format&fit=crop&q=80",
    badge: "15% OFF",
  },
  {
    id: 2,
    name: "Organic Broccoli",
    category: "Vegetables",
    price: 90,
    oldPrice: 110,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600&auto=format&fit=crop&q=80",
    badge: "BEST SELLER",
  },
  {
    id: 3,
    name: "Fresh Whole Milk",
    category: "Dairy Products",
    price: 85,
    oldPrice: 95,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&auto=format&fit=crop&q=80",
    badge: "NEW",
  },
  {
    id: 4,
    name: "Fresh Strawberries",
    category: "Fresh Fruits",
    price: 250,
    oldPrice: 300,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&auto=format&fit=crop&q=80",
    badge: "17% OFF",
  },
];

const FeaturedProducts = () => {
  return (
    <section className="bg-brand-light/50 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand">
              Handpicked for You
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
              Featured Products
            </h2>
            <p className="mt-3 text-gray-500">
              Discover our popular picks for your everyday needs.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 font-bold text-brand hover:text-brand-dark"
          >
            View All Products <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <span className="absolute left-3 top-3 rounded-md bg-brand px-3 py-1.5 text-xs font-bold text-white">
                  {product.badge}
                </span>

                <button
                  aria-label={`Add ${product.name} to wishlist`}
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-600 shadow transition hover:bg-red-50 hover:text-red-500"
                >
                  <Heart size={18} />
                </button>
              </div>

              <div className="p-5">
                <p className="text-xs font-medium text-brand">
                  {product.category}
                </p>

                <h3 className="mt-2 font-heading text-lg font-bold text-gray-800">
                  {product.name}
                </h3>

                <div className="mt-3 flex items-center gap-1 text-sm text-yellow-500">
                  <Star size={16} fill="currentColor" />
                  <span className="font-semibold">{product.rating}</span>
                  <span className="text-gray-400">(Customer rating)</span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-extrabold text-brand-dark">
                      ৳{product.price}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      ৳{product.oldPrice}
                    </span>
                  </div>

                  <button
                    aria-label={`Add ${product.name} to cart`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand transition hover:bg-brand hover:text-white"
                  >
                    <ShoppingCart size={19} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
