import React, { useState } from "react";
import { db } from "./firebase";
import { ref, set } from "firebase/database";

function Login({ setUser }) {
  const [name, setName] = useState("");
  const [pass, setPass] = useState("");

  const handleLogin = () => {
  if (name !== "" && pass !== "") {

    set(ref(db, "users/" + name), {
      username: name,
      password: pass,
      time: new Date().toString()
    });

    setUser(name);
  }
};

  return (
    <div className="card">
      <h2>🔐 Login</h2>

      <input
        placeholder="Username"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
      />
      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;