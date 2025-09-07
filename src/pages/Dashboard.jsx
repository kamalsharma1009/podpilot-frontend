import React, { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { user, accessToken, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!accessToken) navigate("/login");
  }, [accessToken, navigate]);

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <button onClick={logout} className="px-4 py-2 bg-red-500 text-white rounded">Logout</button>
        </div>
        <p className="mt-4">Welcome, {user?.name || user?.email || "Podcaster"}!</p>

        <div className="mt-6">
          <p className="text-sm text-slate-600">This is a placeholder dashboard. Next steps: list podcasts, create episode, editor, notes, tags.</p>
        </div>
      </div>
    </div>
  );
}
