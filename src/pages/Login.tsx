
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

type LoginForm = {
  email: string;
  password: string;
};

type LoginResponse = {
  message: string;
  token?: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
};

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const from = location.state?.from;

  const [formData, setFormData] = useState<LoginForm>({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await fetch(
       `${import.meta.env.VITE_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data: LoginResponse = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed.");
        return;
      }

      if (!data.token || !data.user) {
        setError("Invalid server response. Please try again.");
        return;
      }

      login(data.token, data.user);

      navigate(
        from
          ? `${from.pathname}${from.search || ""}${from.hash || ""}`
          : "/profile",
        { replace: true }
      );
    } catch {
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F6F1] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md bg-[#EFEAE1] p-10">
        <h1 className="text-4xl font-serif text-stone-800 text-center">
          Welcome Back
        </h1>

        <p className="text-center text-stone-600 mt-3">
          Login to your ELORA account.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
          <div>
            <label className="block text-sm text-stone-700 mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
              className="w-full bg-white border border-stone-300 p-3 outline-none focus:border-stone-800"
            />
          </div>

          <div>
            <label className="block text-sm text-stone-700 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
              className="w-full bg-white border border-stone-300 p-3 outline-none focus:border-stone-800"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-stone-800 text-white py-3 mt-2 hover:bg-stone-700 transition disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-center text-sm text-stone-600 mt-4">
            Don't have an account?{" "}
            <Link to="/signup" className="text-stone-800 underline">
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}

export default Login;
