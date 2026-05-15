import { Link, useNavigate } from "react-router-dom";

export default function Landing() {
    const navigate = useNavigate();

const logout = () => {
  localStorage.removeItem("login");
  localStorage.removeItem("user");

  navigate("/");
};
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white">

      {/* Navbar */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-6 flex justify-between items-center shadow-2xl">

  <h1 className="text-4xl font-bold tracking-wide">
    Landing
  </h1>

  <div className="flex items-center gap-5 text-lg">

    <Link
      to="/dashboard"
      className="hover:text-yellow-200 transition font-semibold"
    >
      Dashboard
    </Link>

    <Link
      to="/company"
      className="hover:text-blue-200 transition font-semibold"
    >
      Company Profile
    </Link>

    <Link
      to="/portofolio"
      className="hover:text-pink-200 transition font-semibold"
    >
      Portfolio
    </Link>

    <Link
      to="/landing"
      className="hover:text-green-200 transition font-semibold"
    >
      Landing
    </Link>

    <Link
      to="/catalog"
      className="hover:text-orange-200 transition font-semibold"
    >
      Product Catalog
    </Link>

    <button
      onClick={logout}
      className="bg-white text-blue-700 px-5 py-2 rounded-2xl font-bold hover:bg-gray-100 transition shadow-lg ml-4"
    >
      Logout
    </button>

  </div>

</div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-10 items-center">

        <div>

          <h1 className="text-7xl font-bold leading-tight mb-8">
            Build Modern Frontend Website
          </h1>

          <p className="text-xl text-blue-100 leading-9 mb-10">
            StudentHub membantu mahasiswa membuat website modern menggunakan
            React, Vite, dan Tailwind CSS.
          </p>

          <div className="flex gap-5">

            <Link
              to="/dashboard"
              className="bg-white text-blue-700 px-8 py-4 rounded-2xl font-bold hover:bg-gray-200 transition"
            >
              Dashboard
            </Link>

            <Link
              to="/catalog"
              className="border border-white px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-blue-700 transition"
            >
              Explore Product
            </Link>

          </div>

        </div>

        {/* Statistik */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 shadow-2xl">

          <div className="grid grid-cols-2 gap-6">

            <div className="bg-white/20 rounded-2xl p-8 text-center">
              <h2 className="text-4xl font-bold mb-3">
                10K+
              </h2>

              <p className="text-blue-100">
                Users
              </p>
            </div>

            <div className="bg-white/20 rounded-2xl p-8 text-center">
              <h2 className="text-4xl font-bold mb-3">
                250+
              </h2>

              <p className="text-blue-100">
                Projects
              </p>
            </div>

            <div className="bg-white/20 rounded-2xl p-8 text-center">
              <h2 className="text-4xl font-bold mb-3">
                98%
              </h2>

              <p className="text-blue-100">
                Success
              </p>
            </div>

            <div className="bg-white/20 rounded-2xl p-8 text-center">
              <h2 className="text-4xl font-bold mb-3">
                24/7
              </h2>

              <p className="text-blue-100">
                Support
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}