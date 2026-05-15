import { useState } from "react";
import { useNavigate } from "react-router-dom";
import hero from "./assets/hero.png";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "admin@gmail.com" && password === "12345") {
      localStorage.setItem("login", "true");
      localStorage.setItem("user", email);

      navigate("/dashboard");
    } else {
      alert("Email atau password salah");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-indigo-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">
        
        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-center bg-blue-600 text-white p-10 relative">
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Student Dashboard
          </h1>

          <p className="text-blue-100 text-lg mb-8">
            Frontend website menggunakan React, Vite, dan Tailwind CSS.
          </p>

          <img
            src={hero}
            alt="hero"
            className="w-full max-w-sm mx-auto drop-shadow-2xl"
          />

          <div className="absolute bottom-5 left-10 text-sm text-blue-200">
            © 2026 StudentHub
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center justify-center p-8 md:p-12">
          <form onSubmit={handleLogin} className="w-full max-w-md">
            
            <div className="mb-8 text-center md:text-left">
              <h2 className="text-4xl font-bold text-gray-800 mb-2">
                Welcome Back
              </h2>

              <p className="text-gray-500">
                Login untuk melanjutkan ke dashboard.
              </p>
            </div>

            <div className="mb-5">
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <div className="mb-5">
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition duration-300 font-semibold shadow-lg"
            >
              Masuk
            </button>

            <div className="mt-4 text-sm text-center text-gray-500">
              Email: admin@gmail.com <br />
              Password: 12345
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}