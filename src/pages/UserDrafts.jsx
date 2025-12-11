import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./dashboard.css";
import logoKpk from "../assets/logo-kpk.png";

function UserDrafts() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pic = location.state?.pic || null;
  const namaUser = pic?.nama || "User SDM";

  // nanti diganti dengan data dari localStorage
  const drafts = [];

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
          <h2 className="admin-page-title">Draft Permohonan</h2>

          <section className="admin-cards-wrapper">
            {drafts.length === 0 && (
              <p>Tidak ada draft tersimpan.</p>
            )}

            {/* nanti diisi map draft → kartu seperti admin-card-reporting */}
          </section>
        </main>
      </div>
    </div>
  );
}

export default UserDrafts;
