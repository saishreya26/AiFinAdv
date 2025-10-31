import React, { useState } from "react";
import axios from "axios";
import "../styles/Form.css";

function Investments() {
  const [investment, setInvestment] = useState({ type: "", amount: "", returns: "" });

  const handleChange = (e) => setInvestment({ ...investment, [e.target.name]: e.target.value });

  const saveInvestment = async () => {
    try {
      const res = await axios.post("http://localhost:5000/investments", investment, {
        headers: { "Content-Type": "application/json" },
      });
      alert(res.data.message);
    } catch (error) {
      alert("Error saving investment");
    }
  };

  return (
    <div className="form-container">
      <h2>Add Investment</h2>
      <input name="type" placeholder="Investment Type (Stocks, Mutual Fund)" onChange={handleChange} value={investment.type} />
      <input name="amount" type="number" placeholder="Amount" onChange={handleChange} value={investment.amount} />
      <input name="returns" type="number" placeholder="Expected Returns (%)" onChange={handleChange} value={investment.returns} />
      <button className="btn" onClick={saveInvestment}>Save Investment</button>
    </div>
  );
}

export default Investments;
