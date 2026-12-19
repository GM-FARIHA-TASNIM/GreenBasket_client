import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Package, ArrowRight, ShoppingBag } from "lucide-react";
import { customerOrders } from "../../data/customerOrders";

const MyOrders = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredOrders = useMemo(() => {
    return customerOrders.filter((order) => {
      const matchesSearch = order.id
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter = filter === "All" || order.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  const statusStyle = (status: string) => {
    switch (status) {
      case "Delivered":
        return "bg-green-50 text-green-700";
      case "Processing":
      case "Shipped":
        return "bg-blue-50 text-blue-700";
      case "Cancelled":
        return "bg-red-50 text-red-700";
      default:
        return "bg-amber-50 text-amber-700";
    }
  };

  return (
    <section>
      <div className="mb-7">
        <p className="text-sm font-semibold text-brand">My Account</p>
        <h1 className="mt-1 font-heading text-3xl font-extrabold text-brand-dark">
          My Orders
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          View your purchases and follow their delivery status.
        </p>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total Orders", value: customerOrders.length },
          {
            label: "Delivered",
            value: customerOrders.filter((o) => o.status === "Delivered")
              .length,
          },
          {
            label: "In Progress",
            value: customerOrders.filter((o) =>
              ["Pending", "Processing", "Shipped"].includes(o.status),
            ).length,
          },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className="mt-2 font-heading text-3xl font-extrabold text-brand-dark">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-heading text-xl font-bold text-brand-dark">
            Order History
          </h2>

          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order ID..."
              className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand sm:w-56"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            "All",
            "Pending",
            "Processing",
            "Shipped",
            "Delivered",
            "Cancelled",
          ].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                filter === status
                  ? "bg-brand text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-brand-light hover:text-brand"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {filteredOrders.length > 0 ? (
          <div className="mt-6 space-y-4">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-xl border border-gray-100 p-4 transition hover:border-green-200 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand">
                      <Package size={22} />
                    </div>
                    <div>
                      <p className="font-bold text-brand-dark">{order.id}</p>
                      <p className="mt-1 text-xs text-gray-400">{order.date}</p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${statusStyle(order.status)}`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-gray-100 pt-4 sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-gray-400">Items</p>
                    <p className="mt-1 text-sm font-semibold text-gray-700">
                      {order.items.length} products
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Total Amount</p>
                    <p className="mt-1 text-sm font-bold text-brand-dark">
                      ৳{order.total}
                    </p>
                  </div>
                  <div className="col-span-2 sm:col-span-1 sm:text-right">
                    <Link
                      to={`/dashboard/orders/${order.id}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-brand hover:text-brand-dark"
                    >
                      Order Details <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-14 text-center">
            <ShoppingBag className="mx-auto text-gray-300" size={42} />
            <h3 className="mt-4 font-bold text-gray-700">No orders found</h3>
            <p className="mt-2 text-sm text-gray-400">
              Try another search or status filter.
            </p>
          </div>
        )}
      </div>
      <p className="mt-4 text-xs text-gray-400">
        Demo order records are shown until backend integration.
      </p>
    </section>
  );
};

export default MyOrders;
