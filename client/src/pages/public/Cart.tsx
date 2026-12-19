import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../../context/CartContext";

const Cart = () => {
  const { cartItems, subtotal, updateQuantity, removeFromCart } = useCart();

  const deliveryCharge = cartItems.length > 0 ? 60 : 0;
  const total = subtotal + deliveryCharge;

  if (cartItems.length === 0) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-brand-light">
          <ShoppingBag size={42} className="text-brand" />
        </div>

        <h1 className="mt-6 font-heading text-3xl font-extrabold text-brand-dark">
          Your Cart is Empty
        </h1>

        <p className="mt-3 text-gray-500">
          You haven't added any products to your cart yet.
        </p>

        <Link
          to="/shop"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 font-bold text-white transition hover:bg-brand-dark"
        >
          <ArrowLeft size={18} />
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark"
        >
          <ArrowLeft size={18} />
          Continue Shopping
        </Link>

        <div className="mt-7">
          <h1 className="font-heading text-3xl font-extrabold text-brand-dark">
            Shopping Cart
          </h1>

          <p className="mt-2 text-gray-500">
            Review your selected grocery products.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {cartItems.map((item) => {
              const product = item.product;

              return (
                <article
                  key={product.id}
                  className="flex flex-col gap-5 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-28 w-full rounded-xl object-cover sm:w-28"
                  />

                  <div className="flex-1">
                    <p className="text-xs font-semibold uppercase text-brand">
                      {product.category}
                    </p>

                    <h2 className="mt-1 font-heading text-lg font-bold text-brand-dark">
                      {product.name}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">{product.unit}</p>

                    <p className="mt-2 font-bold text-brand-dark">
                      ৳{product.price}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="flex items-center gap-3 rounded-lg border border-gray-200 p-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(product.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        aria-label={`Decrease ${product.name} quantity`}
                        className="flex h-8 w-8 items-center justify-center rounded-md bg-gray-100 text-brand-dark disabled:opacity-40"
                      >
                        <Minus size={15} />
                      </button>

                      <span className="min-w-5 text-center font-bold">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(product.id, item.quantity + 1)
                        }
                        disabled={item.quantity >= product.stock}
                        aria-label={`Increase ${product.name} quantity`}
                        className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-light text-brand disabled:opacity-40"
                      >
                        <Plus size={15} />
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-bold text-brand-dark">
                        ৳{product.price * item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-red-500 transition hover:text-red-700"
                      >
                        <Trash2 size={19} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="font-heading text-xl font-bold text-brand-dark">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>৳{subtotal}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery Charge</span>
                <span>৳{deliveryCharge}</span>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <div className="flex justify-between text-base font-extrabold text-brand-dark">
                  <span>Total</span>
                  <span>৳{total}</span>
                </div>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-7 block w-full rounded-xl bg-brand px-5 py-3.5 text-center font-bold text-white transition hover:bg-brand-dark"
            >
              Proceed to Checkout
            </Link>

            <p className="mt-4 text-center text-xs text-gray-400">
              Delivery charge is currently a demo amount.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Cart;
