import Nav from "./Nav";
import useCart from "../hooks/useCart";
import type { Dispatch, SetStateAction } from "react";

type PropsType = {
  viewCart: boolean;
  setViewCart: Dispatch<SetStateAction<boolean>>;
};

const Header = ({ viewCart, setViewCart }: PropsType) => {
  const { totalItems, totalPrice } = useCart();
  const content = (
    <header className="header">
      <div className="head__title-bar">
        <h1>Hey-Hox PC Parts</h1>
        <div className="header__price-box">
          <p>Total Items: {totalItems}</p>
          <p>Total Price: {totalPrice}</p>
        </div>
      </div>
      <Nav viewCart={viewCart} setViewCart={setViewCart} />
    </header>
  );

  return content;
};

export default Header;
