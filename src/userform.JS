import React, { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const user(e) => {
    e.preventDefault();
  };
  const userdata
  {
    username=username;
    password=password;
  }
  localStorage.setItem("Username");
  localStorage.setItem("password");
<div>
    <form>
      <h2>Login</h2>
        <div>
          <label>Username:</label><br />
          <input
            type="text"
            value={username}
            placeholder="Name"
          />
        </div>

        <div>
          <label>Password:</label><br />
          <input
            type="password"
            value={password}
            placeholder="password"
           
          />
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

  setusername("")
  setpassword("")

  