import React, { useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

/**
 * Renders Google's button and calls backend with id_token.
 * Make sure VITE_GOOGLE_CLIENT_ID is set.
 */
export default function GoogleSignIn({ className }) {
  const ref = useRef(null);
  const { googleLogin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    if (!clientId) {
      console.warn("VITE_GOOGLE_CLIENT_ID not set");
      return;
    }

    function handleCredentialResponse(response) {
      // response.credential is the id_token (JWT)
      googleLogin(response.credential)
        .then(() => {
          navigate("/dashboard");
        })
        .catch((err) => {
          console.error("Google login failed", err);
          alert("Google login failed. Check console for details.");
        });
    }

    function render() {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: handleCredentialResponse,
        });

        // Render button into our div
        window.google.accounts.id.renderButton(ref.current, {
          theme: "outline",
          size: "large",
          width: 280,
        });

        // (optional) popup prompt:
        // window.google.accounts.id.prompt();
      } else {
        // Script might not be loaded yet — load and retry
        const s = document.createElement("script");
        s.src = "https://accounts.google.com/gsi/client";
        s.async = true;
        s.defer = true;
        s.onload = () => {
          if (window.google) render();
        };
        document.head.appendChild(s);
      }
    }

    render();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [googleLogin, navigate]);

  return <div ref={ref} className={className}></div>;
}
