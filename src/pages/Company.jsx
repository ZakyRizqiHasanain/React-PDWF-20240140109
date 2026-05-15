import { Link, useNavigate } from "react-router-dom";

export default function Company() {
    const navigate = useNavigate();

const logout = () => {
  localStorage.removeItem("login");
  localStorage.removeItem("user");

  navigate("/");
};
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-indigo-100">

      {/* Navbar */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-6 flex justify-between items-center shadow-2xl">

  <h1 className="text-4xl font-bold tracking-wide">
    Company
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

      {/* Content */}
      <div className="p-10">
        <div className="max-w-6xl mx-auto">

          <div className="bg-white rounded-3xl shadow-2xl p-10 mb-10">
            <h1 className="text-6xl font-bold text-blue-600 mb-6">
              Company Profile
            </h1>

            <p className="text-lg text-gray-600 leading-9 max-w-4xl">
              StudentHub adalah platform frontend modern yang dibuat menggunakan
              React, Vite, dan Tailwind CSS untuk kebutuhan dashboard mahasiswa,
              landing page, dan pengembangan UI modern.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white rounded-3xl shadow-xl p-8 hover:scale-105 transition">
              <h2 className="text-3xl font-bold text-blue-600 mb-4">
                Vision
              </h2>

              <p className="text-gray-500 leading-8">
                Menjadi platform frontend modern terbaik untuk pembelajaran dan
                pengembangan website mahasiswa.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 hover:scale-105 transition">
              <h2 className="text-3xl font-bold text-indigo-600 mb-4">
                Mission
              </h2>

              <p className="text-gray-500 leading-8">
                Membantu mahasiswa membangun website modern menggunakan teknologi
                React dan Tailwind CSS.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 hover:scale-105 transition">
              <h2 className="text-3xl font-bold text-pink-600 mb-4">
                Services
              </h2>

              <p className="text-gray-500 leading-8">
                UI Design, Frontend Development, Dashboard System, dan Landing
                Page modern responsive.
              </p>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}