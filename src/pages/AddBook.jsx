import Layout from "../components/Layout";
import { useState } from "react";
import axios from "axios";

export default function AddBook() {
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    quantity: 1
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addBook = async () => {
    await axios.post("https://backend-tt1d.onrender.com/api/books/add", form);
    alert("Book Added Successfully");
    setForm({ title: "", author: "", category: "", quantity: 1 });
  };

  return (
    <Layout>

      <div className="form-page">

        <h2 className="form-title">➕ Add New Book</h2>

        <div className="form-card">

          <div className="form-row">

            <div className="form-group">
              <label>Book Title</label>
              <input
                name="title"
                value={form.title}
                placeholder="Enter book title"
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Author Name</label>
              <input
                name="author"
                value={form.author}
                placeholder="Enter author name"
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Category</label>
              <input
                name="category"
                value={form.category}
                placeholder="Eg: Programming, Science"
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Quantity</label>
              <input
                type="number"
                name="quantity"
                value={form.quantity}
                min="1"
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="form-actions">
            <button className="btn btn-primary" onClick={addBook}>
              💾 Save Book
            </button>
          </div>

        </div>

      </div>

    </Layout>
  );
}
