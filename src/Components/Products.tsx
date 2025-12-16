import type { TTProduct } from "../types";
import { useEffect } from "react";
import { useStore } from "../zustand-features/store";

export const Products = () => {
  const {
    fetch_products,
    isLoading,
    error,
    products,
    addProduct,
    removeProduct,
  } = useStore(store => store);

  useEffect(() => {
    fetch_products();
  }, [fetch_products]);

  if (isLoading) return <p>Loading ...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      {products.map((element: TTProduct) => {
        return (
          <div key={element.id}>
            <button onClick={() => removeProduct(element.id)}>-</button>
            <span>{element.quantity}</span>
            <button onClick={() => addProduct(element.id)}>+</button>{" "}
            {element.title} {element.price}
          </div>
        );
      })}
    </div>
  );
};
