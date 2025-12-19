import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../components/AuthContext";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Login({ openSignup, openForgot,onLoginSuccess }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const handleLogin = async (e) => {
    e.preventDefault();
  
    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
  
      const data = await response.json();
  
      if (response.ok) {
        alert("" + data.message);
        login();
        onLoginSuccess(); // 👈 callback to go to details
        navigate("/");

      } else {
        alert("" + data.message);
      }
      } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };
  

  return (
    <form onSubmit={handleLogin}>
      <input className="input-field" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <div style={{ position: "relative" }}>
      <input className="input-field"    type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
       <span
          onClick={() => setShowPassword(!showPassword)}
          style={{
            position: "absolute",
            top: "50%",
            right: "10px",
            transform: "translateY(-50%)",
            cursor: "pointer",
            color: "#333"
          }}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>
      <button className="auth-button" type="submit">Login</button>
      
      {/* 🔹 Fix: Prevent Redirect & Switch Modals Correctly */}
      <center>
  <p>
    <button type="button" onClick={openSignup} style={{ background: "none", border: "none", color: "blue" }}>
      Don't have an account? Sign Up
    </button>
  </p>
  <p>
    <button type="button" onClick={openForgot} style={{ background: "none", border: "none", color: "blue" }}>
      Forgot Password?
    </button>
  </p>
</center>

    </form>
  );
}
