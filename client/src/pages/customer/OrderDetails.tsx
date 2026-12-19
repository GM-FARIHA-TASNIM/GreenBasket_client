import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Package,
  MapPin,
  CreditCard,
  CheckCircle2,
  Clock,
  Truck,
} from "lucide-react";
import { customerOrders } from "../../data/customerOrders";

const OrderDetails = () => {
  const { id } = useParams();
  const order = customerOrders.find((item) => item.id === id);

  if (!order) {
    return (
      <div className="rounded-2xl bg-white px-5 py-16 text-center shadow-sm">
        <Package size={42} className="mx-auto text-gray-300" />
        <h2 className="mt-4 text-xl font-bold text-brand-dark">
          Order Not Found
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          This order does not exist in the demo order list.
        </p>
        <Link
          to="/dashboard/orders"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white"
        >
          <ArrowLeft size={17} /> Back to Orders
        </Link>
      </div>
    );
  }

  const steps = [
    { name: "Order Placed", icon: CheckCircle2, done: true },
    {
      name: "Processing",
      icon: Package,
      done: ["Processing", "Shipped", "Delivered"].includes(order.status),
    },
    {
      name: "Shipped",
      icon: Truck,
      done: ["Shipped", "Delivered"].includes(order.status),
    },
    {
      name: "Delivered",
      icon: CheckCircle2,
      done: order.status === "Delivered",
    },
  ];

  return (
    <section>
      <Link
        to="/dashboard/orders"
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-brand"
      >
        <ArrowLeft size={17} /> Back to Orders
      </Link>

      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-brand">Order Information</p>
          <h1 className="mt-1 font-heading text-3xl font-extrabold text-brand-dark">
            {order.id}
          </h1>
          <p className="mt-2 text-sm text-gray-500">Placed on {order.date}</p>
        </div>
        <span className="rounded-full bg-brand-light px-4 py-2 text-sm font-bold text-brand">
          {order.status}
        </span>
      </div>

      {order.status === "Cancelled" ? (
        <div className="rounded-xl bg-red-50 p-5 text-sm font-semibold text-red-700">
          This order has been cancelled.
        </div>
      ) : (
        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Order Tracking
          </h2>
          <div className="mt-7 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.name} className="text-center">
                  <div
                    className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${
                      step.done
                        ? "bg-brand text-white"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    <Icon size={22} />
                  </div>
                  <p
                    className={`mt-3 text-xs font-bold sm:text-sm ${step.done ? "text-brand-dark" : "text-gray-400"}`}
                  >
                    {step.name}
                  </p>
                </div>
              );
            })}
          </div>
          {order.status === "Pending" && (
            <p className="mt-6 flex items-center gap-2 text-sm text-amber-700">
              <Clock size={17} /> Your order is waiting for confirmation.
            </p>
          )}
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="font-heading text-lg font-bold text-brand-dark">
              Ordered Products
            </h2>
            <div className="mt-5 space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-semibold text-gray-800">{item.name}</p>
                    <p className="mt-1 text-xs text-gray-400">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                  <p className="font-bold text-brand-dark">
                    ৳{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-brand-dark">
              <MapPin size={20} className="text-brand" />
              Delivery Address
            </h2>
            <p className="mt-3 text-sm text-gray-600">{order.address}</p>
          </div>
        </div>

        <div className="h-fit rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Payment Summary
          </h2>
          <div className="mt-5 flex items-center gap-3 text-sm text-gray-600">
            <CreditCard size={19} className="text-brand" />
            {order.paymentMethod}
          </div>
          <div className="mt-5 flex justify-between border-t border-gray-100 pt-5 text-sm">
            <span className="text-gray-500">Order Total</span>
            <span className="font-bold text-brand-dark">৳{order.total}</span>
          </div>
          <p className="mt-4 text-xs leading-5 text-gray-400">
            This is a frontend preview. Actual payment and tracking information
            will be connected to the backend.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OrderDetails;
