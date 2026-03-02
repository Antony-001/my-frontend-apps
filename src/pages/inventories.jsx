import React, { useContext, useState } from "react";
import { POSContext } from "../components/poscontext";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";

function Inventory() {
  const { products, setProducts } = useContext(POSContext);
  const [editStock, setEditStock] = useState({});
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    stock: ""
  });
  const [deleteTarget, setDeleteTarget] = useState(null); // Product to delete

  const handleStockChange = (id, value) => {
    setEditStock({ ...editStock, [id]: value });
  };

  const updateStock = (id) => {
    const newStock = parseInt(editStock[id]);
    if (!isNaN(newStock)) {
      setProducts(
        products.map((p) => (p.id === id ? { ...p, stock: newStock } : p))
      );
      setEditStock({ ...editStock, [id]: "" });
    }
  };

  const addProduct = () => {
    const { name, price, stock } = newProduct;
    if (!name || !price || !stock) return;

    const newId = products.length
      ? Math.max(...products.map((p) => p.id)) + 1
      : 1;
    setProducts([
      ...products,
      { id: newId, name, price: parseFloat(price), stock: parseInt(stock) },
    ]);
    setNewProduct({ name: "", price: "", stock: "" });
  };

  const confirmDelete = (id) => {
    setDeleteTarget(id);
  };

  const deleteProduct = () => {
    if (deleteTarget !== null) {
      setProducts(products.filter((p) => p.id !== deleteTarget));
      setDeleteTarget(null);
    }
  };

  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -100, opacity: 0 }}
      transition={{ type: "spring", stiffness: 80 }}
      className="pl-6 pt-6"
    >
      <h1 className="text-3xl font-bold mb-8">Inventory</h1>

      {/* Add New Product */}
      <div className="bg-white p-6 rounded-xl shadow mb-8 flex flex-col sm:flex-row gap-4 items-end">
        <input
          type="text"
          placeholder="Product Name"
          className="border px-3 py-2 rounded w-full sm:w-1/3"
          value={newProduct.name}
          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          className="border px-3 py-2 rounded w-full sm:w-1/6"
          value={newProduct.price}
          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
        />
        <input
          type="number"
          placeholder="Stock"
          className="border px-3 py-2 rounded w-full sm:w-1/6"
          value={newProduct.stock}
          onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
        />
        <button
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          onClick={addProduct}
        >
          Add Product
        </button>
      </div>

      {/* Product List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {products.map((product) => (
            <motion.div
              key={product.id}
              className="bg-white p-6 rounded-xl shadow flex flex-col justify-between relative"
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <div>
                <h2 className="font-semibold text-lg">{product.name}</h2>
                <p className="text-gray-600">Price: ${product.price}</p>
                <p
                  className={`text-sm ${
                    product.stock === 0 ? "text-red-600" : "text-gray-500"
                  }`}
                >
                  Stock: {product.stock}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <input
                  type="number"
                  placeholder="New stock"
                  className="border px-2 py-1 rounded w-24"
                  value={editStock[product.id] || ""}
                  onChange={(e) => handleStockChange(product.id, e.target.value)}
                />
                <button
                  className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
                  onClick={() => updateStock(product.id)}
                >
                  Update
                </button>

                <button
                  className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700 ml-auto"
                  onClick={() => confirmDelete(product.id)}
                >
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteTarget !== null && (
          <motion.div
            className="absolute inset-0 bg-gray-500 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-xl p-6 w-80 text-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 150 }}
            >
              <h2 className="text-xl font-semibold mb-4">Confirm Delete</h2>
              <p className="mb-6">
                Please confirm to delete product!!
              </p>
              <div className="flex justify-center gap-4">
                <button
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                  onClick={deleteProduct}
                >
                  Yes, Delete
                </button>
                <button
                  className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
                  onClick={() => setDeleteTarget(null)}
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default Inventory;