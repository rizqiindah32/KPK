// src/pages/reportDetail.jsx
import React, { useState, useMemo } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import "./dashboard.css";

const STATUS_MAP = {
  total: "Semua Permohonan",
  "belum-diproses": "Belum Diproses",
  "sedang-diproses": "Sedang Diproses",
  selesai: "Selesai",
};

// DATA CONTOH
const DUMMY_DATA = [
  {
    id: "REQ-1001",
    nama: "User 1",
    email: "user1@kpk.go.id",
    unit: "Direktorat XYZ",
    layanan: "Tugas Belajar — Rekognisi hasil studi",
    tanggal: "2025-12-08 09:30",
    status: "Belum Diproses",
  },
  {
    id: "REQ-1002",
    nama: "User 2",
    email: "user2@kpk.go.id",
    unit: "Biro SDM",
    layanan: "Tugas Belajar — Monitoring progres studi",
    tanggal: "2025-12-08 10:15",
    status: "Sedang Diproses",
  },
  {
    id: "REQ-1003",
    nama: "User 3",
    email: "user3@kpk.go.id",
    unit: "Biro SDM",
    layanan: "Tugas Belajar — Laporan akhir studi",
    tanggal: "2025-12-08 11:00",
    status: "Selesai",
  },
];

function ReportDetail() {
  const navigate = useNavigate();
  const { statusKey } = useParams(); // total | belum-diproses | sedang-diproses | selesai
  const location = useLocation();
  const pic = location.state?.pic || null;

  const [sortBy, setSortBy] = useState("terbaru");
  const [filterDate, setFilterDate] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const title = STATUS_MAP[statusKey] || "Semua Permohonan";

  const filtered = useMemo(() => {
    let data = [...DUMMY_DATA];

    // filter berdasarkan status kartu (kecuali total)
    if (statusKey !== "total" && STATUS_MAP[statusKey]) {
      const wanted = STATUS_MAP[statusKey].toLowerCase();
      data = data.filter((d) => d.status.toLowerCase() === wanted);
    }

    // filter tanggal (YYYY-MM-DD di awal string)
    if (filterDate) {
      data = data.filter((d) => d.tanggal.startsWith(filterDate));
    }

    // sort
    data.sort((a, b) =>
      sortBy === "terbaru"
        ? b.tanggal.localeCompare(a.tanggal)
        : a.tanggal.localeCompare(b.tanggal)
    );

    return data;
  }, [statusKey, sortBy, filterDate]);

  const totalPage = Math.max(1, Math.ceil(filtered.length / pageSize));
  const start = (page - 1) * pageSize;
  const rows = filtered.slice(start, start + pageSize);

  return (
    <div className="admin-layout">
      <div className="admin-body">
        <main
          className="admin-content"
          style={{ display: "flex", flexDirection: "column", position: "relative" }}
        >
          {/* Tombol back di pojok kiri atas */}
          <button
            className="admin-back-btn"
            type="button"
            onClick={() => navigate(-1)}
          >
            ←
          </button>

          <h2 className="admin-page-title">{title}</h2>

          <section className="admin-welcome">
            Daftar permohonan yang masuk ke PIC sesuai status: <b>{title}</b>.
          </section>

          {/* SORT & FILTER TANGGAL */}
          <section className="report-header-row">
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
                <option value="terlama">Terlama</option>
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

          {/* TABEL LIST PERMOHONAN */}
          <section style={{ width: "100%", overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                background: "#ffffff",
                borderRadius: "10px",
                overflow: "hidden",
                fontSize: 13,
              }}
            >
              <thead style={{ background: "#f3f4f6" }}>
                <tr>
                  <th style={{ padding: "8px 12px", textAlign: "left" }}>ID</th>
                  <th style={{ padding: "8px 12px", textAlign: "left" }}>Nama</th>
                  <th style={{ padding: "8px 12px", textAlign: "left" }}>Email</th>
                  <th style={{ padding: "8px 12px", textAlign: "left" }}>Unit</th>
                  <th style={{ padding: "8px 12px", textAlign: "left" }}>Layanan</th>
                  <th style={{ padding: "8px 12px", textAlign: "left" }}>Tanggal</th>
                  <th style={{ padding: "8px 12px", textAlign: "left" }}>Status</th>
                  <th style={{ padding: "8px 12px", textAlign: "center" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} style={{ borderTop: "1px solid #e5e7eb" }}>
                    <td style={{ padding: "8px 12px" }}>{r.id}</td>
                    <td style={{ padding: "8px 12px" }}>{r.nama}</td>
                    <td style={{ padding: "8px 12px" }}>{r.email}</td>
                    <td style={{ padding: "8px 12px" }}>{r.unit}</td>
                    <td style={{ padding: "8px 12px" }}>{r.layanan}</td>
                    <td style={{ padding: "8px 12px" }}>{r.tanggal}</td>
                    <td style={{ padding: "8px 12px" }}>{r.status}</td>
                    <td style={{ padding: "8px 12px", textAlign: "center" }}>
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() =>
                          alert(`Detail permohonan ${r.id} (dummy)`)
                        }
                      >
                        Detail
                      </button>
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      style={{ padding: "10px 12px", textAlign: "center" }}
                    >
                      Belum ada data permohonan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>

          {/* PAGINATION */}
          <section
            className="detail-pagination"
            style={{ marginTop: "auto", paddingTop: 8 }}
          >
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

export default ReportDetail;
