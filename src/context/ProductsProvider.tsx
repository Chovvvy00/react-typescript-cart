import {
  createContext,
  type ReactElement,
  type ReactNode,
  useState,
} from "react";

export type ProductType = {
  id: string;
  name: string;
  price: number;
  description: string;
};

const initState: ProductType[] = [
  {
    id: "1",
    name: "Product 1",
    price: 10.99,
    description: "This is product 1",
  },
  {
    id: "2",
    name: "Product 2",
    price: 19.99,
    description: "This is product 2",
  },
  {
    id: "3",
    name: "Product 3",
    price: 5.99,
    description: "This is product 3",
  },
  {
    id: "4",
    name: "Product 4",
    price: 10.99,
    description: "This is product 1",
  },
  {
    id: "5",
    name: "Product 5",
    price: 19.99,
    description: "This is product 2",
  },
  {
    id: "6",
    name: "Product 6",
    price: 5.99,
    description: "This is product 3",
  },
  {
    id: "7",
    name: "Product 7",
    price: 10.99,
    description: "This is product 1",
  },
  {
    id: "8",
    name: "Product 8",
    price: 19.99,
    description: "This is product 2",
  },
  {
    id: "9",
    name: "Product 9",
    price: 5.99,
    description: "This is product 3",
  },
  {
    id: "10",
    name: "Product 10",
    price: 10.99,
    description: "This is product 1",
  },
  {
    id: "12",
    name: "Product 12",
    price: 19.99,
    description: "This is product 2",
  },
  {
    id: "13",
    name: "Product 13",
    price: 5.99,
    description: "This is product 3",
  },
];

export type UseProductContextType = {
  products: ProductType[];
};

const initContextState: UseProductContextType = { products: [] };

const ProductsContext = createContext<UseProductContextType>(initContextState);

type ChildrenType = {
  children?: ReactNode;
};

export const ProductsProvider = ({ children }: ChildrenType): ReactElement => {
  const [products] = useState<ProductType[]>(initState);

  // useEffect(() => {
  //   let isMounted = true;

  //   const fetchProducts = async (): Promise<void> => {
  //     try {
  //       const response = await fetch("http://localhost:3500/products");
  //       if (!response.ok) {
  //         throw new Error(`HTTP ${response.status}`);
  //       }

  //       const data: ProductType[] = await response.json();
  //       if (isMounted) {
  //         setProducts(data);
  //       }
  //     } catch (err) {
  //       if (err instanceof Error) {
  //         console.error("Error fetching products:", err.message);
  //       }
  //     }
  //   };

  //   void fetchProducts();

  //   return () => {
  //     isMounted = false;
  //   };
  // }, []);
  return (
    <ProductsContext.Provider value={{ products }}>
      {children}
    </ProductsContext.Provider>
  );
};

export default ProductsContext;
