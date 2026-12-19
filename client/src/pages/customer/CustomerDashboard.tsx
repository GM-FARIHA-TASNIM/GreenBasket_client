import { Link } from "react-router-dom";
import {
  Package,
  ShoppingBag,
  Truck,
  Clock,
  ArrowRight,
  ShoppingCart,
  UserRound,
  MapPin,
} from "lucide-react";

const stats = [
  {
    title: "Total Orders",
    value: "12",
    icon: Package,
    description: "All your placed orders",
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Pending Orders",
    value: "02",
    icon: Clock,
    description: "Waiting for processing",
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "Delivered Orders",
    value: "08",
    icon: Truck,
    description: "Successfully delivered",
    color: "bg-green-50 text-green-600",
  },
  {
    title: "Total Spent",
    value: "৳4,850",
    icon: ShoppingBag,
    description: "Your total purchase amount",
    color: "bg-purple-50 text-purple-600",
  },
];

const recentOrders = [
  {
    id: "GB-1001",
    date: "18 Dec 2026",
    items: 3,
    amount: 650,
    status: "Delivered",
  },
  {
    id: "GB-1002",
    date: "19 Dec 2026",
    items: 2,
    amount: 420,
    status: "Processing",
  },
  {
    id: "GB-1003",
    date: "20 Dec 2026",
    items: 4,
    amount: 890,
    status: "Pending",
  },
];

const CustomerDashboard = () => {
  return (
    <section className="min-h-screen bg-gray-50 px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Welcome */}
        <div className="flex flex-col justify-between gap-5 rounded-3xl bg-brand p-7 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-sm font-medium text-green-100">
              Customer Dashboard
            </p>

            <h1 className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
              Welcome Back!
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-green-50">
              Manage your grocery orders, track deliveries and keep your account
              information up to date.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-brand transition hover:bg-brand-light"
          >
            <ShoppingCart size={19} />
            Shop Now
          </Link>
        </div>

        {/* Statistics */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <article
                key={stat.title}
                className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      {stat.title}
                    </p>

                    <h2 className="mt-3 font-heading text-3xl font-extrabold text-brand-dark">
                      {stat.value}
                    </h2>
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                  >
                    <Icon size={24} />
                  </div>
                </div>

                <p className="mt-4 text-xs text-gray-400">{stat.description}</p>
              </article>
            );
          })}
        </div>

        {/* Recent Orders */}
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-xl font-bold text-brand-dark">
                Recent Orders
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Keep track of your latest grocery purchases.
              </p>
            </div>

            <Link
              to="/dashboard/orders"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand hover:text-brand-dark"
            >
              View All
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-width: 650px; text-left">
              <thead>
                <tr className="border-b border-gray-100 text-xs uppercase tracking-wide text-gray-400">
                  <th className="px-4 py-4 font-semibold">Order ID</th>
                  <th className="px-4 py-4 font-semibold">Date</th>
                  <th className="px-4 py-4 font-semibold">Items</th>
                  <th className="px-4 py-4 font-semibold">Amount</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-gray-50 last:border-0"
                  >
                    <td className="px-4 py-5 text-sm font-bold text-brand-dark">
                      {order.id}
                    </td>

                    <td className="px-4 py-5 text-sm text-gray-500">
                      {order.date}
                    </td>

                    <td className="px-4 py-5 text-sm text-gray-600">
                      {order.items} items
                    </td>

                    <td className="px-4 py-5 text-sm font-bold text-brand-dark">
                      ৳{order.amount}
                    </td>

                    <td className="px-4 py-5">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                          order.status === "Delivered"
                            ? "bg-green-50 text-green-700"
                            : order.status === "Processing"
                              ? "bg-blue-50 text-blue-700"
                              : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs text-gray-400">
            Sample order information for frontend preview.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          <Link
            to="/dashboard/orders"
            className="group rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <Package size={27} className="text-brand" />

            <h3 className="mt-4 font-heading text-lg font-bold text-brand-dark">
              My Orders
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              View your order history and track deliveries.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand">
              View Orders
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-1"
              />
            </span>
          </Link>

          <Link
            to="/dashboard/profile"
            className="group rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <UserRound size={27} className="text-brand" />

            <h3 className="mt-4 font-heading text-lg font-bold text-brand-dark">
              My Profile
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Manage your personal information and account details.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand">
              Edit Profile
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-1"
              />
            </span>
          </Link>

          <Link
            to="/shop"
            className="group rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <MapPin size={27} className="text-brand" />

            <h3 className="mt-4 font-heading text-lg font-bold text-brand-dark">
              Explore Products
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Discover fresh groceries and special offers.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand">
              Start Shopping
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-1"
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CustomerDashboard;
