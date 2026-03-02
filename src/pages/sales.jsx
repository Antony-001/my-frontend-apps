import React, { useContext } from "react";
import { POSContext } from "../components/poscontext";

function Sales() {
  const { sales } = useContext(POSContext);

  const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Sales History</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <p className="text-gray-500">Total Sales</p>
          <h2 className="text-xl font-bold">{sales.length}</h2>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p className="text-gray-500">Total Revenue</p>
          <h2 className="text-xl font-bold">${totalRevenue.toFixed(2)}</h2>
        </div>
      </div>

      {/* Sales List */}
      {sales.length === 0 ? (
        <div className="bg-white p-6 rounded shadow text-center text-gray-500">
          No sales recorded yet.
        </div>
      ) : (
        <div className="space-y-4">
          {sales.map((sale) => (
            <div
              key={sale.id}
              className="bg-white p-4 rounded shadow"
            >
              <div className="flex justify-between mb-2">
                <span className="font-semibold">
                  {new Date(sale.date).toLocaleString()}
                </span>
                <span className="font-bold text-green-600">
                  ${sale.total.toFixed(2)}
                </span>
              </div>

              <div className="border-t pt-2">
                {sale.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between text-sm text-gray-600"
                  >
                    <span>
                      {item.name} x {item.quantity}
                    </span>
                    <span>
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Sales;