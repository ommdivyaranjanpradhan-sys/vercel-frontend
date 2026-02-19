import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const register = async () => {
    if (!form.name || !form.email || !form.password) {
      alert("All fields are required");
      return;
    }

    if (form.password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "https://backend-tt1d.onrender.com/api/users/register",
        {
          ...form,
          role: "admin", // Force admin creation
        }
      );

      alert(res.data.msg || "Registration completed");

      if (res.data.msg?.toLowerCase().includes("success")) {
        navigate("/");
      }
    } catch (error) {
      alert(
        error.response?.data?.msg || "Server error. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Admin Account</h2>
        <p>This page is only for system administrator</p>

        <div className="form-group">
          <input
            name="name"
            placeholder="Admin Name"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <input
            type="email"
            name="email"
            placeholder="Admin Email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />
        </div>

        <button className="auth-btn" onClick={register} disabled={loading}>
          {loading ? "Creating Account..." : "Create Admin Account"}
        </button>
      </div>
    </div>
  );
}
