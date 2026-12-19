import { useMemo, useState } from "react";
import {
  Package,
  ShoppingBag,
  AlertTriangle,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Store,
  Truck,
  TrendingUp,
  CircleDollarSign,
  CheckCircle2,
  Clock,
} from "lucide-react";
import toast from "react-hot-toast";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
};

type Order = {
  id: string;
  customer: string;
  date: string;
  total: number;
  status: "Pending" | "Processing" | "Shipped" | "Delivered";
};

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Fresh Red Apples",
    category: "Fruits",
    price: 220,
    stock: 35,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200",
  },
  {
    id: 2,
    name: "Organic Bananas",
    category: "Fruits",
    price: 120,
    stock: 8,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=200",
  },
  {
    id: 3,
    name: "Fresh Broccoli",
    category: "Vegetables",
    price: 90,
    stock: 24,
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=200",
  },
  {
    id: 4,
    name: "Fresh Milk",
    category: "Dairy",
    price: 85,
    stock: 5,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200",
  },
  {
    id: 5,
    name: "Farm Fresh Eggs",
    category: "Dairy",
    price: 150,
    stock: 42,
    image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=200",
  },
];

const initialOrders: Order[] = [
  {
    id: "GB-1001",
    customer: "Rahim Ahmed",
    date: "Dec 19, 2026",
    total: 850,
    status: "Pending",
  },
  {
    id: "GB-1002",
    customer: "Nusrat Jahan",
    date: "Dec 19, 2026",
    total: 1250,
    status: "Processing",
  },
  {
    id: "GB-1003",
    customer: "Tanvir Hasan",
    date: "Dec 18, 2026",
    total: 620,
    status: "Shipped",
  },
  {
    id: "GB-1004",
    customer: "Sadia Islam",
    date: "Dec 18, 2026",
    total: 980,
    status: "Delivered",
  },
];

const emptyForm = {
  name: "",
  category: "Fruits",
  price: "",
  stock: "",
  image: "",
};

