import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("login");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-6 flex justify-between items-center shadow-2xl">

  <h1 className="text-4xl font-bold tracking-wide">
    Dashboard
  </h1>

  <div className="flex items-center gap-5 text-lg">

    <button
      onClick={logout}
      className="bg-white text-blue-700 px-5 py-2 rounded-2xl font-bold hover:bg-gray-100 transition shadow-lg ml-4"
    >
      Logout
    </button>

  </div>

</div>

      {/* Content */}
<div className="p-10">

  {/* Welcome Card */}
  <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-10 text-white shadow-2xl mb-10">

    <h2 className="text-5xl font-bold mb-4">
      Welcome, {localStorage.getItem("user")}
    </h2>

    <p className="text-blue-100 text-lg leading-8 max-w-3xl">
      Explore modern frontend pages built using React, Vite, and Tailwind CSS.
      Responsive, clean, and professional UI for PDW project.
    </p>

    <div className="flex gap-5 mt-8">

      <Link
        to="/landing"
        className="bg-white text-blue-700 px-7 py-3 rounded-2xl font-bold hover:bg-gray-200 transition"
      >
        Explore Website
      </Link>

      <Link
        to="/catalog"
        className="border border-white px-7 py-3 rounded-2xl font-bold hover:bg-white hover:text-blue-700 transition"
      >
        Product Catalog
      </Link>

    </div>

  </div>

  {/* Statistik */}
  <div className="grid md:grid-cols-3 gap-8 mb-12">

    <div className="bg-white rounded-3xl shadow-2xl p-8 hover:-translate-y-2 transition duration-300">

      <div className="flex justify-between items-center mb-6">

        <div>
          <h3 className="text-5xl font-bold text-blue-600">
            10K+
          </h3>

          <p className="text-gray-500 mt-2 text-lg">
            Active Users
          </p>
        </div>

        <div className="bg-blue-100 p-5 rounded-2xl text-4xl">
          👨‍💻
        </div>

      </div>

    </div>

    <div className="bg-white rounded-3xl shadow-2xl p-8 hover:-translate-y-2 transition duration-300">

      <div className="flex justify-between items-center mb-6">

        <div>
          <h3 className="text-5xl font-bold text-indigo-600">
            250+
          </h3>

          <p className="text-gray-500 mt-2 text-lg">
            Projects
          </p>
        </div>

        <div className="bg-indigo-100 p-5 rounded-2xl text-4xl">
          🚀
        </div>

      </div>

    </div>

    <div className="bg-white rounded-3xl shadow-2xl p-8 hover:-translate-y-2 transition duration-300">

      <div className="flex justify-between items-center mb-6">

        <div>
          <h3 className="text-5xl font-bold text-pink-600">
            24/7
          </h3>

          <p className="text-gray-500 mt-2 text-lg">
            Support
          </p>
        </div>

        <div className="bg-pink-100 p-5 rounded-2xl text-4xl">
          💬
        </div>

      </div>

    </div>

  </div>

  {/* Quick Access */}
  <div className="bg-white rounded-3xl shadow-2xl p-10">

    <div className="flex items-center justify-between mb-10">

      <div>
        <h2 className="text-4xl font-bold text-gray-800">
          Quick Access
        </h2>

        <p className="text-gray-500 mt-2">
          Navigate to all available frontend pages.
        </p>
      </div>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

      <Link
        to="/company"
        className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-8 rounded-3xl shadow-xl hover:scale-105 transition"
      >
        <div className="text-5xl mb-5">
          🏢
        </div>

        <h3 className="text-2xl font-bold mb-2">
          Company Profile
        </h3>

        <p className="text-blue-100">
          Modern company information page.
        </p>
      </Link>

      <Link
        to="/portofolio"
        className="bg-gradient-to-r from-pink-500 to-pink-700 text-white p-8 rounded-3xl shadow-xl hover:scale-105 transition"
      >
        <div className="text-5xl mb-5">
          🎨
        </div>

        <h3 className="text-2xl font-bold mb-2">
          Portfolio Page
        </h3>

        <p className="text-pink-100">
          Showcase frontend projects beautifully.
        </p>
      </Link>

      <Link
        to="/landing"
        className="bg-gradient-to-r from-green-500 to-green-700 text-white p-8 rounded-3xl shadow-xl hover:scale-105 transition"
      >
        <div className="text-5xl mb-5">
          🌐
        </div>

        <h3 className="text-2xl font-bold mb-2">
          Landing Page
        </h3>

        <p className="text-green-100">
          Responsive modern landing page.
        </p>
      </Link>

      <Link
        to="/catalog"
        className="bg-gradient-to-r from-orange-500 to-orange-700 text-white p-8 rounded-3xl shadow-xl hover:scale-105 transition"
      >
        <div className="text-5xl mb-5">
          🛒
        </div>

        <h3 className="text-2xl font-bold mb-2">
          Product Catalog
        </h3>

        <p className="text-orange-100">
          Modern product showcase interface.
        </p>
      </Link>
      </div>
        </div>
      </div>
    </div>
  );
}