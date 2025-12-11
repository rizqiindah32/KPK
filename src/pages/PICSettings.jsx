// src/pages/PICSettings.jsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./dashboard.css";
import logoKpk from "../assets/logo-kpk.png";

function PICSettings() {
  const navigate = useNavigate();
  const location = useLocation();
  const picFromState = location.state?.pic || null;

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [akun, setAkun] = useState({
    username: "ayudea.sdm",
    email: picFromState?.email || "ayudea@kpk.go.id",
    password: "********",
    showPassword: false,
  });

  const handleAkunChange = (e) => {
    const { name, value } = e.target;
    setAkun((prev) => ({ ...prev, [name]: value }));
  };

  const toggleShowPassword = () => {
    setAkun((prev) => ({ ...prev, showPassword: !prev.showPassword }));
  };

  const handleSimpanAkun = () => {
    console.log("Data akun disimpan:", akun);
    Swal.fire({
      icon: "success",
      title: "Pengaturan akun tersimpan",
      text: "Username, email, atau password sudah diperbarui.",
      confirmButtonColor: "#a10303",
    }).then(() => {
      navigate("/admin", { state: { pic: picFromState } });
    });
  };

  return (
    <div className="admin-layout">
      {/* NAVBAR */}
      <header className="admin-navbar">
        <div className="admin-navbar-left">
          <button
            className="admin-hamburger"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>

          <img src={logoKpk} alt="KPK" className="admin-logo-img" />
        </div>

        <div className="admin-navbar-center"></div>

        <div className="admin-navbar-right">
          <div className="admin-profile-circle">
            {picFromState?.nama?.charAt(0) || "A"}
          </div>
        </div>
      </header>

      {/* BODY */}
      <div className={`admin-body ${sidebarOpen ? "sidebar-open" : ""}`}>
        <aside className={`admin-sidebar ${sidebarOpen ? "open" : "closed"}`}>
          <h3 className="admin-sidebar-title">Akun PIC</h3>
          <ul>
            <li
              onClick={() =>
                navigate("/pic/profil", { state: { pic: picFromState } })
              }
            >
              Profil
            </li>
            <li className="active">Pengaturan Akun</li>
            <li onClick={() => navigate("/admin", { state: { pic: picFromState } })}>
              Dashboard PIC
            </li>
          </ul>
        </aside>

        <main className="admin-content">
          <h2 className="admin-page-title">Pengaturan Akun PIC</h2>

          <section className="admin-panel">
            <button
              type="button"
              className="btn-icon-back"
              onClick={() => navigate("/admin", { state: { pic: picFromState } })}
            >
              ←
            </button>

            <div className="form-row">
              <label>Username</label>
              <input
                type="text"
                name="username"
                value={akun.username}
                onChange={handleAkunChange}
              />
            </div>

            <div className="form-row">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={akun.email}
                onChange={handleAkunChange}
              />
            </div>

            <div className="form-row">
              <label>Password</label>
              <div className="password-wrapper">
                <input
                  type={akun.showPassword ? "text" : "password"}
                  name="password"
                  value={akun.password}
                  onChange={handleAkunChange}
                />
                <button
                  type="button"
                  className="password-eye-btn"
                  onClick={toggleShowPassword}
                  aria-label={
                    akun.showPassword ? "Sembunyikan password" : "Lihat password"
                  }
                >
                  {akun.showPassword ? "✕" : "👁"}
                </button>
              </div>
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={handleSimpanAkun}
            >
              Simpan Pengaturan
            </button>
          </section>
        </main>
      </div>
    </div>
  );
}

export default PICSettings;

