import { Link, useNavigate } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Gaming Laptop",
    price: "$1200",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: "$150",
  },
  {
    id: 3,
    name: "Wireless Mouse",
    price: "$50",
  },
  {
    id: 4,
    name: "Monitor 144Hz",
    price: "$350",
  },
];

export default function Catalog() {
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
    Catalog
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

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <h1 className="text-6xl font-bold text-gray-800 mb-4">
              Product Catalog
            </h1>

            <p className="text-lg text-gray-500">
              Explore modern technology products with premium UI design.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:-translate-y-2 transition duration-300"
              >

                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-60"></div>

                <div className="p-6">

                  <h2 className="text-2xl font-bold mb-3">
                    {product.name}
                  </h2>

                  <p className="text-blue-600 text-xl font-semibold mb-5">
                    {product.price}
                  </p>

                  <button className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition">
                    Buy Now
                  </button>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}