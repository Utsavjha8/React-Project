import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function ProductDetails({ darkMode, setDarkMode }) {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  

  useEffect(() => {

    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, [id]);

  if (!product) {
    return (
      <h1 className="text-center text-3xl mt-10">
        Loading...
      </h1>
    );
  }

  return (

    <div
      className={`min-h-screen p-5 transition duration-300 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >

      {/* Top Buttons */}
      <div className="flex gap-4">

        <Link
          to="/"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Back
        </Link>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-black text-white px-4 py-2 rounded"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

      </div>

      {/* Product Card */}
      <div
        className={`rounded-xl shadow p-8 mt-8 max-w-5xl mx-auto grid md:grid-cols-2 gap-10 ${
          darkMode
            ? "bg-gray-800 text-white"
            : "bg-white text-black"
        }`}
      >

        {/* Image */}
        <div>

          <img
            src={product.image}
            alt={product.title}
            className="h-96 w-full object-contain"
          />

        </div>

        {/* Details */}
        <div>

          <h1 className="text-3xl font-bold">
            {product.title}
          </h1>

          <p
            className={`mt-5 leading-7 ${
              darkMode
                ? "text-gray-300"
                : "text-gray-600"
            }`}
          >
            {product.description}
          </p>

          <p className="mt-5 text-lg font-semibold">
            Category: {product.category}
          </p>

          <p className="text-4xl font-bold text-green-600 mt-5">
            ${product.price}
          </p>

          <button className="bg-blue-600 text-white px-6 py-3 rounded mt-6 hover:bg-blue-700 transition">
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;