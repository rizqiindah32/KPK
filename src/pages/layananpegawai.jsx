// src/pages/LayananPegawai.jsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./dashboard.css";
import "./layananpegawai.css";
import logoKpk from "../assets/logo-kpk.png";
import { SERVICES } from "../data/servicesConfig";

const SERVICE_DESCRIPTIONS = {
  // pakai isi yang sudah kamu punya
};

function LayananPegawai() {
  const location = useLocation();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openServiceId, setOpenServiceId] = useState(null);

  const pic = location.state?.pic || null;
  const allowedIds = pic?.allowedIds || [];
  const visibleServices =
    allowedIds.length === 0
      ? SERVICES
      : SERVICES.filter((s) => allowedIds.includes(s.id));

  const getPicEmail = (serviceId, subId) => {
    const service = SERVICES.find((s) => s.id === serviceId);
    const sub = service?.sub?.find((u) => u.id === subId);
    return sub?.picEmail || service?.picEmail || "sdm@kpk.go.id";
  };

  const handleOpenOutlook = (serviceId, subId, label) => {
    const to = getPicEmail(serviceId, subId);
    const subject = encodeURIComponent(`[SDM] Permohonan ${label}`);
    const body = encodeURIComponent(
      `Yth. PIC ${label},\n\nSaya ingin mengajukan permohonan terkait ${label}.\n\nRincian permohonan:\n- Nama:\n- NIP:\n- Unit Kerja:\n- Keterangan tambahan:\n\nTerima kasih.\n`
    );
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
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

  const namaUser = pic?.nama || "User SDM";
  const emailUser = pic?.email || "user@kpk.go.id";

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
          <div className="admin-profile-wrapper">
            <button
              type="button"
              className="admin-profile-circle"
              onClick={() =>
                navigate("/user", {
                  state: { pic },
                })
              }
              title={emailUser}
            >
              {namaUser.charAt(0)}
            </button>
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

        {/* MAIN CONTENT */}
        <main className="admin-content">
          <h2 className="admin-page-title">Layanan Kepegawaian</h2>
          <p className="layanan-desc">
            Pilih layanan dan sub‑layanan yang ingin Anda ajukan. Setiap
            sub‑layanan akan membuka form email Outlook ke PIC terkait.
          </p>

          {/* GRID KARTU 3x? seperti sketsa */}
          <section className="layanan-section">
            <div className="layanan-grid">
              {visibleServices.map((service) => {
                const isOpen = openServiceId === service.id;
                return (
                  <article key={service.id} className="layanan-card">
                    <div className="layanan-card-inner">
                      <h3 className="layanan-title">{service.title}</h3>
                      <p className="layanan-unit">Unit: {service.unit}</p>

                      <p className="layanan-desc-text">
                        {SERVICE_DESCRIPTIONS[service.id] || ""}
                      </p>

                      {/* tombol besar di bagian bawah kartu */}
                      <button
                        type="button"
                        className={`layanan-sub-toggle ${
                          isOpen ? "open" : ""
                        }`}
                        onClick={() =>
                          setOpenServiceId(isOpen ? null : service.id)
                        }
                      >
                        <span>Pilih sub‑layanan</span>
                        <span className="layanan-sub-toggle-icon">
                          {isOpen ? "▲" : "▼"}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="layanan-sublist">
                          {service.sub?.map((sub) => (
                            <button
                              key={sub.id}
                              type="button"
                              className="layanan-subitem"
                              onClick={() =>
                                handleOpenOutlook(
                                  service.id,
                                  sub.id,
                                  sub.label
                                )
                              }
                            >
                              <span>{sub.label}</span>
                              <span className="layanan-subchevron">›</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default LayananPegawai;
