import React, { useContext, useEffect, useMemo, useState } from "react";
import { POSContext } from "../components/poscontext";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Dashboard() {
  const { products = [], sales = [] } = useContext(POSContext);

  const [animatedSales, setAnimatedSales] = useState(0);
  const [animatedTransactions, setAnimatedTransactions] = useState(0);

  const todayString = useMemo(
    () => new Date().toDateString(),
    []
  );

  const { todaysSales, todaysTransactions } = useMemo(() => {
    const todaySales = sales.filter(
      sale =>
        new Date(sale.date).toDateString() === todayString
    );

    return {
      todaysSales: todaySales.reduce(
        (sum, sale) => sum + (sale.total || 0),
        0
      ),
      todaysTransactions: todaySales.length
    };
  }, [sales, todayString]);

  const totalProducts = useMemo(() => {
    return products.reduce(
      (sum, product) => sum + (product.stock || 0),
      0
    );
  }, [products]);


  const chartData = useMemo(() => {
    const grouped = {};

    sales.forEach(sale => {
      const date = new Date(sale.date).toLocaleDateString();
      if (!grouped[date]) {
        grouped[date] = 0;
      }
      grouped[date] += sale.total || 0;
    });

    return Object.entries(grouped).map(([date, total]) => ({
      date,
      total
    }));
  }, [sales]);


  useEffect(() => {
    if (todaysSales === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAnimatedSales(0);
      setAnimatedTransactions(todaysTransactions);
      return;
    }

    let salesStart = 0;
    let txnStart = 0;

    const salesStep = Math.max(
      Math.ceil(todaysSales / 50),
      1
    );

    const salesInterval = setInterval(() => {
      salesStart += salesStep;
      if (salesStart >= todaysSales) {
        salesStart = todaysSales;
        clearInterval(salesInterval);
      }
      setAnimatedSales(salesStart);
    }, 20);

    const txnInterval = setInterval(() => {
      txnStart += 1;
      if (txnStart >= todaysTransactions) {
        txnStart = todaysTransactions;
        clearInterval(txnInterval);
      }
      setAnimatedTransactions(txnStart);
    }, 40);

    return () => {
      clearInterval(salesInterval);
      clearInterval(txnInterval);
    };
  }, [todaysSales, todaysTransactions]);

  const formatCurrency = value =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    }).format(value);


  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="pl-6 pt-6"
    >
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <DashboardCard
          title="Today's Sales"
          value={formatCurrency(animatedSales)}
        />

        <DashboardCard
          title="Transactions"
          value={animatedTransactions}
        />

        <DashboardCard
          title="Products in Stock"
          value={totalProducts}
        />

      </div>

  
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        <ChartCard title="Daily Sales (Bar)">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={value => formatCurrency(value)} />
              <Bar dataKey="total" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Sales Trend (Line)">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={value => formatCurrency(value)} />
              <Line
                type="monotone"
                dataKey="total"
                stroke="#16a34a"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

      </div>
    </motion.div>
  );
}

function DashboardCard({ title, value }) {
  return (
    <motion.div
      className="bg-gray-200 p-6 rounded-xl shadow hover:shadow-lg transition"
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
    >
      <h2 className="text-gray-600 font-semibold">{title}</h2>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </motion.div>
  );
}

function ChartCard({ title, children }) {
  return (
    <motion.div
      className="bg-white p-6 rounded-xl shadow"
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
    >
      <h2 className="font-semibold mb-4">{title}</h2>
      {children}
    </motion.div>
  );
}

export default Dashboard;