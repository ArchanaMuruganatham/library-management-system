import React from "react";

import { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "../components/BookCard";

export default function Home() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/books")
      .then((res) => setBooks(res.data));
  }, []);

  const deleteBook = (id) => {
    axios
      .delete(`http://localhost:5000/api/books/${id}`)
      .then(() => setBooks(books.filter((b) => b._id !== id)));
  };

  return (
    <div className="grid">
      {books.map((book) => (
        <BookCard key={book._id} book={book} onDelete={deleteBook} />
      ))}
    </div>
  );
}
