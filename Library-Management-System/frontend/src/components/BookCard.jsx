import React from "react";

import { Link } from "react-router-dom";

export default function BookCard({ book, onDelete }) {
  return (
    <div className="glass card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>₹{book.price}</p>
      <div>
        <Link to={`/edit/${book._id}`}>Edit</Link>
        <button onClick={() => onDelete(book._id)}>Delete</button>
      </div>
    </div>
  );
}
