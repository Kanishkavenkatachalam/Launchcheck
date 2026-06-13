import React, { createContext, useContext, useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

/* =========================
   AUTH CONTEXT
========================= */

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("lc_user");
    if (savedUser) setUser(JSON.parse(savedUser));
    setLoading(false);
  }, []);

  const signup = (email, password) => {
    const users = JSON.parse(localStorage.getItem("lc_users") || "[]");

    const exists = users.find((u) => u.email === email);
    if (exists) throw new Error("User already exists");

    const newUser = { email, password };
    users.push(newUser);

    localStorage.setItem("lc_users", JSON.stringify(users));
    localStorage.setItem("lc_user", JSON.stringify(newUser));

    setUser(newUser);
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("lc_users") || "[]");

    const found = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) throw new Error("Invalid credentials");

    localStorage.setItem("lc_user", JSON.stringify(found));
    setUser(found);
  };

  const logout = () => {
    localStorage.removeItem("lc_user");
    setUser(null);

    // 🔥 IMPORTANT: clear UI/session-level leftovers
    sessionStorage.clear();
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

/* =========================
   PROTECTED ROUTE
========================= */

export const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  return children;
};

/* =========================
   IDEA STORAGE (FIXED)
   - now strictly per user
========================= */

export const saveIdea = (userEmail, idea) => {
  const all = JSON.parse(localStorage.getItem("lc_ideas") || "{}");

  if (!all[userEmail]) all[userEmail] = [];

  all[userEmail].push({
    ...idea,
    id: Date.now(),
  });

  localStorage.setItem("lc_ideas", JSON.stringify(all));
};

export const getIdeas = (userEmail) => {
  const all = JSON.parse(localStorage.getItem("lc_ideas") || "{}");
  return all[userEmail] || [];
};

/* =========================
   LOGIN PAGE
========================= */

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    try {
      login(email, password);

      // 🔥 ensure no leftover UI state leaks
      sessionStorage.clear();

      navigate("/dashboard");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-700">
      <div className="bg-white p-8 rounded-2xl w-[380px] shadow-xl">
        <h2 className="text-2xl font-bold mb-6">Login</h2>

        <input
          className="w-full mb-3 p-2 border rounded"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full mb-3 p-2 border rounded"
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <button
          onClick={handleLogin}
          className="w-full bg-black text-white py-2 rounded hover:opacity-80"
        >
          Login
        </button>

        <p className="text-sm mt-4">
          No account? <a href="/signup">Signup</a>
        </p>
      </div>
    </div>
  );
};

/* =========================
   SIGNUP PAGE
========================= */

export const SignupPage = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = () => {
    try {
      signup(email, password);

      sessionStorage.clear(); // 🔥 prevent leftover UI state

      navigate("/dashboard");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 to-slate-800">
      <div className="bg-white p-8 rounded-2xl w-[380px] shadow-xl">
        <h2 className="text-2xl font-bold mb-6">Create Account</h2>

        <input
          className="w-full mb-3 p-2 border rounded"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full mb-3 p-2 border rounded"
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <button
          onClick={handleSignup}
          className="w-full bg-indigo-600 text-white py-2 rounded"
        >
          Signup
        </button>
      </div>
    </div>
  );
};

/* =========================
   DASHBOARD (FIXED RESET LOGIC)
========================= */

export const Dashboard = () => {
  const { user, logout } = useAuth();
  const [ideas, setIdeas] = useState([]);

  useEffect(() => {
    if (user?.email) {
      setIdeas(getIdeas(user.email));
    } else {
      setIdeas([]); // 🔥 IMPORTANT RESET
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    setIdeas([]); // 🔥 clears UI instantly
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Your Ideas</h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      <div className="grid gap-4 mt-6">
        {ideas.length === 0 && (
          <p className="text-gray-400">
            No ideas yet. Create one in LaunchCheck.
          </p>
        )}

        {ideas.map((idea) => (
          <div key={idea.id} className="bg-slate-800 p-4 rounded-xl">
            <h2 className="font-semibold">{idea.idea}</h2>
            <p className="text-sm text-gray-400">
              Risk: {idea.risk}% ({idea.level})
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

/* =========================
   APP ROUTER
========================= */

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}