import axios from "axios";
import { useEffect, useState } from "react";
import Layout from "../components/Layout";

export default function Dashboard() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    axios.get("https://backend-tt1d.onrender.com/api/books/all")
      .then(res => setBooks(res.data));
  }, []);

  return (
    <>
     <Layout>
      <h1>Library Books</h1>
      {books.map(b => (
        <div key={b._id}>{b.title} - {b.author}</div>
      ))}
     </Layout>
    </>
  );
}
