import {
  Apple,
  Carrot,
  Milk,
  Beef,
  Croissant,
  Coffee,
  Fish,
  CookingPot,
} from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  { name: "Fruits", icon: Apple, color: "bg-orange-50 text-orange-600" },
  { name: "Vegetables", icon: Carrot, color: "bg-green-50 text-green-600" },
  { name: "Dairy", icon: Milk, color: "bg-blue-50 text-blue-600" },
  { name: "Meat", icon: Beef, color: "bg-red-50 text-red-600" },
  { name: "Bakery", icon: Croissant, color: "bg-yellow-50 text-yellow-700" },
  { name: "Beverages", icon: Coffee, color: "bg-purple-50 text-purple-600" },
  { name: "Seafood", icon: Fish, color: "bg-cyan-50 text-cyan-600" },
  { name: "Cooking", icon: CookingPot, color: "bg-pink-50 text-pink-600" },
];

const CategorySection = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-10 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-brand">
          Explore Categories
        </p>
        <h2 className="mt-3 font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
          Shop by Category
        </h2>
        <p className="mt-3 text-gray-500">
          Find everything you need in one convenient place.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              to="/shop"
              key={category.name}
              className="group flex flex-col items-center rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-brand/30 hover:shadow-lg"
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl ${category.color} transition group-hover:scale-110`}
              >
                <Icon size={29} strokeWidth={1.8} />
              </div>

              <span className="mt-4 text-sm font-bold text-gray-700 group-hover:text-brand">
                {category.name}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default CategorySection;
