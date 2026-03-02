import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/sidebar";
import Dashboard from "./pages/dashboard";
import POS from "./pages/pos";
import Inventory from "./pages/inventories";
import Sales from "./pages/sales";
import Login from "./pages/login";

import  POSProvider  from "./components/poscontext";
import { AuthProvider } from "./components/authContext";
import ProtectedRoute from "./components/protectedRoute";

function App() {
  return (
    <AuthProvider>
      <POSProvider>
        <Router>
          <Routes>

            {/* Public Route */}
            <Route path="/login" element={<Login />} />

            {/* Protected Layout */}
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <div className="min-h-screen bg-blue-300 flex">
                    <Sidebar />

                    <div className="flex-1 p-6">
                      <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/pos" element={<POS />} />
                        <Route path="/inventory" element={<Inventory />} />
                        <Route path="/sales" element={<Sales />} />
                      </Routes>
                    </div>
                  </div>
                </ProtectedRoute>
              }
            />

          </Routes>
        </Router>
      </POSProvider>
    </AuthProvider>
  );
}

export default App;