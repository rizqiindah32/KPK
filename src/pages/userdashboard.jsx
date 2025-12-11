// src/pages/UserDashboard.jsx
import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./dashboard.css";
import logoKpk from "../assets/logo-kpk.png";

function UserDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef(null);

  const pic = location.state?.pic || null;
  const namaUser = pic?.nama || "User SDM";
  const emailUser = pic?.email || "user@kpk.go.id";

  const today = new Date().toLocaleString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  useEffect(() => {
    if (!profileOpen) return;
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [profileOpen]);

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

        <div className="admin-navbar-center">{today}</div>

        <div className="admin-navbar-right">
          <div className="admin-profile-wrapper" ref={profileRef}>
            <button
              type="button"
              className="admin-profile-circle"
              onClick={() => setProfileOpen((prev) => !prev)}
            >
              {namaUser.charAt(0)}
            </button>

            {profileOpen && (
              <div className="admin-profile-dropdown">
                <button
                  type="button"
                  className="admin-profile-item"
                  disabled
                  style={{
                    cursor: "default",
                    fontWeight: 600,
                    whiteSpace: "normal",
                  }}
                >
                  {emailUser}
                </button>
                <button
                  type="button"
                  className="admin-profile-item admin-profile-item-danger"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate("/");
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* BODY */}
      <div className={`admin-body ${sidebarOpen ? "sidebar-open" : ""}`}>
        {/* SIDEBAR USER */}
        <aside className={`admin-sidebar ${sidebarOpen ? "open" : "closed"}`}>
          <h3 className="admin-sidebar-title">Menu User</h3>

          <div className="sidebar-menu-list">
            {/* Akun: halaman profil dengan kartu seperti admin */}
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

            {/* Setting: halaman pengaturan akun (password, preferensi, dll) */}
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

            {/* Drafts: daftar permohonan tersimpan (kartu dengan Kirim / Batalkan) */}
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

        {/* MAIN CONTENT USER */}
        <main className="admin-content">
          <h2 className="admin-page-title user-page-title">
            Dashboard Layanan SDM
          </h2>

          <section className="admin-welcome user-welcome">
            Selamat datang, ini adalah dashboard layanan SDM untuk seluruh
            pegawai, silakan gunakan halaman ini untuk mengajukan dan memantau
            permohonan kepegawaian Anda.
          </section>

          {/* WRAPPED CARD MERAH – sama seperti admin */}
          <section className="admin-cards-wrapper">
            <div
              className="admin-card admin-card-reporting user-main-card"
              onClick={() =>
                navigate("/user/layanan-kepegawaian", { state: { pic } })
              }
              style={{ cursor: "pointer" }}
            >
              <div
                className="admin-card-reporting-line"
                style={{ background: "#f97316" }}
              />
              <div className="admin-card-reporting-body">
                <div className="admin-card-reporting-header">
                  <span className="admin-card-reporting-title user-main-card-title">
                    Layanan Kepegawaian
                  </span>
                </div>
                <p className="admin-card-reporting-desc user-main-card-desc">
                  Lihat dan ajukan semua layanan serta sub‑layanan SDM dalam
                  satu tampilan.
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default UserDashboard;
