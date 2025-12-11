// src/pages/admindashboard.jsx
import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./dashboard.css";
import logoKpk from "../assets/logo-kpk.png";
import { SERVICES } from "../data/servicesConfig";

const reportCards = [
  {
    id: "total",
    title: "Total Permohonan",
    value: 128,
    desc: "Semua layanan yang masuk hari ini",
    accent: "#fbbf24",
  },
  {
    id: "belum-diproses",
    title: "Belum Diproses",
    value: 34,
    desc: "Menunggu penugasan PIC",
    accent: "#f97316",
  },
  {
    id: "sedang-diproses",
    title: "Sedang Diproses",
    value: 56,
    desc: "Dalam penanganan unit",
    accent: "#3b82f6",
  },
  {
    id: "selesai",
    title: "Selesai",
    value: 38,
    desc: "Permohonan tuntas",
    accent: "#22c55e",
  },
];

const unitStats = [
  { unit: "Biro SDM", value: 40 },
  { unit: "Direktorat Penindakan", value: 28 },
  { unit: "Inspektorat", value: 15 },
  { unit: "Sekjen", value: 10 },
];

function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [openServiceId, setOpenServiceId] = useState(null);

  const profileRef = useRef(null);

  const pic = location.state?.pic || null;
  const namaPIC = pic?.nama || "Admin SDM";
  const allowedIds = pic?.allowedIds || [];

  const today = new Date().toLocaleString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  // Hanya layanan yang menjadi tanggung jawab PIC
  const visibleServices =
    Array.isArray(allowedIds) && allowedIds.length > 0
      ? SERVICES.filter((s) => allowedIds.includes(s.id))
      : SERVICES;

  const handleServiceClick = (serviceId) => {
    setOpenServiceId((prev) => (prev === serviceId ? null : serviceId));
  };

  const handleSubServiceClick = (serviceId, subId) => {
    navigate(`/layanan/${serviceId}/${subId}`, {
      state: { pic, serviceId, subId },
    });
  };

  useEffect(() => {
    if (!profileOpen) return;
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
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
              {namaPIC.charAt(0)}
            </button>

            {profileOpen && (
              <div className="admin-profile-dropdown">
                <button
                  type="button"
                  className="admin-profile-item"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate("/pic/profil", { state: { pic } });
                  }}
                >
                  Akun
                </button>
                <button
                  type="button"
                  className="admin-profile-item"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate("/pic/pengaturan", { state: { pic } });
                  }}
                >
                  Setting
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
        {/* SIDEBAR: daftar layanan per PIC */}
        <aside className={`admin-sidebar ${sidebarOpen ? "open" : "closed"}`}>
          <h3 className="admin-sidebar-title">Layanan PIC</h3>
          <div className="sidebar-menu-list">
            {visibleServices.map((service) => {
              const isOpen = openServiceId === service.id;
              return (
                <div key={service.id} className="sidebar-service-block">
                  <button
                    type="button"
                    className={`sidebar-menu-card ${isOpen ? "open" : ""}`}
                    onClick={() => handleServiceClick(service.id)}
                  >
                    <div className="sidebar-menu-text">
                      <div className="sidebar-menu-title">
                        {service.title}
                      </div>
                      <div className="sidebar-menu-sub">{service.unit}</div>
                    </div>
                    <span
                      className={`sidebar-menu-chevron ${
                        isOpen ? "rotated" : ""
                      }`}
                    >
                      ▾
                    </span>
                  </button>

                  {isOpen && Array.isArray(service.sub) && (
                    <div className="sidebar-submenu">
                      {service.sub.map((subl) => (
                        <button
                          key={subl.id}
                          type="button"
                          className="sidebar-submenu-item"
                          onClick={() =>
                            handleSubServiceClick(service.id, subl.id)
                          }
                        >
                          {subl.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="admin-content">
          <h2 className="admin-page-title">Dashboard PIC Layanan SDM</h2>

          <section className="admin-welcome">
            Halo, <b>{namaPIC}</b>. Berikut ringkasan laporan layanan SDM secara
            realtime.
          </section>

          {/* KARTU STATISTIK UTAMA */}
          <section className="admin-cards-wrapper">
            {reportCards.map((card, idx) => (
              <div
                key={card.id}
                className={`admin-card admin-card-reporting delay-${idx}`}
                onClick={() =>
                  navigate(`/report/${card.id}`, { state: { card, pic } })
                }
                style={{ cursor: "pointer" }}
              >
                <div
                  className="admin-card-reporting-line"
                  style={{ background: card.accent }}
                />
                <div className="admin-card-reporting-body">
                  <div className="admin-card-reporting-header">
                    <span className="admin-card-reporting-title">
                      {card.title}
                    </span>
                    <span className="admin-card-reporting-badge">
                      {card.value}
                    </span>
                  </div>
                  <p className="admin-card-reporting-desc">{card.desc}</p>
                </div>
              </div>
            ))}
          </section>

          {/* STATISTIK PER UNIT */}
          <section className="admin-panel" style={{ marginTop: 18 }}>
            <h3 style={{ fontSize: 14, marginBottom: 8 }}>
              Unit dengan permohonan terbanyak
            </h3>
            <div className="unit-stats-list">
              {unitStats.map((u, idx) => (
                <div key={u.unit} className="unit-stats-row">
                  <span className="unit-stats-label">{u.unit}</span>
                  <div className="unit-stats-bar-wrap">
                    <div
                      className={`unit-stats-bar-fill delay-${idx}`}
                      style={{ width: `${u.value}%` }}
                    />
                  </div>
                  <span className="unit-stats-value">{u.value}</span>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
