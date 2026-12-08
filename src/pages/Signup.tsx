
import { useState } from "react";
import { Link } from "react-router-dom";

type SignupForm = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

function Signup() {
  const [formData, setFormData] = useState<SignupForm>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Check password confirmation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/signup`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            password: formData.password,
          }),
        }
      );

      const data: { message: string } = await response.json();

      if (!response.ok) {
        setError(data.message || "Signup failed.");
        return;
      }

      setSuccess("Account created successfully! You can now log in.");

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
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
          Create Account
        </h1>

        <p className="text-center text-stone-600 mt-3">
          Join the ELORA experience.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
          <div>
            <label className="block text-sm text-stone-700 mb-2">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
              className="w-full bg-white border border-stone-300 p-3 outline-none focus:border-stone-800"
            />
          </div>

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
              placeholder="Create a password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
              minLength={8}
              className="w-full bg-white border border-stone-300 p-3 outline-none focus:border-stone-800"
            />
          </div>

          <div>
            <label className="block text-sm text-stone-700 mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  confirmPassword: e.target.value,
                })
              }
              required
              className="w-full bg-white border border-stone-300 p-3 outline-none focus:border-stone-800"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          {success && (
            <p className="text-sm text-green-700">{success}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-stone-800 text-white py-3 mt-2 hover:bg-stone-700 transition disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <p className="text-center text-sm text-stone-600 mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-stone-800 underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}

export default Signup;
