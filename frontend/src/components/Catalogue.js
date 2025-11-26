/*
import React, { useEffect, useState } from "react";
import axios from "axios";

function Catalogue() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch all books from backend
    const fetchBooks = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/books");
        setBooks(res.data);
      } catch (err) {
        console.error("Error fetching books:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Loading books...</p>;

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Book Catalogue</h2>
      {books.length === 0 ? (
        <p>No books available</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px" }}>
          {books.map((book) => (
            <div
              key={book.id} // assuming your books table has 'id'
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                width: "200px",
                borderRadius: "5px",
              }}
            >
              <h3>{book.title}</h3>
              <p>Author: {book.author}</p>
              <p>Price: ${book.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Catalogue;
*/

import React, { useEffect, useState } from "react";
import axios from "axios";

function Catalogue() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/books");
        setBooks(res.data);
      } catch (err) {
        console.error("Error fetching books:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Loading books...</p>;

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Book Catalogue</h2>
      <div style={styles.grid}>
        {books.map((book) => (
          <div key={book.id} style={styles.card}>
            <h3 style={styles.bookTitle}>{book.title}</h3>
            <p>👤 {book.author}</p>
            <p>💲 {book.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    textAlign: "center", background: "linear-gradient(135deg, #d4fc79, #96e6a1)",
    minHeight: "100vh", padding: "40px"
  },
  title: { marginBottom: "30px", color: "#222", fontSize: "28px" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px", justifyItems: "center"
  },
  card: {
    background: "white", padding: "20px", borderRadius: "15px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)", width: "220px",
    transition: "transform 0.3s", cursor: "pointer"
  },
  bookTitle: { marginBottom: "10px", color: "#007bff" }
};

export default Catalogue;
