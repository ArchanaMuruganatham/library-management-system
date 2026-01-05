import React from "react";

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState({});

  useEffect(() => {
    axios.get(`http://localhost:5000/api/books?q=&page=1`).then((res) => {
      const found = res.data.find((b) => b._id === id);
      setBook(found || {});
    });
  }, [id]);

  const update = () => {
    axios.put(`http://localhost:5000/api/books/${id}`, book).then(() => {
      alert("Book Updated");
      navigate("/");
    });
  };

  return (
    <div className="glass form">
      <h2>Edit Book</h2>
      <input
        value={book.title || ""}
        onChange={(e) => setBook({ ...book, title: e.target.value })}
      />
      <input
        value={book.author || ""}
        onChange={(e) => setBook({ ...book, author: e.target.value })}
      />
      <input
        value={book.price || ""}
        onChange={(e) => setBook({ ...book, price: e.target.value })}
      />
      <button onClick={update}>Update</button>
    </div>
  );
}
