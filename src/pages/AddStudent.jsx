import Layout from "../components/Layout";
import { useState } from "react";
import axios from "axios";

export default function AddStudent() {
  const [form, setForm] = useState({ name: "", mobile: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addStudent = async () => {
    if (!form.name || !form.mobile) return alert("Fill all fields");

    await axios.post("https://backend-tt1d.onrender.com/api/students/add", form);
    alert("Student Added Successfully");
    setForm({ name: "", mobile: "" });
  };

  return (
    <Layout>
      <div className="form-page">

        <h2 className="form-title">👨‍🎓 Add Student</h2>

        <div className="form-card">

          <div className="form-group">
            <label>Student Name</label>
            <input name="name" value={form.name} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Mobile Number</label>
            <input name="mobile" value={form.mobile} onChange={handleChange} />
          </div>

          <div className="form-actions">
            <button className="btn btn-primary" onClick={addStudent}>
              ➕ Add Student
            </button>
          </div>

        </div>
      </div>
    </Layout>
  );
}
