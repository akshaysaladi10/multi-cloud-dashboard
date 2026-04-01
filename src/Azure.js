import React, { useState } from "react";

function Azure() {
  const [status, setStatus] = useState("Stopped");
  const [storage, setStorage] = useState(0);
  const [logs, setLogs] = useState([]);

  const startVM = () => {
    setStatus("Running");
    setLogs([...logs, "Azure VM Started"]);
  };

  const stopVM = () => {
    setStatus("Stopped");
    setLogs([...logs, "Azure VM Stopped"]);
  };

  const addStorage = () => {
    setStorage(storage + 10);
    setLogs([...logs, "Added 10GB Storage"]);
  };

  const cpu = Math.floor(Math.random() * 100);
  const cost = storage * 1.8 + (status === "Running" ? 45 : 0);

  return (
    <div>
      <h2>Azure Dashboard</h2>

      <p>Status: {status}</p>
      <button onClick={startVM}>Start</button>
      <button onClick={stopVM}>Stop</button>

      <p>Storage: {storage} GB</p>
      <button onClick={addStorage}>Add Storage</button>

      <p>CPU: {cpu}%</p>
      <p>Cost: ₹{cost}</p>

      <h4>Logs:</h4>
      <ul>
        {logs.map((log, i) => (
          <li key={i}>{log}</li>
        ))}
      </ul>
    </div>
  );
}

export default Azure;