/*
import React, { useState } from "react";
import axios from "axios";

function Register() {
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
    const res = await axios.post("http://localhost:5000/api/auth/register", user);
      setMessage(res.data.message || "Registration successful!");
    } catch (err) {
      setMessage("Registration failed: " + (err.response?.data?.message || "Server error"));
    }
  };

  return (
    <div style={styles.container}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Register</button>
      </form>
      <p>{message}</p>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", padding: "20px" },
  form: { display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", width: "250px", margin: "auto" }
};

export default Register;
*/

import React, { useState } from "react";
import axios from "axios";

function Register() {
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", user);
      setMessage("✅ " + (res.data.message || "Registration successful!"));
    } catch (err) {
      setMessage("❌ " + (err.response?.data?.message || "Server error"));
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input type="text" name="name" placeholder="Name" onChange={handleChange} required style={styles.input}/>
          <input type="email" name="email" placeholder="Email" onChange={handleChange} required style={styles.input}/>
          <input type="password" name="password" placeholder="Password" onChange={handleChange} required style={styles.input}/>
          <button type="submit" style={styles.buttonPrimary}>Register</button>
        </form>
        <p style={styles.message}>{message}</p>
      </div>
    </div>
  );
}

const styles = {
  ...{
    page: {
      display: "flex", justifyContent: "center", alignItems: "center",
      height: "100vh", background: "linear-gradient(135deg, #ffecd2, #fcb69f)"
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
      background: "#28a745", color: "white", padding: "10px", border: "none",
      borderRadius: "8px", cursor: "pointer", fontWeight: "bold"
    },
    message: { marginTop: "10px", color: "#333" }
  }
};

export default Register;
