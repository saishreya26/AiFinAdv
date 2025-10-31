import React, { useEffect, useState } from "react";
import { Pie, Line, Bar } from "react-chartjs-2";
import "../styles/Dashboard.css";
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const [data, setData] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://localhost:5000/users/dashboard_summary", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.ok ? res.json() : Promise.reject("Network error"))
      .then(setData)
      .catch((err) => console.error(err));
  }, [token]);

  if (!data) return <div className="dashboard-container">Loading…</div>;

  const transactions = data.transactions || [];
  const goals = data.goals || [];
  const assets = data.assets || [];
  const debts = data.debts || [];

  // Transaction line chart
  const txLineData = {
    labels: transactions.map((t) => new Date(t.date).toLocaleDateString()),
    datasets: [{ label: "Transaction Amount", data: transactions.map((t) => t.amount), fill: false, borderColor: "#4f46e5", tension: 0.3 }],
  };

  // Assets pie chart
  const assetsPieData = {
    labels: assets.map((a) => a.name),
    datasets: [{ data: assets.map((a) => a.value), backgroundColor: ["#34d399", "#60a5fa", "#fbbf24", "#f87171"] }],
  };

  // Debts pie chart
  const debtsPieData = {
    labels: debts.map((d) => d.name),
    datasets: [{ data: debts.map((d) => d.amount), backgroundColor: ["#f87171", "#fbbf24", "#60a5fa", "#34d399"] }],
  };

  // Goals bar chart
  const goalsBarData = {
    labels: goals.map((g) => g.goal_name),
    datasets: [
      { label: "Current Amount", data: goals.map((g) => g.current_amount), backgroundColor: "#4f46e5" },
      { label: "Target Amount", data: goals.map((g) => g.target_amount), backgroundColor: "#60a5fa" },
    ],
  };

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-header">User Dashboard</h1>

      <div className="dashboard-grid">
        <div className="dashboard-block">
          <div className="block-header">Transactions Over Time</div>
          <div className="chart-container">
            <Line data={txLineData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
          </div>
        </div>

        <div className="dashboard-block">
          <div className="block-header">Assets Distribution</div>
          <div className="chart-container">
            <Pie data={assetsPieData} />
          </div>
        </div>

        <div className="dashboard-block">
          <div className="block-header">Debts Distribution</div>
          <div className="chart-container">
            <Pie data={debtsPieData} />
          </div>
        </div>

        <div className="dashboard-block">
          <div className="block-header">Goals Progress</div>
          <div className="chart-container">
            <Bar data={goalsBarData} options={{ responsive: true, plugins: { legend: { position: "top" } } }} />
          </div>
        </div>
      </div>
    </div>
  );
}
