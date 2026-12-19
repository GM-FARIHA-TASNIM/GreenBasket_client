import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  UserRound,
  ShoppingBag,
  ArrowLeft,
} from "lucide-react";

const CustomerDashboardLayout = () => {
  const links = [
    { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
    { name: "My Orders", path: "/dashboard/orders", icon: Package },
    { name: "My Profile", path: "/dashboard/profile", icon: UserRound },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 md:flex-row md:px-6">
        <aside className="h-fit w-full shrink-0 rounded-2xl bg-white p-5 shadow-sm md:sticky md:top-24 md:w-64">
          <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand">
              <ShoppingBag size={23} />
            </div>
            <div>
              <h2 className="font-heading font-bold text-brand-dark">
                My Account
              </h2>
              <p className="text-xs text-gray-400">Customer Panel</p>
            </div>
          </div>

          <nav className="flex gap-2 overflow-x-auto md:flex-col">
            {links.map((link) => {
              const Icon = link.icon;

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/dashboard"}
                  className={({ isActive }) =>
                    `flex min-w-fit items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-brand text-white"
                        : "text-gray-600 hover:bg-brand-light hover:text-brand"
                    }`
                  }
                >
                  <Icon size={19} />
                  {link.name}
                </NavLink>
              );
            })}
          </nav>

          <LinkBack />
        </aside>

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const LinkBack = () => (
  <NavLink
    to="/shop"
    className="mt-6 flex items-center gap-2 border-t border-gray-100 pt-5 text-sm font-semibold text-gray-500 transition hover:text-brand"
  >
    <ArrowLeft size={17} />
    Back to Shop
  </NavLink>
);

export default CustomerDashboardLayout;
