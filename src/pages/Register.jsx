// import React, { useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import { useNavigate, Link } from "react-router-dom";

// export default function Register() {
//   const { register } = useAuth();
//   const navigate = useNavigate();
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       await register({ name, email, password });
//       navigate("/dashboard");
//     } catch (err) {
//       console.error(err);
//       alert("Registration failed. Check console for details.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div>
//       <div>
//         <h2>Create account</h2>
//         <form onSubmit={handleSubmit}>
//           <input
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             placeholder="Full name"
//             required
//           />
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Email"
//             required
//           />
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Password"
//             required
//           />
//           <button disabled={loading} type="submit">
//             {loading ? "Creating..." : "Register"}
//           </button>
//         </form>
//         <p>
//           Already have an account? <Link to="/login">Sign in</Link>
//         </p>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      // Basic payload. If backend expects multipart for image, change accordingly.
      await register({ name, email, password });
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Registration failed. Check console for details.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-800 px-4">
      <div className="max-w-md w-full bg-white/5 p-8 rounded-lg">
        <h2 className="text-2xl text-white font-bold mb-4">Create account</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Full name" required className="w-full p-3 rounded bg-white/5 text-white" />
          <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" required className="w-full p-3 rounded bg-white/5 text-white" />
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" required className="w-full p-3 rounded bg-white/5 text-white" />
          <button disabled={loading} type="submit" className="w-full p-3 bg-emerald-500 rounded text-white font-medium">
            {loading ? "Creating..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-sm text-slate-300">Already have an account? <Link to="/login" className="text-white underline">Sign in</Link></p>
      </div>
    </div>
  );
}
