import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale);

function Dashboard() {
  const data = {
    labels: ["AWS", "Azure", "GCP"],
    datasets: [
      {
        label: "Cost",
        data: [50, 45, 40],
        backgroundColor: ["blue", "green", "orange"],
      },
    ],
  };

  return (
    <div>

      <div className="card"><h2>📊 Cost Graph</h2><Bar data={data} /></div>

      <div className="card">
        <h2>📋 Comparison Table</h2>
        <table className="table">
          <tr><th>Cloud</th><th>Cost</th></tr>
          <tr><td>AWS</td><td>₹50</td></tr>
          <tr><td>Azure</td><td>₹45</td></tr>
          <tr><td>GCP</td><td>₹40</td></tr>
        </table>
      </div>

      <div className="card"><h2>💡 AI Recommendation</h2><p>👉 Use GCP (low cost)</p></div>

      <div className="card"><h2>🚦 Traffic Status</h2><p>Medium Load</p></div>

      <div className="card"><h2>🧾 Billing Summary</h2><p>Total ₹135</p></div>

      <div className="card"><h2>📅 Usage History</h2><p>VM started, storage added</p></div>

      <div className="card"><h2>🌍 Region</h2><p>India (Mumbai)</p></div>

      <div className="card"><h2>⚙ Services Enabled</h2><p>VM, Storage, DB</p></div>

      <div className="card"><h2>📈 Performance</h2><p>Stable</p></div>

      <div className="card"><h2>🧠 AI Insights</h2><p>Reduce AWS usage</p></div>

      <div className="card"><h2>⚡ Load Status</h2><p>Balanced</p></div>

      <div className="card"><h2>🔐 Security Status</h2><p>Safe</p></div>

      <div className="card"><h2>📡 Network</h2><p>Good connectivity</p></div>

      <div className="card"><h2>📊 Resource Usage</h2><p>Moderate</p></div>

      <div className="card"><h2>🧪 Test Mode</h2><p>Enabled</p></div>

      <div className="card"><h2>📦 Backup Status</h2><p>Active</p></div>

      <div className="card"><h2>🔄 Sync Status</h2><p>Synced</p></div>

      <div className="card"><h2>📍 Location</h2><p>Asia</p></div>

      <div className="card"><h2>💻 Instance Type</h2><p>t2.micro</p></div>

      <div className="card"><h2>📉 Cost Optimization</h2><p>Switch to GCP</p></div>

    </div>
  );
}

export default Dashboard;