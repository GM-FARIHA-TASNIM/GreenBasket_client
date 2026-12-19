import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, CreditCard, ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";
import toast from "react-hot-toast";

const Checkout = () => {
  const navigate = useNavigate();

  const { cartItems, subtotal } = useCart();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    area: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("stripe");

  const deliveryCharge = cartItems.length > 0 ? 60 : 0;
  const total = subtotal + deliveryCharge;

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      navigate("/shop");
      return;
    }

    if (formData.phone.length < 11) {
      toast.error("Please enter a valid phone number.");
      return;
    }

    toast.success(
      "Checkout information saved. Payment integration is coming soon!",
    );
  };

  if (cartItems.length === 0) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6 text-center">
        <ShoppingBag size={55} className="text-brand" />

        <h1 className="mt-5 font-heading text-3xl font-bold text-brand-dark">
          Your Cart is Empty
        </h1>

        <p className="mt-3 text-gray-500">
          Add some products before proceeding to checkout.
        </p>

        <Link
          to="/shop"
          className="mt-6 rounded-xl bg-brand px-6 py-3 font-bold text-white hover:bg-brand-dark"
        >
          Explore Products
        </Link>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark"
        >
          <ArrowLeft size={18} />
          Back to Cart
        </Link>

        <div className="mt-7">
          <h1 className="font-heading text-3xl font-extrabold text-brand-dark">
            Checkout
          </h1>

          <p className="mt-2 text-gray-500">
            Provide your delivery information to continue.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-3"
        >
          <div className="space-y-7 lg:col-span-2">
            <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand">
                  <MapPin size={22} />
                </div>

                <div>
                  <h2 className="font-heading text-xl font-bold text-brand-dark">
                    Delivery Information
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Where should we deliver your groceries?
                  </p>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="01XXXXXXXXX"
                    pattern="01[0-9]{9}"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Delivery Address
                  </label>

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House number, road number and full address"
                    rows={3}
                    required
                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter your city"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Area
                  </label>

                  <input
                    type="text"
                    name="area"
                    value={formData.area}
                    onChange={handleChange}
                    placeholder="Enter your area"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand">
                  <CreditCard size={22} />
                </div>

                <div>
                  <h2 className="font-heading text-xl font-bold text-brand-dark">
                    Payment Method
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Select your preferred payment option.
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-brand">
                  <input
                    type="radio"
                    name="payment"
                    value="stripe"
                    checked={paymentMethod === "stripe"}
                    onChange={(event) => setPaymentMethod(event.target.value)}
                    className="h-4 w-4 accent-green-700"
                  />

                  <div className="flex-1">
                    <p className="font-bold text-brand-dark">Online Payment</p>

                    <p className="mt-1 text-sm text-gray-500">
                      Secure payment through Stripe / SSLCommerz
                    </p>
                  </div>

                  <CreditCard className="text-brand" />
                </label>

                <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-brand">
                  <input
                    type="radio"
                    name="payment"
                    value="cash"
                    checked={paymentMethod === "cash"}
                    onChange={(event) => setPaymentMethod(event.target.value)}
                    className="h-4 w-4 accent-green-700"
                  />

                  <div className="flex-1">
                    <p className="font-bold text-brand-dark">
                      Cash on Delivery
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Pay when your groceries arrive.
                    </p>
                  </div>

                  <ShoppingBag className="text-brand" />
                </label>
              </div>
            </div>
          </div>

          <aside className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="font-heading text-xl font-bold text-brand-dark">
              Order Summary
            </h2>

            <div className="mt-6 space-y-5">
              {cartItems.map((item) => (
                <div key={item.product.id} className="flex items-center gap-3">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="h-14 w-14 rounded-lg object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-brand-dark">
                      {item.product.name}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <span className="text-sm font-bold text-brand-dark">
                    ৳{item.product.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-4 border-t border-gray-100 pt-5 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>৳{subtotal}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery Charge</span>
                <span>৳{deliveryCharge}</span>
              </div>

              <div className="flex justify-between border-t border-gray-100 pt-4 text-base font-extrabold text-brand-dark">
                <span>Total</span>
                <span>৳{total}</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 w-full rounded-xl bg-brand px-5 py-4 font-bold text-white transition hover:bg-brand-dark"
            >
              Continue to Payment
            </button>

            <p className="mt-4 text-center text-xs leading-5 text-gray-400">
              Your order will be processed after payment integration is
              connected.
            </p>
          </aside>
        </form>
      </div>
    </section>
  );
};

export default Checkout;
