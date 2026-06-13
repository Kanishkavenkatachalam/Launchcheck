import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Layout from "./components/Layout";

import {
  AuthProvider,
  LoginPage,
  SignupPage,
  Dashboard,
} from "./auth/auth";

import ProtectedRoute from "./auth/ProtectedRoute";

import Home from "./pages/Home";
import Analyze from "./pages/Analyze";
import Compare from "./pages/Compare";
import FinancialForecast from "./pages/FinancialForecast";
import Result from "./pages/Result";

export default function App() {
  return (
    <Router>
      <AuthProvider>

        <Layout>

          <Routes>

            {/* PUBLIC ROUTES */}
            <Route path="/" element={<Home />} />

            <Route path="/login" element={<LoginPage />} />

            <Route path="/signup" element={<SignupPage />} />

            {/* PROTECTED ROUTES */}

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/analyze"
              element={
                <ProtectedRoute>
                  <Analyze />
                </ProtectedRoute>
              }
            />

            <Route
              path="/forecast"
              element={
                <ProtectedRoute>
                  <FinancialForecast />
                </ProtectedRoute>
              }
            />

            <Route
              path="/compare"
              element={
                <ProtectedRoute>
                  <Compare />
                </ProtectedRoute>
              }
            />

            <Route
              path="/results"
              element={
                <ProtectedRoute>
                  <Result />
                </ProtectedRoute>
              }
            />

            {/* FALLBACK */}
            <Route path="*" element={<Navigate to="/" />} />

          </Routes>

        </Layout>

      </AuthProvider>
    </Router>
  );
}