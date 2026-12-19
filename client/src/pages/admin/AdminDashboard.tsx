import { useMemo, useState } from "react";
import {
  Users,
  Store,
  Package,
  ShoppingBag,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const stats = [
  {
    title: "Total Customers",
    value: "1,248",
    change: "+12.5%",
    icon: Users,
    up: true,
  },
  {
    title: "Store Managers",
    value: "24",
    change: "+4.2%",
    icon: Store,
    up: true,
  },
  {
    title: "Total Products",
    value: "386",
    change: "+8.1%",
    icon: Package,
    up: true,
  },
  {
    title: "Total Orders",
    value: "2,540",
    change: "+15.8%",
    icon: ShoppingBag,
    up: true,
  },
  {
    title: "Total Revenue",
    value: "৳8,45,600",
    change: "+10.4%",
    icon: TrendingUp,
    up: true,
  },
  {
    title: "Pending Orders",
    value: "38",
    change: "-3.2%",
    icon: ShieldCheck,
    up: false,
  },
];

const revenueData = [
  { month: "Jul", revenue: 42000 },
  { month: "Aug", revenue: 56000 },
  { month: "Sep", revenue: 48000 },
  { month: "Oct", revenue: 72000 },
  { month: "Nov", revenue: 65000 },
  { month: "Dec", revenue: 89000 },
];

const initialManagers = [
  {
    id: 1,
    name: "Rahim Ahmed",
    email: "rahim@example.com",
    store: "Fresh Mart",
    active: true,
  },
  {
    id: 2,
    name: "Nusrat Jahan",
    email: "nusrat@example.com",
    store: "Daily Needs",
    active: true,
  },
  {
    id: 3,
    name: "Karim Hasan",
    email: "karim@example.com",
    store: "Green Grocery",
    active: false,
  },
  {
    id: 4,
    name: "Sadia Islam",
    email: "sadia@example.com",
    store: "Organic Corner",
    active: true,
  },
];

const transactions = [
  {
    id: "TX-1001",
    customer: "Ayesha Khan",
    date: "20 Dec 2026",
    amount: 1250,
    status: "Completed",
  },
  {
    id: "TX-1002",
    customer: "Tanvir Hasan",
    date: "20 Dec 2026",
    amount: 860,
    status: "Pending",
  },
  {
    id: "TX-1003",
    customer: "Nadia Rahman",
    date: "19 Dec 2026",
    amount: 2100,
    status: "Completed",
  },
  {
    id: "TX-1004",
    customer: "Sakib Ahmed",
    date: "18 Dec 2026",
    amount: 540,
    status: "Failed",
  },
];

const AdminDashboard = () => {
  const [managers, setManagers] = useState(initialManagers);
  const [filter, setFilter] = useState("All");

  const filteredTransactions = useMemo(
    () =>
      transactions.filter(
        (transaction) => filter === "All" || transaction.status === filter,
      ),
    [filter],
  );

  const toggleManager = (id: number) => {
    setManagers((current) =>
      current.map((manager) =>
        manager.id === id ? { ...manager, active: !manager.active } : manager,
      ),
    );
  };

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-9 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-brand">
              GREENBASKET CONTROL PANEL
            </p>
            <h1 className="mt-1 font-heading text-3xl font-extrabold text-brand-dark">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Monitor marketplace activity and manage your platform.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-700">
            <ShieldCheck size={17} /> Administrator
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <article
                key={stat.title}
                className="rounded-2xl bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand">
                    <Icon size={22} />
                  </div>
                  <span
                    className={`flex items-center gap-1 text-xs font-bold ${stat.up ? "text-green-600" : "text-red-500"}`}
                  >
                    {stat.up ? (
                      <ArrowUpRight size={15} />
                    ) : (
                      <ArrowDownRight size={15} />
                    )}
                    {stat.change}
                  </span>
                </div>
                <p className="mt-5 text-sm text-gray-500">{stat.title}</p>
                <h2 className="mt-1 font-heading text-2xl font-extrabold text-brand-dark">
                  {stat.value}
                </h2>
              </article>
            );
          })}
        </div>

        <div className="mt-7 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm lg:col-span-2 sm:p-7">
            <div className="mb-6">
              <h2 className="font-heading text-xl font-bold text-brand-dark">
                Revenue Overview
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Monthly revenue (demo figures)
              </p>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient
                      id="revenueFill"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#238636"
                        stopOpacity={0.25}
                      />
                      <stop offset="95%" stopColor="#238636" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip formatter={(value) => [`৳${value}`, "Revenue"]} />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#238636"
                    strokeWidth={3}
                    fill="url(#revenueFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="font-heading text-xl font-bold text-brand-dark">
              Order Summary
            </h2>
            <div className="mt-6 space-y-6">
              {[
                { label: "Delivered Orders", value: 1820, color: "bg-brand" },
                {
                  label: "Processing Orders",
                  value: 682,
                  color: "bg-blue-500",
                },
                { label: "Pending Orders", value: 38, color: "bg-amber-500" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-gray-500">{item.label}</span>
                    <span className="font-bold text-brand-dark">
                      {item.value}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${(item.value / 2540) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 rounded-2xl bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-5">
            <h2 className="font-heading text-xl font-bold text-brand-dark">
              Store Manager Management
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Review manager accounts and their access status.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-width: 650px; text-left">
              <thead>
                <tr className="border-b text-xs uppercase text-gray-400">
                  <th className="px-3 py-4">Manager</th>
                  <th className="px-3 py-4">Assigned Store</th>
                  <th className="px-3 py-4">Status</th>
                  <th className="px-3 py-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {managers.map((manager) => (
                  <tr
                    key={manager.id}
                    className="border-b border-gray-50 last:border-0"
                  >
                    <td className="px-3 py-4">
                      <p className="text-sm font-bold text-brand-dark">
                        {manager.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {manager.email}
                      </p>
                    </td>
                    <td className="px-3 py-4 text-sm text-gray-600">
                      {manager.store}
                    </td>
                    <td className="px-3 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-bold ${manager.active ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}
                      >
                        {manager.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-3 py-4">
                      <button
                        onClick={() => toggleManager(manager.id)}
                        className={`rounded-lg px-3 py-2 text-xs font-bold text-white ${manager.active ? "bg-red-500 hover:bg-red-600" : "bg-brand hover:bg-brand-dark"}`}
                      >
                        {manager.active ? "Deactivate" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-7 rounded-2xl bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-xl font-bold text-brand-dark">
                Recent Transactions
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Payment activity across the marketplace.
              </p>
            </div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand"
            >
              <option>All</option>
              <option>Completed</option>
              <option>Pending</option>
              <option>Failed</option>
            </select>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-width: 600px; text-left">
              <thead>
                <tr className="border-b text-xs uppercase text-gray-400">
                  <th className="px-3 py-4">Transaction</th>
                  <th className="px-3 py-4">Customer</th>
                  <th className="px-3 py-4">Date</th>
                  <th className="px-3 py-4">Amount</th>
                  <th className="px-3 py-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="border-b border-gray-50 last:border-0"
                  >
                    <td className="px-3 py-4 text-sm font-bold text-brand-dark">
                      {transaction.id}
                    </td>
                    <td className="px-3 py-4 text-sm text-gray-600">
                      {transaction.customer}
                    </td>
                    <td className="px-3 py-4 text-sm text-gray-500">
                      {transaction.date}
                    </td>
                    <td className="px-3 py-4 text-sm font-bold text-brand-dark">
                      ৳{transaction.amount}
                    </td>
                    <td className="px-3 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                          transaction.status === "Completed"
                            ? "bg-green-50 text-green-700"
                            : transaction.status === "Pending"
                              ? "bg-amber-50 text-amber-700"
                              : "bg-red-50 text-red-700"
                        }`}
                      >
                        {transaction.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {filteredTransactions.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-8 text-center text-sm text-gray-400"
                    >
                      No transactions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 text-xs text-gray-400">
          Dashboard statistics, manager records and transactions are sample
          frontend data.
        </p>
      </div>
    </section>
  );
};

export default AdminDashboard;
