import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, ShoppingBasket } from "lucide-react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  return (
    <section className="flex min-h-screen items-center justify-center bg-gray-50 px-5 py-12">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lg sm:p-10">
        <ShoppingBasket size={42} className="mx-auto text-brand" />

        <h1 className="mt-6 text-center font-heading text-3xl font-extrabold text-brand-dark">
          Forgot Password?
        </h1>

        <p className="mt-3 text-center text-sm leading-6 text-gray-500">
          Enter your registered email address. We will send you a password reset
          link.
        </p>

        <form
          className="mt-8 space-y-5"
          onSubmit={(event) => event.preventDefault()}
        >
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your registered email"
                required
                className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-4 outline-none focus:border-brand"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-brand py-3.5 font-bold text-white transition hover:bg-brand-dark"
          >
            Send Reset Link
          </button>
        </form>

        <Link
          to="/login"
          className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark"
        >
          <ArrowLeft size={17} />
          Back to Login
        </Link>
      </div>
    </section>
  );
};

export default ForgotPassword;
