import React from "react";

import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const login = () => {
    axios
      .post("http://localhost:5000/api/auth/login", form)
      .then(() => {
        alert("Login Successful");
        navigate("/dashboard");
      })
      .catch(() => alert("Invalid Credentials"));
  };

  return (
    <div className="glass form">
      <h2>Admin Login</h2>
      <input
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button onClick={login}>Login</button>
    </div>
  );
}
