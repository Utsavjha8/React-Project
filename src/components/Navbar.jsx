function Navbar({ cart, darkMode }) {

  return (
    <nav
      className={`flex justify-between items-center p-4 rounded-lg shadow mb-8 ${
        darkMode
          ? "bg-gray-800 text-white"
          : "bg-white text-black"
      }`}
    >

      <h1 className="text-3xl font-bold text-blue-600">
        Shop
      </h1>

      <ul className="hidden md:flex gap-6 font-semibold">

        <li className="cursor-pointer hover:text-blue-600">
          Products
        </li>

        <li className="cursor-pointer hover:text-blue-600">
          Women
        </li>

        <li className="cursor-pointer hover:text-blue-600">
          Men
        </li>

        <li className="cursor-pointer hover:text-blue-600">
          Electronics
        </li>

        <li className="cursor-pointer hover:text-blue-600">
          Jewelry
        </li>

      </ul>

      <div className="flex items-center gap-4">

        <button
          className={`px-4 py-2 rounded transition border ${
            darkMode
              ? "border-white text-white hover:bg-white hover:text-black"
              : "border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
          }`}
        >
          Login
        </button>

        <div className="bg-blue-600 text-white px-4 py-2 rounded font-bold">
          Cart: {cart}
        </div>

      </div>

    </nav>
  );
}

export default Navbar;