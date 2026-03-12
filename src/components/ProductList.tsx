import useCart from "../hooks/useCart";
import useProducts from "../hooks/useProducts";
// import { UseCartContextType } from "../context/CartProvider";
import Product from "./Product";

import type { ReactElement } from "react";

const ProductList = () => {
  const { dispatch, REDUCER_ACTIONS, cart } = useCart();
  const { products } = useProducts();

  let pageContent: ReactElement | ReactElement[] = <p>Loading....</p>;

  if (products?.length) {
    pageContent = products.map((product) => {
      const inCart: boolean = cart.some((item) => item.id === product.id);

      return (
        <Product
          key={product.id}
          product={product}
          dispatch={dispatch}
          REDUCER_ACTIONS={REDUCER_ACTIONS}
          inCart={inCart}
        />
      );
    });
  }

  const content = (
    <main>
      <div className="main main--products">{pageContent}</div>
    </main>
  );
  return content;
};

export default ProductList;
