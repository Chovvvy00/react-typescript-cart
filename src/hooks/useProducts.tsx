import { useContext } from "react";
import ProductsContext from "../context/ProductsProvider.tsx";
import type { UseProductContextType } from "../context/ProductsProvider.tsx";

const useProducts = (): UseProductContextType => {
  return useContext(ProductsContext);
};

export default useProducts;
