import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  SlidersHorizontal,
  ArrowRight,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  unit: string;
  badge?: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Fresh Red Apples",
    category: "Fruits",
    price: 180,
    oldPrice: 220,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600",
    unit: "1 kg",
    badge: "20% OFF",
  },
  {
    id: 2,
    name: "Fresh Broccoli",
    category: "Vegetables",
    price: 90,
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600",
    unit: "500 g",
  },
  {
    id: 3,
    name: "Organic Milk",
    category: "Dairy",
    price: 85,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600",
    unit: "1 liter",
  },
  {
    id: 4,
    name: "Fresh Bananas",
    category: "Fruits",
    price: 60,
    oldPrice: 75,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600",
    unit: "1 dozen",
    badge: "20% OFF",
  },
  {
    id: 5,
    name: "Fresh Tomatoes",
    category: "Vegetables",
    price: 50,
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600",
    unit: "500 g",
  },
  {
    id: 6,
    name: "Farm Fresh Eggs",
    category: "Dairy",
    price: 140,
    image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=600",
    unit: "12 pieces",
  },
  {
    id: 7,
    name: "Fresh Oranges",
    category: "Fruits",
    price: 160,
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=600",
    unit: "1 kg",
  },
  {
    id: 8,
    name: "Fresh Carrots",
    category: "Vegetables",
    price: 70,
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=600",
    unit: "1 kg",
  },
];

const categories = ["All", "Fruits", "Vegetables", "Dairy"];

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Shop Hero Section */}
      <section className="bg-brand-light px-6 py-16">
        <div className="mx-auto max-w-7xl text-center">
          <span className="font-bold tracking-widest text-brand">
            GREENBASKET MARKETPLACE
          </span>

          <h1 className="mt-4 font-heading text-4xl font-extrabold text-brand-dark sm:text-5xl">
            Fresh Products, Better Living
          </h1>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            Explore fresh fruits, vegetables and everyday grocery essentials
            delivered straight to your doorstep.
          </p>

          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark"
          >
            Back to Home <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Products Section */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        {/* Heading and Search */}
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-heading text-2xl font-bold text-brand-dark">
              Explore Our Products
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Find fresh and quality products for your daily needs.
            </p>
          </div>

          <div className="relative w-full md:max-w-sm">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search grocery products..."
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-brand"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="mr-1 flex items-center gap-2 text-sm font-semibold text-gray-600">
            <SlidersHorizontal size={17} />
            Categories:
          </span>

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                selectedCategory === category
                  ? "bg-brand text-white"
                  : "bg-white text-gray-600 hover:bg-brand-light hover:text-brand"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Count */}
        <div className="mt-8 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-bold text-brand-dark">
              {filteredProducts.length}
            </span>{" "}
            products
          </p>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Product Image */}
                <div className="relative overflow-hidden bg-gray-100">
                  <Link to={`/product/${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </Link>

                  {product.badge && (
                    <span className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1.5 text-xs font-bold text-white">
                      {product.badge}
                    </span>
                  )}
                </div>

                {/* Product Information */}
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                    {product.category}
                  </p>

                  <h3 className="mt-2 font-heading text-lg font-bold text-brand-dark transition hover:text-brand">
                    <Link to={`/product/${product.id}`}>{product.name}</Link>
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">{product.unit}</p>

                  {/* Price and Cart */}
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xl font-extrabold text-brand-dark">
                        ৳{product.price}
                      </span>

                      {product.oldPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          ৳{product.oldPrice}
                        </span>
                      )}
                    </div>

                    <Link
                      to={`/product/${product.id}`}
                      aria-label={`View ${product.name} details`}
                      title="View product details"
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand transition hover:bg-brand hover:text-white"
                    >
                      <ShoppingCart size={19} />
                    </Link>
                  </div>

                  <Link
                    to={`/product/${product.id}`}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-brand px-4 py-2.5 text-sm font-bold text-brand transition hover:bg-brand hover:text-white"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="mt-10 rounded-2xl bg-white px-6 py-16 text-center">
            <Search className="mx-auto text-gray-300" size={42} />

            <h3 className="mt-4 text-xl font-bold text-brand-dark">
              No Products Found
            </h3>

            <p className="mt-2 text-gray-500">
              Try another search term or select a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}
              className="mt-5 rounded-xl bg-brand px-5 py-3 font-semibold text-white transition hover:bg-brand-dark"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Shop;
