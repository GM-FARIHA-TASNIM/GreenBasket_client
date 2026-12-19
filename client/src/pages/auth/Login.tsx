import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, ShoppingBasket } from "lucide-react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="flex min-h-screen items-center justify-center bg-gray-50 px-5 py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-lg md:grid-cols-2">
        <div className="hidden flex-col justify-center bg-brand-dark p-12 text-white md:flex">
          <ShoppingBasket size={48} className="text-accent" />
          <h1 className="mt-8 font-heading text-4xl font-extrabold">
            Welcome Back!
          </h1>
          <p className="mt-5 leading-8 text-gray-200">
            Your fresh groceries are just a few clicks away. Sign in to explore
            quality products and enjoy convenient shopping.
          </p>
        </div>

        <div className="p-7 sm:p-10 md:p-12">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-extrabold text-brand-dark">
              Sign In
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Enter your account details to continue.
            </p>
          </div>

          <form
            className="mt-9 space-y-5"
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
                  placeholder="Enter your email"
                  required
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
                  placeholder="Enter your password"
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
            </div>

            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-sm font-semibold text-brand hover:text-brand-dark"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-brand py-3.5 font-bold text-white transition hover:bg-brand-dark"
            >
              Sign In
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-sm text-gray-400">OR</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          <button
            type="button"
            disabled
            title="Google authentication will be connected later"
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 py-3 font-semibold text-gray-600 opacity-60"
          >
            <span className="font-bold text-lg">G</span>
            Continue with Google
          </button>

          <p className="mt-7 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-bold text-brand hover:text-brand-dark"
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;
