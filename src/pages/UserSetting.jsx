// src/pages/UserSetting.jsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./dashboard.css";
import logoKpk from "../assets/logo-kpk.png";

function UserSetting() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pic = location.state?.pic || null;
  const namaUser = pic?.nama || "User SDM";
  const emailUser = pic?.email || "user@kpk.go.id";

  const [akun, setAkun] = useState({
    username: namaUser.toLowerCase().replace(/\s+/g, "."),
    email: emailUser,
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
    console.log("Pengaturan akun user disimpan:", akun);
    Swal.fire({
      icon: "success",
      title: "Pengaturan akun tersimpan",
      text: "Username, email, atau password sudah diperbarui.",
      confirmButtonColor: "#a10303",
    }).then(() => {
      navigate("/user", { state: { pic } });
    });
  };

  const today = new Date().toLocaleString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className="admin-layout">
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
        <div className="admin-navbar-center">{today}</div>
        <div className="admin-navbar-right">
          <div className="admin-profile-wrapper">
            <button
              type="button"
              className="admin-profile-circle"
              onClick={() => navigate("/user", { state: { pic } })}
            >
              {namaUser.charAt(0)}
            </button>
          </div>
        </div>
      </header>

      <div className={`admin-body ${sidebarOpen ? "sidebar-open" : ""}`}>
        <aside className={`admin-sidebar ${sidebarOpen ? "open" : "closed"}`}>
          <h3 className="admin-sidebar-title">Menu User</h3>
          <div className="sidebar-menu-list">
            <button
              type="button"
              className="sidebar-menu-card"
              onClick={() => navigate("/user/akun", { state: { pic } })}
            >
              <div className="sidebar-menu-text">
                <div className="sidebar-menu-title">Akun</div>
                <div className="sidebar-menu-sub">Profil pengguna</div>
              </div>
            </button>
            <button
              type="button"
              className="sidebar-menu-card"
              onClick={() => navigate("/user/setting", { state: { pic } })}
            >
              <div className="sidebar-menu-text">
                <div className="sidebar-menu-title">Setting</div>
                <div className="sidebar-menu-sub">Pengaturan akun</div>
              </div>
            </button>
            <button
              type="button"
              className="sidebar-menu-card"
              onClick={() => navigate("/user/drafts", { state: { pic } })}
            >
              <div className="sidebar-menu-text">
                <div className="sidebar-menu-title">Drafts</div>
                <div className="sidebar-menu-sub">Permohonan tersimpan</div>
              </div>
            </button>
          </div>
        </aside>

        <main className="admin-content">
          <h2 className="admin-page-title">Pengaturan Akun</h2>

          <section className="admin-panel">
            <button
              type="button"
              className="btn-icon-back"
              onClick={() => navigate("/user", { state: { pic } })}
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

export default UserSetting;
