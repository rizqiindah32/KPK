// src/pages/SubServiceInbox.jsx
import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import "./dashboard.css";
import logoKpk from "../assets/logo-kpk.png";
import { SERVICES } from "../data/servicesConfig";

function SubServiceInbox() {
  const navigate = useNavigate();
  const location = useLocation();
  const { serviceId, subId } = useParams();

  const pic = location.state?.pic || null;
  const namaPIC = pic?.nama || "PIC Layanan SDM";
  const allowedIds = pic?.allowedIds || [];

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const today = new Date().toLocaleString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const service = SERVICES.find((s) => s.id === serviceId);
  const sub = service?.sub.find((s) => s.id === subId);

  const visibleServices =
    allowedIds.length === 0
      ? SERVICES
      : SERVICES.filter((s) => allowedIds.includes(s.id));

  // dummy data inbox
  const dummyInbox = [
    {
      id: "REQ-1001",
      from: "user1@kpk.go.id",
      unit: "Direktorat XYZ",
      subject: "Pengajuan " + (sub?.label || ""),
      tanggalKirim: "2025-12-08 09:30",
      status: "Belum Dibaca",
      body:
        "Isi pengajuan perpanjangan tugas belajar dari User 1.\n" +
        "Free text contoh untuk detail permohonan.",
    },
    {
      id: "REQ-1002",
      from: "user2@kpk.go.id",
      unit: "Biro SDM",
      subject: "Tindak lanjut " + (sub?.label || ""),
      tanggalKirim: "2025-12-08 10:15",
      status: "Sudah Dibaca",
      body:
        "Isi tindak lanjut perpanjangan tugas belajar dari User 2.\n" +
        "Free text contoh lainnya.",
    },
  ];

  // FILTER TANGGAL, SORT & PAGINATION
  const [sortBy, setSortBy] = useState("terbaru"); // "terbaru" | "belum-dibaca"
  const [filterDate, setFilterDate] = useState(""); // "YYYY-MM-DD"
  const [page, setPage] = useState(1);
  const pageSize = 5;

  let data = [...dummyInbox];

  if (filterDate) {
    data = data.filter((d) => d.tanggalKirim.startsWith(filterDate));
  }

  if (sortBy === "belum-dibaca") {
    data = data.filter((d) => d.status === "Belum Dibaca");
  }

  data.sort((a, b) => b.tanggalKirim.localeCompare(a.tanggalKirim));

  const totalPage = Math.max(1, Math.ceil(data.length / pageSize));
  const start = (page - 1) * pageSize;
  const rows = data.slice(start, start + pageSize);

  // STATE (hanya kalau mau simpan pilihan terakhir)
  const [selectedRequest, setSelectedRequest] = useState(null);

  // DETAIL PAKAI SWEETALERT2
  const handleOpenDetail = (req) => {
    setSelectedRequest(req);
    const html = `
      <div style="text-align:left;font-size:13px">
        <div><b>From</b>: ${req.from} (${req.unit})</div>
        <div><b>To</b>: ${namaPIC} &lt;pic@kpk.go.id&gt;</div>
        <div><b>Subjek</b>: ${req.subject}</div>
        <div><b>Tanggal</b>: ${req.tanggalKirim}</div>
        <hr style="margin:8px 0" />
        <pre style="white-space:pre-wrap;font-family:inherit;margin:0">
${req.body}
        </pre>
      </div>
    `;

    if (window.Swal) {
      window.Swal.fire({
        title: "Detail permohonan",
        html,
        width: 700,
        confirmButtonText: "Tutup",
        focusConfirm: true,
      });
    } else {
      // fallback kalau SweetAlert2 belum termuat
      alert(`Detail permohonan ${req.id}`);
    }
  };

  // tutup dropdown profil jika klik di luar
  useEffect(() => {
    if (!profileOpen) return;
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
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
              {namaPIC.charAt(0)}
            </button>

            {profileOpen && (
              <div className="admin-profile-dropdown">
                <button
                  type="button"
                  className="admin-profile-item"
                  onClick={() => setProfileOpen(false)}
                >
                  Akun
                </button>
                <button
                  type="button"
                  className="admin-profile-item"
                  onClick={() => setProfileOpen(false)}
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

      {/* BODY + SIDEBAR */}
      <div className={`admin-body ${sidebarOpen ? "sidebar-open" : ""}`}>
        <aside className={`admin-sidebar ${sidebarOpen ? "open" : "closed"}`}>
          <h3 className="admin-sidebar-title">Layanan SDM</h3>
          <div className="sidebar-menu-list">
            {visibleServices.map((svc) => (
              <button
                key={svc.id}
                type="button"
                className="sidebar-menu-card"
                onClick={() => navigate("/admin", { state: { pic } })}
              >
                <div className="sidebar-menu-text">
                  <div className="sidebar-menu-title">{svc.title}</div>
                  <div className="sidebar-menu-sub">{svc.unit}</div>
                </div>
                <span className="sidebar-menu-chevron">▾</span>
              </button>
            ))}
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="admin-content">
          {/* tombol back pojok kiri */}
          <button
            className="admin-back-btn"
            type="button"
            onClick={() => navigate(-1)}
          >
            ←
          </button>

          <h2 className="admin-page-title">
            {service?.title} — {sub?.label}
          </h2>

          <section className="admin-welcome">
            Layanan ini ditangani oleh <b>{namaPIC}</b> ({service?.unit}).
          </section>

          {/* HEADER: TOTAL, SORT, TANGGAL */}
          <section className="report-header-row">
            <div className="report-card-header total">
              <div className="label">TOTAL</div>
              <div className="value">{data.length}</div>
            </div>

            <div className="report-card-header">
              <div className="label">Sort</div>
              <select
                className="report-sort-select"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setPage(1);
                }}
              >
                <option value="terbaru">Terbaru</option>
                <option value="belum-dibaca">Belum dibaca</option>
              </select>
            </div>

            <div className="report-card-header">
              <div className="label">Tanggal</div>
              <input
                type="date"
                className="report-date-input"
                value={filterDate}
                onChange={(e) => {
                  setFilterDate(e.target.value);
                  setPage(1);
                }}
              />
            </div>
          </section>

          {/* LIST PERMOHONAN */}
          <section className="report-request-list">
            {rows.map((r) => (
              <div key={r.id} className="report-request-card">
                <div className="report-request-main">
                  <div className="title">{r.subject}</div>
                  <div className="meta">
                    Dari: {r.from} • Unit: {r.unit} • Tanggal kirim:{" "}
                    {r.tanggalKirim} • Status: {r.status}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  {/* BALAS: sama style dengan Detail */}
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      const subject = `Re: ${r.subject}`;
                      const bodyLines = [
                        "",
                        "",
                        "--------------------------------",
                        `Terkait permohonan: ${r.subject}`,
                        `Dari: ${r.from}`,
                        `Unit: ${r.unit}`,
                        `Tanggal kirim: ${r.tanggalKirim}`,
                      ];
                      const body = encodeURIComponent(bodyLines.join("\n"));

                      window.location.href = `mailto:${encodeURIComponent(
                        r.from
                      )}?subject=${encodeURIComponent(
                        subject
                      )}&body=${body}`;
                    }}
                  >
                    Balas
                  </button>

                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => handleOpenDetail(r)}
                  >
                    Detail
                  </button>
                </div>
              </div>
            ))}

            {rows.length === 0 && (
              <div style={{ fontSize: 13 }}>Belum ada data permohonan.</div>
            )}
          </section>

          {/* PAGINATION PALING BAWAH */}
          <section className="detail-pagination">
            <button
              type="button"
              className="page-btn"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              {"<"}
            </button>

            {Array.from({ length: totalPage }).map((_, idx) => {
              const num = idx + 1;
              return (
                <button
                  key={num}
                  type="button"
                  className={`page-dot ${page === num ? "active" : ""}`}
                  onClick={() => setPage(num)}
                >
                  {num}
                </button>
              );
            })}

            <button
              type="button"
              className="page-btn"
              disabled={page === totalPage}
              onClick={() => setPage((p) => Math.min(totalPage, p + 1))}
            >
              {">"}
            </button>
          </section>
        </main>
      </div>
    </div>
  );
}

export default SubServiceInbox;
