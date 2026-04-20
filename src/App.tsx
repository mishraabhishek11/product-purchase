import { useState } from "react";

import Header from "./components/Header.jsx";
import Shop from "./components/Shop.js";
import { DUMMY_PRODUCTS } from "./dummy-products.js";
import { CartContextProvider } from "./context/CartContext.js";

function App() {
  return (
    <CartContextProvider>
      <Header />
      <Shop />
    </CartContextProvider>
  );
}

export default App;
