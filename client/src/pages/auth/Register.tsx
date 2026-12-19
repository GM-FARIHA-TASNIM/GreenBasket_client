import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  UserRound,
  Mail,
  Lock,
  Camera,
  ShoppingBasket,
} from "lucide-react";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");

  const hasMinLength = password.length >= 6;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);

  const isPasswordValid = hasMinLength && hasUppercase && hasLowercase;

  return (
    <section className="flex min-h-screen items-center justify-center bg-gray-50 px-5 py-12">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-7 shadow-lg sm:p-10">
        <div className="text-center">
          <ShoppingBasket size={42} className="mx-auto text-brand" />

          <h1 className="mt-4 font-heading text-3xl font-extrabold text-brand-dark">
            Create Your Account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Join GreenBasket and enjoy fresh grocery shopping.
          </p>
        </div>

        <form
          className="mt-9 space-y-5"
          onSubmit={(event) => event.preventDefault()}
        >
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Full Name
            </label>
            <div className="relative">
              <UserRound
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Enter your full name"
                required
                className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-4 outline-none focus:border-brand"
              />
            </div>
          </div>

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
                placeholder="Enter your email"
                required
                className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-4 outline-none focus:border-brand"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Profile Photo URL
            </label>
            <div className="relative">
              <Camera
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="url"
                placeholder="https://example.com/photo.jpg"
                className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-4 outline-none focus:border-brand"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Password
            </label>
            <div className="relative">
              <Lock
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Create a password"
                required
                className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-12 outline-none focus:border-brand"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <div className="mt-3 space-y-1 text-xs">
              <p className={hasMinLength ? "text-green-600" : "text-gray-400"}>
                {hasMinLength ? "✓" : "○"} At least 6 characters
              </p>
              <p className={hasUppercase ? "text-green-600" : "text-gray-400"}>
                {hasUppercase ? "✓" : "○"} At least one uppercase letter
              </p>
              <p className={hasLowercase ? "text-green-600" : "text-gray-400"}>
                {hasLowercase ? "✓" : "○"} At least one lowercase letter
              </p>
            </div>
          </div>

          <div>
            <label className="mb-3 block text-sm font-semibold text-gray-700">
              Select Account Type
            </label>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setRole("customer")}
                className={`rounded-xl border p-4 text-left transition ${
                  role === "customer"
                    ? "border-brand bg-brand-light"
                    : "border-gray-200 hover:border-brand"
                }`}
              >
                <p className="font-bold text-brand-dark">Customer</p>
                <p className="mt-1 text-xs text-gray-500">
                  Shop groceries and manage orders.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setRole("store_manager")}
                className={`rounded-xl border p-4 text-left transition ${
                  role === "store_manager"
                    ? "border-brand bg-brand-light"
                    : "border-gray-200 hover:border-brand"
                }`}
              >
                <p className="font-bold text-brand-dark">Store Manager</p>
                <p className="mt-1 text-xs text-gray-500">
                  Manage store products and orders.
                </p>
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={!isPasswordValid}
            className="w-full rounded-xl bg-brand py-3.5 font-bold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            Create Account
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-bold text-brand hover:text-brand-dark"
          >
            Sign In
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Register;
