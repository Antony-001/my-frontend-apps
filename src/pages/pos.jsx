import React, { useState, useContext } from "react";
import { POSContext } from "../components/poscontext";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";

function POS() {
  const { products, setProducts, addSale } = useContext(POSContext);

  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [cashReceived, setCashReceived] = useState("");

  {/*CART FUNCTIONS*/}

  const addToCart = (product) => {
    if (product.stock <= 0) return;

    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }

    setProducts(
      products.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock - 1 } : p
      )
    );
  };

  const removeFromCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (!existing) return;

    if (existing.quantity === 1) {
      setCart(cart.filter((item) => item.id !== product.id));
    } else {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
      );
    }

    setProducts(
      products.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock + 1 } : p
      )
    );
  };

  {/* CALCULATIONS */}

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const change =
    paymentMethod === "Cash"
      ? (parseFloat(cashReceived || 0) - total).toFixed(2)
      : 0;

  {/* PRINT RECEIPT*/}

  const printReceipt = (sale) => {
    const receiptWindow = window.open("", "PRINT", "height=600,width=400");

    receiptWindow.document.write(`
      <html>
        <head>
          <title>Receipt</title>
          <style>
            body { font-family: Arial; padding:20px; }
            h1 { text-align:center; }
            .line { display:flex; justify-content:space-between; }
            hr { margin:10px 0; }
          </style>
        </head>
        <body>
          <h1>Clothing Store</h1>
          <p>Date: ${new Date().toLocaleString()}</p>
          <hr/>
    `);

    sale.items.forEach((item) => {
      receiptWindow.document.write(`
        <div class="line">
          <span>${item.name} x ${item.quantity}</span>
          <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
      `);
    });

    receiptWindow.document.write(`
          <hr/>
          <div class="line">
            <strong>Total:</strong>
            <strong>$${sale.total.toFixed(2)}</strong>
          </div>
          <div class="line">
            <span>Payment:</span>
            <span>${sale.paymentMethod}</span>
          </div>
    `);

    if (sale.paymentMethod === "Cash") {
      receiptWindow.document.write(`
        <div class="line">
          <span>Cash:</span>
          <span>$${sale.cashReceived.toFixed(2)}</span>
        </div>
        <div class="line">
          <span>Change:</span>
          <span>$${sale.change.toFixed(2)}</span>
        </div>
      `);
    }

    receiptWindow.document.write(`
          <hr/>
          <p style="text-align:center;">Thank you!</p>
        </body>
      </html>
    `);

    receiptWindow.document.close();
    receiptWindow.focus();
    receiptWindow.print();
  };

  {/*  CHECKOUT*/}

  const handleCheckout = () => {
    if (cart.length === 0) return;

    if (paymentMethod === "Cash" && parseFloat(cashReceived) < total) {
      alert("Insufficient cash!");
      return;
    }

    const sale = {
      id: crypto.randomUUID(),
date: new Date().toISOString(),
      paymentMethod,
      items: cart,
      total,
      cashReceived:
        paymentMethod === "Cash" ? parseFloat(cashReceived) : 0,
      change:
        paymentMethod === "Cash"
          ? parseFloat(cashReceived) - total
          : 0,
    };

    addSale(sale);

    printReceipt(sale);

    alert("Payment Successful!");

    setCart([]);
    setCashReceived("");
  };

  {/*UI*/}

  return (
    <motion.div className="pt-6">
      <h1 className="text-3xl font-bold mb-8">Point of Sale</h1>

      <div className="grid lg:grid-cols-2 gap-8">

        {/* PRODUCTS */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Products</h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {products.map((product) => (
              <div key={product.id} className="border rounded-lg p-4">
                <h3 className="font-semibold">{product.name}</h3>
                <p>${product.price}</p>
                <p>Stock: {product.stock}</p>

                <button
                  onClick={() => addToCart(product)}
                  disabled={product.stock === 0}
                  className="mt-3 w-full bg-blue-600 text-white py-1 rounded"
                >
                  Add
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* CART */}
        <div className="bg-white p-6 rounded-xl shadow flex flex-col">
          <h2 className="text-xl font-semibold mb-4">Cart</h2>

          <div className="flex-1 space-y-2">
            {cart.length === 0 && <p>No items added</p>}

            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b py-2"
              >
                <div>
                  {item.name} x {item.quantity}
                </div>

                <div className="flex gap-2">
                  <button onClick={() => removeFromCart(item)}>-</button>
                  <button
                    onClick={() =>
                      addToCart(products.find((p) => p.id === item.id))
                    }
                  >
                    +
                  </button>
                </div>

                <div>${(item.price * item.quantity).toFixed(2)}</div>
              </div>
            ))}
          </div>

          {/* TOTAL */}
          <h3 className="font-bold mt-4">
            Total: ${total.toFixed(2)}
          </h3>

          {/* PAYMENT METHOD */}
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="border p-2 mt-3"
          >
            <option>Cash</option>
            <option>Card</option>
          </select>

          {/* CASH INPUT */}
          {paymentMethod === "Cash" && (
            <div className="mt-2">
              <input
                type="number"
                placeholder="Cash Received"
                value={cashReceived}
                onChange={(e) => setCashReceived(e.target.value)}
                className="border p-2 w-full"
              />
              <p>Change: ${change >= 0 ? change : "0.00"}</p>
            </div>
          )}

          {/* CHECKOUT */}
          <button
            onClick={handleCheckout}
            disabled={cart.length === 0}
            className="mt-4 w-full bg-green-600 text-white py-2 rounded"
          >
            Checkout
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default POS;