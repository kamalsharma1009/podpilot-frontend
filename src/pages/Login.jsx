import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import GoogleSignIn from "../components/GoogleSignIn";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await login({ email, password });
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Login failed. Check credentials or backend.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-800 px-4">
      <div className="max-w-md w-full bg-white/5 p-8 rounded-lg">
        <h2 className="text-2xl text-white font-bold mb-4">Sign in</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" required className="w-full p-3 rounded bg-white/5 text-white" />
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" required className="w-full p-3 rounded bg-white/5 text-white" />
          <button disabled={loading} type="submit" className="w-full p-3 bg-emerald-500 rounded text-white font-medium">
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="mt-4">
          <p className="text-sm text-slate-300">Or sign in with</p>
          <div className="mt-2">
            <GoogleSignIn />
          </div>
        </div>

        <p className="mt-6 text-sm text-slate-300">Don't have an account? <Link to="/register" className="text-white underline">Register</Link></p>
      </div>
    </div>
  );
}
