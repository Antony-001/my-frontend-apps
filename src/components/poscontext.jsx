import React, { createContext, useEffect, useState } from "react";

const POSContext = createContext();

function POSProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const stored = localStorage.getItem("pos_products");
    return stored
      ? JSON.parse(stored)
      : [
          { id: 1, name: "T-Shirt", price: 25, stock: 10 },
          { id: 2, name: "Jeans", price: 60, stock: 8 },
          { id: 3, name: "Jacket", price: 120, stock: 5 },
          { id: 4, name: "Sneakers", price: 90, stock: 6 },
          { id: 5, name: "Cap", price: 20, stock: 15 }
        ];
  });

  const [sales, setSales] = useState(() => {
    const stored = localStorage.getItem("pos_sales");
    return stored ? JSON.parse(stored) : [];
  });

  /* =========================
     💾 Persist to localStorage
  ========================== */

  useEffect(() => {
    localStorage.setItem("pos_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("pos_sales", JSON.stringify(sales));
  }, [sales]);

  /* =========================
     🧾 Add Sale (Production Safe)
  ========================== */

  const addSale = (sale) => {
    const newSale = {
      id: Date.now(),
      date: new Date().toISOString(),
      items: sale.items,
      total: sale.total
    };

    setSales(prev => [...prev, newSale]);
  };

  return (
    <POSContext.Provider
      value={{
        products,
        setProducts,
        sales,
        addSale
      }}
    >
      {children}
    </POSContext.Provider>
  );
}

export default POSProvider;
export { POSContext };

