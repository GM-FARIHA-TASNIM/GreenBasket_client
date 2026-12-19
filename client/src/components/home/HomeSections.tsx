import { motion } from "framer-motion";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Leaf,
  Headphones,
  ShoppingBag,
  PackageCheck,
  House,
} from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  {
    icon: Leaf,
    title: "100% Fresh Products",
    description: "Carefully selected fresh groceries for your family.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Get your essentials delivered right to your doorstep.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    description: "Shop confidently with secure payment options.",
  },
  {
    icon: Headphones,
    title: "Friendly Support",
    description: "Our team is here to help whenever you need us.",
  },
];

const steps = [
  {
    icon: ShoppingBag,
    title: "Choose Products",
    description: "Browse and select your favourite grocery items.",
  },
  {
    icon: PackageCheck,
    title: "Place Your Order",
    description: "Add products to your cart and complete checkout.",
  },
  {
    icon: House,
    title: "Enjoy Delivery",
    description: "Receive fresh groceries at your doorstep.",
  },
];

const HomeSections = () => {
  return (
    <>
      {/* Special Offers */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-brand-dark"
        >
          <div className="grid items-center md:grid-cols-2">
            <div className="relative z-10 p-8 sm:p-12 lg:p-16">
              <span className="rounded-full bg-accent px-4 py-2 text-xs font-extrabold tracking-wider text-brand-dark">
                LIMITED TIME OFFER
              </span>

              <h2 className="mt-7 font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                Fresh Deals for a
                <span className="text-accent"> Healthier You!</span>
              </h2>

              <p className="mt-5 max-w-md leading-7 text-white/75">
                Save more on your favourite grocery essentials. Explore our
                special offers and make every shopping trip worthwhile.
              </p>

              <Link
                to="/shop"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 font-bold text-brand-dark transition hover:bg-white"
              >
                Grab the Deals <ArrowRight size={18} />
              </Link>
            </div>

            <div className="h-72 md:h-full">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000&auto=format&fit=crop&q=85"
                alt="Fresh grocery collection"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-brand-light/40 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-brand">
              Why GreenBasket
            </p>

            <h2 className="mt-3 font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
              Shopping Made Better
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              We make everyday grocery shopping simple, convenient and
              enjoyable.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="rounded-2xl border border-gray-100 bg-white p-7 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-light text-brand">
                    <Icon size={30} strokeWidth={1.7} />
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-bold text-gray-800">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand">
            Simple Process
          </p>

          <h2 className="mt-3 font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
            How GreenBasket Works
          </h2>

          <p className="mt-4 text-gray-500">
            Your favourite groceries are just three steps away.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative text-center"
              >
                <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-light text-brand">
                  <Icon size={34} />
                  <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                    {index + 1}
                  </span>
                </div>

                <h3 className="mt-6 font-heading text-xl font-bold text-gray-800">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-gray-500">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-brand-dark px-6 py-16 text-center">
        <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
          Ready to Fill Your Basket?
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-white/75">
          Start exploring fresh groceries and make your everyday shopping easier
          with GreenBasket.
        </p>

        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-4 font-bold text-brand-dark transition hover:bg-white"
        >
          Start Shopping <ArrowRight size={19} />
        </Link>
      </section>
    </>
  );
};

export default HomeSections;