const StoreManagerDashboard = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0,
  );

  const lowStockCount = products.filter((product) => product.stock < 10).length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending",
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered",
  ).length;

  const totalRevenue = orders
    .filter((order) => order.status === "Delivered")
    .reduce((total, order) => total + order.total, 0);

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (product: Product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      image: product.image,
    });
    setShowForm(true);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const price = Number(form.price);
    const stock = Number(form.stock);

    if (
      !form.name.trim() ||
      !form.category ||
      !Number.isFinite(price) ||
      !Number.isFinite(stock) ||
      price <= 0 ||
      stock < 0
    ) {
      toast.error("Please enter valid product information.");
      return;
    }

    if (editingId !== null) {
      setProducts((previous) =>
        previous.map((product) =>
          product.id === editingId
            ? {
                ...product,
                name: form.name.trim(),
                category: form.category,
                price,
                stock,
                image:
                  form.image.trim() ||
                  "https://images.unsplash.com/photo-1542838132-92c53300491e?w=200",
              }
            : product,
        ),
      );

      toast.success("Product updated successfully!");
    } else {
      const newProduct: Product = {
        id: Date.now(),
        name: form.name.trim(),
        category: form.category,
        price,
        stock,
        image:
          form.image.trim() ||
          "https://images.unsplash.com/photo-1542838132-92c53300491e?w=200",
      };

      setProducts((previous) => [newProduct, ...previous]);
      toast.success("Product added successfully!");
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmed) return;

    setProducts((previous) => previous.filter((product) => product.id !== id));

    toast.success("Product deleted successfully!");
  };

  const updateOrderStatus = (orderId: string, status: Order["status"]) => {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === orderId ? { ...order, status } : order,
      ),
    );

    toast.success(`Order status changed to ${status}.`);
  };

  const statCards = [
    {
      title: "Total Products",
      value: products.length,
      icon: Package,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Stock",
      value: totalStock,
      icon: Store,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      icon: Clock,
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "Delivered Orders",
      value: deliveredOrders,
      icon: CheckCircle2,
      color: "bg-green-50 text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold text-brand">
              STORE MANAGEMENT
            </p>
            <h1 className="font-heading text-3xl font-bold text-gray-900">
              Store Manager Dashboard
            </h1>
            <p className="mt-2 text-gray-500">
              Manage your store products, inventory and customer orders.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
            <div className="rounded-lg bg-green-100 p-2 text-brand">
              <Store size={22} />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Fresh Mart</p>
              <p className="text-xs text-gray-500">Assigned Store</p>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{stat.title}</p>
                    <h2 className="mt-2 text-3xl font-bold text-gray-900">
                      {stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Revenue and Stock Alert */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-green-50 p-3 text-green-600">
                <CircleDollarSign size={25} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Delivered Order Revenue</p>
                <h2 className="text-2xl font-bold text-gray-900">
                  ৳{totalRevenue.toLocaleString("en-BD")}
                </h2>
              </div>
              <TrendingUp className="ml-auto text-green-600" size={24} />
            </div>
            <p className="mt-4 text-xs text-gray-400">
              Calculated from the sample delivered orders shown below.
            </p>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-orange-50 p-6">
            <div className="flex items-center gap-3">
              <AlertTriangle className="text-orange-600" size={25} />
              <div>
                <h3 className="font-bold text-gray-900">Low Stock Alert</h3>
                <p className="text-sm text-gray-600">
                  {lowStockCount} product(s) have less than 10 items in stock.
                </p>
              </div>
            </div>
            {lowStockCount > 0 && (
              <p className="mt-3 text-sm font-medium text-orange-700">
                Check your inventory and restock these products.
              </p>
            )}
          </div>
        </div>

        {/* Product Management */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-xl font-bold text-gray-900">
                Product Management
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Add, update and manage your store products.
              </p>
            </div>

            <button
              onClick={openAddForm}
              className="flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 font-semibold text-white transition hover:bg-brand-dark"
            >
              <Plus size={19} />
              Add Product
            </button>
          </div>

          {/* Search and Filter */}
          <div className="mb-5 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={19}
              />
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none transition focus:border-brand"
              />
            </div>

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-brand"
            >
              <option value="All">All Categories</option>
              <option value="Fruits">Fruits</option>
              <option value="Vegetables">Vegetables</option>
              <option value="Dairy">Dairy</option>
              <option value="Meat">Meat</option>
              <option value="Bakery">Bakery</option>
            </select>
          </div>

          {/* Products Table */}
          <div className="overflow-x-auto">
            <table className="w-full  min-width: 700px; text-left">
              <thead>
                <tr className="border-b border-gray-100 text-sm text-gray-500">
                  <th className="px-3 py-4 font-medium">Product</th>
                  <th className="px-3 py-4 font-medium">Category</th>
                  <th className="px-3 py-4 font-medium">Price</th>
                  <th className="px-3 py-4 font-medium">Stock</th>
                  <th className="px-3 py-4 font-medium">Status</th>
                  <th className="px-3 py-4 text-right font-medium">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-gray-50 transition hover:bg-gray-50"
                  >
                    <td className="px-3 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-12 w-12 rounded-lg bg-gray-100 object-cover"
                        />
                        <span className="font-semibold text-gray-800">
                          {product.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-3 py-4 text-sm text-gray-600">
                      {product.category}
                    </td>

                    <td className="px-3 py-4 font-semibold text-gray-800">
                      ৳{product.price}
                    </td>

                    <td className="px-3 py-4 text-gray-700">{product.stock}</td>

                    <td className="px-3 py-4">
                      {product.stock < 10 ? (
                        <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                          Low Stock
                        </span>
                      ) : (
                        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                          In Stock
                        </span>
                      )}
                    </td>

                    <td className="px-3 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openEditForm(product)}
                          title="Edit product"
                          className="rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(product.id)}
                          title="Delete product"
                          className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-3 py-12 text-center">
                      <Package
                        size={35}
                        className="mx-auto mb-3 text-gray-300"
                      />
                      <p className="font-semibold text-gray-700">
                        No products found
                      </p>
                      <p className="mt-1 text-sm text-gray-400">
                        Try another search or add a new product.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Order Management */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-brand">
              <ShoppingBag size={23} />
            </div>
            <div>
              <h2 className="font-heading text-xl font-bold text-gray-900">
                Order Management
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Review customer orders and update their delivery status.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full  min-width: 700px; text-left">
              <thead>
                <tr className="border-b border-gray-100 text-sm text-gray-500">
                  <th className="px-3 py-4 font-medium">Order ID</th>
                  <th className="px-3 py-4 font-medium">Customer</th>
                  <th className="px-3 py-4 font-medium">Date</th>
                  <th className="px-3 py-4 font-medium">Total</th>
                  <th className="px-3 py-4 font-medium">Status</th>
                  <th className="px-3 py-4 font-medium">Update Status</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-50">
                    <td className="px-3 py-4 font-semibold text-brand">
                      {order.id}
                    </td>

                    <td className="px-3 py-4 text-sm text-gray-700">
                      {order.customer}
                    </td>

                    <td className="px-3 py-4 text-sm text-gray-500">
                      {order.date}
                    </td>

                    <td className="px-3 py-4 font-semibold text-gray-800">
                      ৳{order.total}
                    </td>

                    <td className="px-3 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          order.status === "Delivered"
                            ? "bg-green-50 text-green-700"
                            : order.status === "Pending"
                              ? "bg-orange-50 text-orange-700"
                              : order.status === "Shipped"
                                ? "bg-blue-50 text-blue-700"
                                : "bg-purple-50 text-purple-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td className="px-3 py-4">
                      <div className="flex items-center gap-2">
                        <select
                          value={order.status}
                          onChange={(event) =>
                            updateOrderStatus(
                              order.id,
                              event.target.value as Order["status"],
                            )
                          }
                          className="rounded-lg border border-gray-200 px-2 py-2 text-sm outline-none focus:border-brand"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                        </select>

                        <Truck size={18} className="text-gray-400" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {orders.length === 0 && (
            <div className="py-12 text-center">
              <ShoppingBag size={35} className="mx-auto mb-3 text-gray-300" />
              <p className="font-semibold text-gray-700">No orders yet</p>
              <p className="mt-1 text-sm text-gray-400">
                New customer orders will appear here.
              </p>
            </div>
          )}
        </section>

        {/* Product Form Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
            <div className="my-8 w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="font-heading text-xl font-bold text-gray-900">
                    {editingId !== null ? "Edit Product" : "Add New Product"}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Enter the product information below.
                  </p>
                </div>

                <button
                  onClick={() => setShowForm(false)}
                  className="rounded-lg bg-gray-100 p-2 text-gray-600 hover:bg-gray-200"
                  aria-label="Close form"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Product Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(event) =>
                      setForm({ ...form, name: event.target.value })
                    }
                    placeholder="Enter product name"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(event) =>
                      setForm({ ...form, category: event.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-brand"
                  >
                    <option value="Fruits">Fruits</option>
                    <option value="Vegetables">Vegetables</option>
                    <option value="Dairy">Dairy</option>
                    <option value="Meat">Meat</option>
                    <option value="Bakery">Bakery</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Price (৳)
                    </label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={form.price}
                      onChange={(event) =>
                        setForm({ ...form, price: event.target.value })
                      }
                      placeholder="Price"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Stock Quantity
                    </label>
                    <input
                      type="number"
                      min="0"
                      required
                      value={form.stock}
                      onChange={(event) =>
                        setForm({ ...form, stock: event.target.value })
                      }
                      placeholder="Stock"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Product Image URL
                  </label>
                  <input
                    type="url"
                    value={form.image}
                    onChange={(event) =>
                      setForm({ ...form, image: event.target.value })
                    }
                    placeholder="https://example.com/image.jpg"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand"
                  />
                </div>

                <div className="flex gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 rounded-xl border border-gray-200 px-4 py-3 font-semibold text-gray-600 transition hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-brand px-4 py-3 font-semibold text-white transition hover:bg-brand-dark"
                  >
                    {editingId !== null ? "Save Changes" : "Add Product"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoreManagerDashboard;
