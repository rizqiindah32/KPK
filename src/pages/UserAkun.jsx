// src/pages/UserAkun.jsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./dashboard.css";
import logoKpk from "../assets/logo-kpk.png";

function UserAkun() {
  const navigate = useNavigate();
  const location = useLocation();
  const userFromState = location.state?.pic || null;

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [profil, setProfil] = useState({
    nama: userFromState?.nama || "User SDM",
    jabatan: userFromState?.jabatan || "Pegawai KPK",
    unitKerja: userFromState?.unitKerja || "Unit Kerja",
  });

  const handleProfilChange = (e) => {
    const { name, value } = e.target;
    setProfil((prev) => ({ ...prev, [name]: value }));
  };

  const handleSimpanProfil = () => {
    console.log("Data profil user disimpan:", profil);
    Swal.fire({
      icon: "success",
      title: "Profil berhasil disimpan",
      text: "Data profil Anda sudah diperbarui.",
      confirmButtonColor: "#a10303",
    }).then(() => {
      navigate("/user", { state: { pic: userFromState } });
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
          <div className="admin-profile-circle">
            {profil.nama.charAt(0)}
          </div>
        </div>
      </header>

      {/* BODY */}
      <div className={`admin-body ${sidebarOpen ? "sidebar-open" : ""}`}>
        {/* SIDEBAR USER */}
        <aside className={`admin-sidebar ${sidebarOpen ? "open" : "closed"}`}>
          <h3 className="admin-sidebar-title">Menu User</h3>
          <div className="sidebar-menu-list">
            <button
              type="button"
              className="sidebar-menu-card"
              onClick={() => navigate("/user/akun", { state: { pic: userFromState } })}
            >
              <div className="sidebar-menu-text">
                <div className="sidebar-menu-title">Akun</div>
                <div className="sidebar-menu-sub">Profil pengguna</div>
              </div>
            </button>

            <button
              type="button"
              className="sidebar-menu-card"
              onClick={() => navigate("/user/setting", { state: { pic: userFromState } })}
            >
              <div className="sidebar-menu-text">
                <div className="sidebar-menu-title">Setting</div>
                <div className="sidebar-menu-sub">Pengaturan akun</div>
              </div>
            </button>

            <button
              type="button"
              className="sidebar-menu-card"
              onClick={() => navigate("/user/drafts", { state: { pic: userFromState } })}
            >
              <div className="sidebar-menu-text">
                <div className="sidebar-menu-title">Drafts</div>
                <div className="sidebar-menu-sub">Permohonan tersimpan</div>
              </div>
            </button>

            <button
              type="button"
              className="sidebar-menu-card"
              onClick={() => navigate("/user", { state: { pic: userFromState } })}
            >
              <div className="sidebar-menu-text">
                <div className="sidebar-menu-title">Dashboard</div>
                <div className="sidebar-menu-sub">Kembali ke beranda</div>
              </div>
            </button>
          </div>
        </aside>

        <main className="admin-content">
          <h2 className="admin-page-title">Profil Pengguna</h2>

          <section className="admin-panel">
            <button
              type="button"
              className="btn-icon-back"
              onClick={() => navigate("/user", { state: { pic: userFromState } })}
            >
              ←
            </button>

            <div className="form-row">
              <label>Nama</label>
              <input
                type="text"
                name="nama"
                value={profil.nama}
                onChange={handleProfilChange}
              />
            </div>

            <div className="form-row">
              <label>Jabatan</label>
              <input
                type="text"
                name="jabatan"
                value={profil.jabatan}
                onChange={handleProfilChange}
              />
            </div>

            <div className="form-row">
              <label>Unit Kerja</label>
              <input
                type="text"
                name="unitKerja"
                value={profil.unitKerja}
                onChange={handleProfilChange}
              />
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={handleSimpanProfil}
            >
              Simpan Profil
            </button>
          </section>
        </main>
      </div>
    </div>
  );
}

export default UserAkun;
