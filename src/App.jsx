import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";

function App() {

  // Global Dark Mode State
  const [darkMode, setDarkMode] = useState(false);

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={
            <Home
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          }
        />

        <Route
          path="/product/:id"
          element={
            <ProductDetails
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;