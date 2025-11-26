/*
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Register from "./Register";

function Login() {
  const [showRegister, setShowRegister] = useState(false);
  const [user, setUser] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", user);
      localStorage.setItem("token", res.data.token);
      setMessage("Login successful!");
      navigate("/catalogue");
    } catch (err) {
      setMessage("Login failed: " + (err.response?.data?.message || "Server error"));
    }
  };

  const handleRegisterClick = () => {
    setShowRegister(true);
  };

  if (showRegister) {
    return <Register />;
  }

  return (
    <div style={styles.container}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Login</button>
        <button type="button" onClick={handleRegisterClick}>Register</button>
      </form>
      <p>{message}</p>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", padding: "20px" },
  form: { display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", width: "250px", margin: "auto" }
};

export default Login;
*/ 

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Register from "./Register";

function Login() {
  const [showRegister, setShowRegister] = useState(false);
  const [user, setUser] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", user);
      localStorage.setItem("token", res.data.token);
      setMessage("✅ Login successful!");
      navigate("/catalogue");
    } catch (err) {
      setMessage("❌ " + (err.response?.data?.message || "Server error"));
    }
  };

  if (showRegister) return <Register />;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.buttonPrimary}>Login</button>
          <button
            type="button"
            style={styles.buttonSecondary}
            onClick={() => setShowRegister(true)}
          >
            Create Account
          </button>
        </form>
        <p style={styles.message}>{message}</p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex", justifyContent: "center", alignItems: "center",
    height: "100vh", background: "linear-gradient(135deg, #89f7fe, #66a6ff)"
  },
  card: {
    background: "white", padding: "40px", borderRadius: "20px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.2)", width: "320px", textAlign: "center"
  },
  title: { marginBottom: "20px", color: "#333" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  input: {
    padding: "10px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "16px"
  },
  buttonPrimary: {
    background: "#007bff", color: "white", padding: "10px", border: "none",
    borderRadius: "8px", cursor: "pointer", fontWeight: "bold"
  },
  buttonSecondary: {
    background: "#e9ecef", border: "none", padding: "10px",
    borderRadius: "8px", cursor: "pointer"
  },
  message: { marginTop: "10px", color: "#333" }
};

export default Login;
