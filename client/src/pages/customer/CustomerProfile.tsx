import { useState, type FormEvent } from "react";
import { Save, UserRound, Mail, Phone, MapPin } from "lucide-react";
import toast from "react-hot-toast";

const CustomerProfile = () => {
  const [form, setForm] = useState({
    name: "GreenBasket Customer",
    email: "customer@example.com",
    phone: "",
    address: "",
    city: "Cumilla",
  });

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Name and email are required.");
      return;
    }

    toast.success("Profile preview updated successfully!");
  };

  const fields = [
    { label: "Full Name", key: "name" as const, icon: UserRound, type: "text" },
    {
      label: "Email Address",
      key: "email" as const,
      icon: Mail,
      type: "email",
    },
    { label: "Phone Number", key: "phone" as const, icon: Phone, type: "tel" },
    { label: "City", key: "city" as const, icon: MapPin, type: "text" },
  ];

  return (
    <section>
      <div className="mb-7">
        <p className="text-sm font-semibold text-brand">My Account</p>
        <h1 className="mt-1 font-heading text-3xl font-extrabold text-brand-dark">
          My Profile
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Manage your personal information and delivery details.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <div className="bg-brand px-6 py-8 text-white sm:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand">
              <UserRound size={32} />
            </div>
            <div>
              <h2 className="font-heading text-xl font-bold">{form.name}</h2>
              <p className="mt-1 text-sm text-green-100">Customer Account</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((field) => {
              const Icon = field.icon;

              return (
                <label key={field.key} className="block">
                  <span className="mb-2 block text-sm font-semibold text-gray-700">
                    {field.label}
                  </span>
                  <div className="relative">
                    <Icon
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type={field.type}
                      value={form[field.key]}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      required={field.key === "name" || field.key === "email"}
                      className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-green-100"
                    />
                  </div>
                </label>
              );
            })}
          </div>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-gray-700">
              Delivery Address
            </span>
            <textarea
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
              rows={4}
              placeholder="Enter your full delivery address"
              className="w-full resize-none rounded-xl border border-gray-200 p-4 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-green-100"
            />
          </label>

          <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
            <button
              type="button"
              onClick={() =>
                setForm({
                  name: "GreenBasket Customer",
                  email: "customer@example.com",
                  phone: "",
                  address: "",
                  city: "Cumilla",
                })
              }
              className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-bold text-gray-600 transition hover:bg-gray-50"
            >
              Reset
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>
          <p className="text-xs text-gray-400">
            Demo profile only. Changes are not saved to a database yet.
          </p>
        </form>
      </div>
    </section>
  );
};

export default CustomerProfile;
