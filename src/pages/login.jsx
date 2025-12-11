import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./login.css";
import { findPic } from "../data/picConfig";

const VALID_PASSWORD = "kpk123";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = (e) => {
    e.preventDefault();

    const emailTrim = email.trim().toLowerCase();
    const passwordTrim = password.trim();

    if (!emailTrim || !passwordTrim) {
      Swal.fire({
        icon: "warning",
        title: "Data belum lengkap",
        text: "Email dan password wajib diisi",
      });
      return;
    }

    // 1. Cek dulu apakah dia PIC (pakai data dummy di picConfig.js)
    const pic = findPic(emailTrim, passwordTrim);
    if (pic) {
      navigate("/admin", { state: { pic } });
      return;
    }

    // 2. Admin & user biasa pakai VALID_PASSWORD
    if (passwordTrim !== VALID_PASSWORD) {
      Swal.fire({
        icon: "error",
        title: "Login gagal",
        text: "Email atau password salah",
      });
      return;
    }

    // 2a. Admin
    if (emailTrim === "admin@kpk.go.id") {
      navigate("/admin");
      return;
    }

    // 2b. User biasa KPK
    if (emailTrim.endsWith("@kpk.go.id")) {
      navigate("/user");
      return;
    }

    // 3. Di luar KPK
    Swal.fire({
      icon: "error",
      title: "Login gagal",
      text: "Hanya email @kpk.go.id yang bisa login",
    });
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <div className="logo">
          K<span className="p">P</span>K
        </div>
        <div className="subtext">Komisi Pemberantasan Korupsi</div>
        <h2>Login</h2>

        <form onSubmit={login}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn-login" type="submit">
            Log In
          </button>

          <a href="#" className="forgot">
            Forgot password?
          </a>
        </form>
      </div>
    </div>
  );
}

export default Login;
