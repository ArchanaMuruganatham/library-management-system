import React from "react";

import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, issued: 0, available: 0 });

  useEffect(() => {
    axios.get("http://localhost:5000/api/books").then((res) => {
      const total = res.data.length;
      const available = res.data.filter((b) => b.available).length;
      setStats({ total, available, issued: total - available });
    });
  }, []);

  return (
    <div className="grid">
      <div className="glass card">
        <h3>Total Books</h3>
        <h1>{stats.total}</h1>
      </div>
      <div className="glass card">
        <h3>Issued Books</h3>
        <h1>{stats.issued}</h1>
      </div>
      <div className="glass card">
        <h3>Available</h3>
        <h1>{stats.available}</h1>
      </div>
    </div>
  );
}
