import React from "react";

import { useState } from "react";
import axios from "axios";

export default function IssueBook() {
  const [data, setData] = useState({});

  const issue = () => {
    axios
      .post("http://localhost:5000/api/issues", data)
      .then(() => alert("Book Issued"));
  };

  return (
    <div className="glass form">
      <input
        placeholder="Book ID"
        onChange={(e) => setData({ ...data, bookId: e.target.value })}
      />
      <input
        placeholder="Issued To"
        onChange={(e) => setData({ ...data, issuedTo: e.target.value })}
      />
      <button onClick={issue}>Issue Book</button>
    </div>
  );
}
