import React from "react";

import { useState } from "react";
import axios from "axios";

export default function AddBook() {
  const [book, setBook] = useState({});

  const submit = () => {
    axios
      .post("http://localhost:5000/api/books", book)
      .then(() => alert("Book Added"));
  };

  return (
    <div className="glass form">
      <input
        placeholder="Title"
        onChange={(e) => setBook({ ...book, title: e.target.value })}
      />
      <input
        placeholder="Author"
        onChange={(e) => setBook({ ...book, author: e.target.value })}
      />
      <input
        placeholder="Price"
        onChange={(e) => setBook({ ...book, price: e.target.value })}
      />
      <button onClick={submit}>Add Book</button>
    </div>
  );
}
