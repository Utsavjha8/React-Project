import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home({ darkMode, setDarkMode }) {

  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [cart, setCart] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div
      className={`p-5 min-h-screen transition duration-300 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >

      <Navbar cart={cart} darkMode={darkMode} />

      {/* Dark Mode Button */}
      <div className="flex justify-end mb-4">

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-black text-white px-4 py-2 rounded"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

      </div>

      {/* Search Bar */}
      <div className="flex justify-center mb-6">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`w-full md:w-1/2 p-3 border rounded-lg shadow outline-none focus:ring-2 focus:ring-blue-500 ${
            darkMode
              ? "bg-gray-800 text-white border-gray-700"
              : "bg-white text-black"
          }`}
        />

      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">

        {["all", "men's clothing", "women's clothing", "electronics", "jewelery"].map((cat) => (

          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded shadow transition ${
              category === cat
                ? "bg-blue-600 text-white"
                : darkMode
                ? "bg-gray-800 text-white hover:bg-gray-700"
                : "bg-white hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>

        ))}

      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {data
          .filter((item) =>
            item.title.toLowerCase().includes(search.toLowerCase())
          )
          .filter((item) =>
            category === "all"
              ? true
              : item.category === category
          )
          .map((item) => (

            <div
              key={item.id}
              className={`p-4 rounded-xl shadow hover:shadow-2xl transition duration-300 ${
                darkMode
                  ? "bg-gray-800 text-white"
                  : "bg-white text-black"
              }`}
            >

              {/* Product Image */}
              <img
                src={item.image}
                alt={item.title}
                className="h-52 w-full object-contain"
              />

              {/* Product Title */}
              <h2 className="font-bold text-lg mt-4">
                {item.title.slice(0, 40)}...
              </h2>

              {/* Description */}
              <p
                className={`text-sm mt-2 ${
                  darkMode
                    ? "text-gray-300"
                    : "text-gray-600"
                }`}
              >
                {item.description.slice(0, 80)}...
              </p>

              {/* Price */}
              <p className="text-2xl font-bold text-green-600 mt-4">
                ${item.price}
              </p>

              {/* Buttons */}
              <div className="flex gap-3 mt-4">

                <button
                  onClick={() => setCart(cart + 1)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  Add to Cart
                </button>

                <button
                  onClick={() => navigate(`/product/${item.id}`)}
                  className={`border px-4 py-2 rounded transition ${
                    darkMode
                      ? "border-gray-500 hover:bg-gray-700"
                      : "hover:bg-gray-200"
                  }`}
                >
                  View
                </button>

              </div>

            </div>

          ))}

      </div>

    </div>
  );
}

export default Home;