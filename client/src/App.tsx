import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

function Home() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center bg-brand-light px-5 text-center">
      <h1 className="font-heading text-5xl font-bold text-brand-dark">
        GreenBasket
      </h1>
      <p className="mt-4 text-gray-600">
        Fresh groceries, delivered to your doorstep.
      </p>
    </div>
  );
}

function Shop() {
  return <div className="min-h-[60vh] p-10">Shop Page Coming Soon</div>;
}

function Login() {
  return <div className="min-h-[60vh] p-10">Login Page Coming Soon</div>;
}

function Register() {
  return <div className="min-h-[60vh] p-10">Registration Page Coming Soon</div>;
}

function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center text-center">
      <div>
        <h1 className="text-6xl font-bold text-brand">404</h1>
        <p className="mt-3 text-gray-600">Page not found!</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
