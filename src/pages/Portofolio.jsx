import { Link, useNavigate } from "react-router-dom";

const projects = [
  {
    title: "Dashboard UI",
    desc: "Modern dashboard menggunakan React dan Tailwind CSS.",
  },
  {
    title: "Landing Page",
    desc: "Responsive landing page dengan modern UI.",
  },
  {
    title: "Product Catalog",
    desc: "Frontend catalog product modern dan clean.",
  },
  {
    title: "Portfolio Website",
    desc: "Website portfolio untuk mahasiswa dan developer.",
  },
];

export default function Portofolio() {
    const navigate = useNavigate();

const logout = () => {
  localStorage.removeItem("login");
  localStorage.removeItem("user");

  navigate("/");
};
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-white">

      {/* Navbar */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-6 flex justify-between items-center shadow-2xl">

  <h1 className="text-4xl font-bold tracking-wide">
    Portfolio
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

          <div className="text-center mb-14">
            <h1 className="text-6xl font-bold text-gray-800 mb-4">
              Portfolio Page
            </h1>

            <p className="text-lg text-gray-500">
              Kumpulan project frontend modern menggunakan React.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-2xl p-8 hover:-translate-y-2 transition duration-300"
              >

                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-52 rounded-2xl mb-6"></div>

                <h2 className="text-3xl font-bold mb-4">
                  {project.title}
                </h2>

                <p className="text-gray-500 leading-8">
                  {project.desc}
                </p>

                <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
                  View Project
                </button>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}