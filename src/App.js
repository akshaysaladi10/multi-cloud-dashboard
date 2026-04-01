import React, { useState } from "react";
import "./App.css";
import AWS from "./AWS";
import Azure from "./Azure";
import GCP from "./GCP";
import Dashboard from "./Dashboard";
import Login from "./Login";
import Admin from "./Admin";

function App() {
  const [cloud, setCloud] = useState("Dashboard");
  const [user, setUser] = useState("");
  const [dark, setDark] = useState(false);

  if (!user) return <Login setUser={setUser} />;

  return (
  <div style={{
    display: "flex",
    background: dark ? "#111" : "#fff",
    color: dark ? "white" : "black",
    minHeight: "100vh"
  }}>

    {/* 🔥 ADD BUTTON HERE */}
    <button onClick={() => setDark(!dark)}>Toggle Mode</button>

    {/* Sidebar */}
    <div style={{
      width: "200px",
      background: "#222",
      color: "white",
      height: "100vh",
      padding: "20px"
    }}>
        <h3>🌐 Cloud App</h3>
        <p onClick={() => setCloud("Dashboard")}>Dashboard</p>
        <p onClick={() => setCloud("AWS")}>AWS</p>
        <p onClick={() => setCloud("Azure")}>Azure</p>
        <p onClick={() => setCloud("GCP")}>GCP</p>
        <p onClick={() => setCloud("Admin")}>Admin</p>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "20px" }}>
        <h1>Welcome, {user} 👋</h1>

        {cloud === "Dashboard" && <Dashboard />}
        {cloud === "AWS" && <AWS />}
        {cloud === "Azure" && <Azure />}
        {cloud === "GCP" && <GCP />}
        {cloud === "Admin" && <Admin />}
      </div>

    </div>
  );
}

export default App;