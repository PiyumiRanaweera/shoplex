import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError(""); setBusy(true);
    try {
      await register(name, email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-16 bg-white p-8 rounded-2xl border border-gray-100">
      <h1 className="text-xl font-semibold text-gray-900 mb-1">Create your account</h1>
      <p className="text-sm text-gray-400 mb-6">Join Shoplex in seconds</p>

      {error && <div className="bg-rose-50 text-rose-600 text-sm rounded-lg px-3 py-2 mb-4">{error}</div>}

      <form onSubmit={submit} className="flex flex-col gap-3">
        <input
          required placeholder="Full name"
          value={name} onChange={e => setName(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-violet-200"
        />
        <input
          type="email" required placeholder="Email"
          value={email} onChange={e => setEmail(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-violet-200"
        />
        <input
          type="password" required placeholder="Password (min 8 characters)"
          minLength={8}
          value={password} onChange={e => setPassword(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-violet-200"
        />
        <button
          disabled={busy}
          className="bg-violet-600 text-white font-semibold py-2.5 rounded-lg hover:bg-violet-700 disabled:bg-gray-200 mt-2"
        >
          {busy ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="text-sm text-gray-400 mt-5 text-center">
        Already have an account? <Link to="/login" className="text-violet-600 font-medium">Log in</Link>
      </p>
    </div>
  );
}
