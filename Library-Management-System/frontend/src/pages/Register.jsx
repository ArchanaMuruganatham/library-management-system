import React from "react";

import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({});

  const register = () => {
    axios
      .post("http://localhost:5000/api/auth/register", form)
      .then(() => alert("Admin Registered"));
  };

  return (
    <div className="glass form">
      <h2>Register Admin</h2>
      <input
        placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button onClick={register}>Register</button>
    </div>
  );
}
