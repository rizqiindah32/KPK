// src/pages/PICProfile.jsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./dashboard.css";
import logoKpk from "../assets/logo-kpk.png";

function PICProfile() {
  const navigate = useNavigate();
  const location = useLocation();
  const picFromState = location.state?.pic || null;

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [profil, setProfil] = useState({
    // fotoUrl: "",
    nama: picFromState?.nama || "PIC Layanan SDM",
    jabatan: "PIC Layanan SDM",
    unitKerja: "Biro SDM",
  });

  const handleProfilChange = (e) => {
    const { name, value } = e.target;
    setProfil((prev) => ({ ...prev, [name]: value }));
  };

  const handleSimpanProfil = () => {
    console.log("Data profil disimpan:", profil);
    Swal.fire({
      icon: "success",
      title: "Profil berhasil disimpan",
      text: "Data profil PIC sudah diperbarui.",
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
            {profil.nama.charAt(0)}
          </div>
        </div>
      </header>

      {/* BODY */}
      <div className={`admin-body ${sidebarOpen ? "sidebar-open" : ""}`}>
        <aside className={`admin-sidebar ${sidebarOpen ? "open" : "closed"}`}>
          <h3 className="admin-sidebar-title">Akun PIC</h3>
          <ul>
            <li className="active">Profil</li>
            <li
              onClick={() =>
                navigate("/pic/pengaturan", { state: { pic: picFromState } })
              }
            >
              Pengaturan Akun
            </li>
            <li onClick={() => navigate("/admin", { state: { pic: picFromState } })}>
              Dashboard PIC
            </li>
          </ul>
        </aside>

        <main className="admin-content">
          <h2 className="admin-page-title">Profil PIC</h2>

          <section className="admin-panel">
            <button
              type="button"
              className="btn-icon-back"
              onClick={() => navigate("/admin", { state: { pic: picFromState } })}
            >
              ←
            </button>

            {/* <div className="form-row">
              <label>Foto Profil (URL)</label>
              <input
                type="text"
                name="fotoUrl"
                value={profil.fotoUrl}
                onChange={handleProfilChange}
                placeholder="https://..."
              />
            </div> */}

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

export default PICProfile;
