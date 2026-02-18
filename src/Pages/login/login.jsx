import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";
import "./login.css";

const Login = () => {
  const [signState, setSignState] = useState("Sign In");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const url =
      signState === "Sign In" ? "/api/auth/login" : "/api/auth/register";

    // curl -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" -d '{"email": "test@gmail.com","password": "test123"}'

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      console.log("stingify", JSON.stringify({ email, password }));

      const data = await res.json();
      console.log("res.json:", data);

      if (!res.ok) {
        setError(data.message || "Erreur");
        return;
      }

      if (signState === "Sign In") {
        localStorage.setItem("token", data.token);
        nav("/");
      } else {
        setSignState("Sign In");
      }
    } catch (err) {
      setError("Erreur serveur");
    }
  };

  return (
    <div className="login">
      <img src={logo} alt="" className="login_logo" />
      <div className="login_cadre">
        <h1>{signState}</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">{signState}</button>

          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label>Remember me</label>
            </div>
            <p>Need help?</p>
          </div>
        </form>

        <div className="change-form">
          {signState === "Sign In" ? (
            <p>
              New to Netflix?{" "}
              <span onClick={() => setSignState("Sign Up")}>Sign Up Now</span>
            </p>
          ) : (
            <p>
              Already have an account{" "}
              <span onClick={() => setSignState("Sign In")}>Sign in</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
