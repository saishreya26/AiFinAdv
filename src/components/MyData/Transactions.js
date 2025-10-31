import React, { useState } from "react";

function Transactions() {
  const [form, setForm] = useState({
    transaction_date: "",
    description: "",
    transaction_type: "Income",
    amount: "",
    category: "Other",
  });
  const [file, setFile] = useState(null);
  const [uploadMessage, setUploadMessage] = useState(""); // ✅ state for upload message

  const categoryOptions = {
    Income: ["Salary", "Bonus", "Interest", "Dividends", "Rental", "Side Hustle", "Other"],
    Expense: ["Housing", "Transportation", "Food", "Utilities", "Insurance", "Healthcare", "Entertainment", "Shopping", "Education", "Personal Care", "Other"],
    Investment: ["Stocks", "Bonds", "Mutual Funds", "ETFs", "Crypto", "Real Estate", "Retirement", "Other"],
    Transfer: ["To Savings", "From Savings", "Between Accounts", "Other"]
  };

  const token = localStorage.getItem("token");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/users/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      alert(data.message);
      setForm({
        transaction_date: "",
        description: "",
        transaction_type: "Income",
        amount: "",
        category: "Other",
      });
    } catch (err) {
      console.error("Error adding transaction:", err);
    }
  };

  const handleFileUpload = async () => {
    if (!file) return alert("Please select a file first!");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("http://localhost:5000/users/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json();
        setUploadMessage(`❌ Upload failed: ${errData.message || res.statusText}`);
        return;
      }

      const data = await res.json();
      setUploadMessage(`✅ ${data.message}`);
      setFile(null); // clear file
    } catch (err) {
      console.error("Error uploading file:", err);
      setUploadMessage("❌ Upload failed. Please try again.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Record Transaction</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="date"
          name="transaction_date"
          value={form.transaction_date}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          required
        />

        <select
          name="transaction_type"
          value={form.transaction_type}
          onChange={handleChange}
        >
          <option>Income</option>
          <option>Expense</option>
          <option>Investment</option>
          <option>Transfer</option>
        </select>

        <select name="category" value={form.category} onChange={handleChange}>
          {categoryOptions[form.transaction_type].map((c, i) => (
            <option key={i}>{c}</option>
          ))}
        </select>

        <button type="submit">Add</button>
      </form>

      <h3>Upload GPay File</h3>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleFileUpload}>Upload</button>

      {uploadMessage && (
        <p style={{ color: uploadMessage.startsWith("✅") ? "green" : "red" }}>
          {uploadMessage}
        </p>
      )}
    </div>
  );
}

export default Transactions;
