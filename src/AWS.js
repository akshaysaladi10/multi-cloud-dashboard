import React, { useState, useEffect } from "react";

function AWS() {
  const [status, setStatus] = useState("Stopped");
  const [storage, setStorage] = useState(0);
  const [logs, setLogs] = useState([]);
  const [cpu, setCpu] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpu(Math.floor(Math.random() * 100));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const startVM = () => {
    setStatus("Running");
    setLogs([...logs, "AWS VM Started"]);
  };

  const stopVM = () => {
    setStatus("Stopped");
    setLogs([...logs, "AWS VM Stopped"]);
  };

  const [time, setTime] = useState(0);

useEffect(() => {
  if (status === "Running") {
    const t = setInterval(() => setTime(prev => prev + 1), 1000);
    return () => clearInterval(t);
  }
}, [status]);

  const addStorage = () => {
    setStorage(storage + 10);
    setLogs([...logs, "Added 10GB Storage"]);
  };

  const cost = storage * 2 + (status === "Running" ? 50 : 0);
  const health = 100 - cpu;

  return (
    <div className="card">
      <h2>☁ AWS Dashboard</h2>

      <p>Status: {status}</p>
      <button onClick={startVM}>Start</button>
      <button onClick={stopVM}>Stop</button>

      <p>Storage: {storage} GB</p>
      <button onClick={addStorage}>Add Storage</button>

      <p>CPU Usage: {cpu}%</p>
      <p>Health Score: {health}%</p>

      {cpu > 80 && <p className="alert">⚠ High CPU Usage!</p>}
      {cpu < 50 && <p className="good">✅ System Stable</p>}

      <p>Total Cost: ₹{cost}</p>

      <h4>Logs:</h4>
      <ul>
        {logs.map((log, i) => (
          <li key={i}>{log}</li>
        ))}
      </ul>
    </div>
  );
}

export default AWS;