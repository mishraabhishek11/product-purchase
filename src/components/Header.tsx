import { useRef } from "react";

import CartModal from "./CartModal.jsx";
import { useCartDetail } from "../context/CartContext.js";

export default function Header() {
  const modal = useRef<{ open: () => void }>();
  const { items } = useCartDetail();

  function handleOpenCartClick() {
    modal?.current?.open();
  }

  let modalActions = <button>Close</button>;

  if (items.length > 0) {
    modalActions = (
      <>
        <button>Close</button>
        <button>Checkout</button>
      </>
    );
  }

  return (
    <>
      <CartModal ref={modal} title="Your Cart" actions={modalActions} />
      <header id="main-header">
        <div id="main-title">
          <img src="logo.png" alt="Elegant Product Purchase model" />
          <h1>Elegant Product Purchase</h1>
        </div>
        <p>
          <button onClick={handleOpenCartClick}>
            Cart {items.length > 0 ? `(${items.length})` : ""}
          </button>
        </p>
      </header>
    </>
  );
}
