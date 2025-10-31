import React, { useState } from "react";

function Assets() {
  const [form, setForm] = useState({
    type: "Cash",
    name: "",
    value: "",
    currency: "USD",
  });

  const token = localStorage.getItem("token"); // ✅ JWT token

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return alert("No user logged in!");

    try {
      const response = await fetch("http://localhost:5000/users/assets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // ✅ Add token in headers
        },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      alert(data.message);
      setForm({ type: "Cash", name: "", value: "", currency: "USD" });
    } catch (error) {
      console.error("Error adding asset:", error);
      alert("Error adding asset. Please try again.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Assets</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="Cash">Cash</option>
          <option value="Stocks">Stocks</option>
          <option value="Bonds">Bonds</option>
          <option value="Real Estate">Real Estate</option>
          <option value="Crypto">Crypto</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="text"
          name="name"
          value={form.name}
          placeholder="Asset Name"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="value"
          value={form.value}
          placeholder="Asset Value"
          onChange={handleChange}
          required
        />

        <select name="currency" value={form.currency} onChange={handleChange}>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="JPY">JPY</option>
          <option value="CAD">CAD</option>
          <option value="AUD">AUD</option>
          <option value="INR">INR</option>
        </select>

        <button type="submit">Add Asset</button>
      </form>
    </div>
  );
}

export default Assets;
