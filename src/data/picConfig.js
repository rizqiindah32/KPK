// src/data/picConfig.js

export const PIC_USERS = [
  // Contoh PIC multi layanan (Ayudea)
  {
    email: "ayudea@kpk.go.id",
    password: "123456",
    nama: "Ayudea",
    // sesuaikan dengan id di SERVICES
    allowedIds: [
      "reksel",                // Rekrutmen & Seleksi
      "cuti",                  // Cuti & Izin
      "mutasi-penugasan",      // Mutasi & Penugasan
      "pernikahan-perceraian", // Pernikahan & Perceraian
    ],
  },

  // B. Gaji, Tunjangan, & Fasilitas
  {
    email: "KombenKPK@kpk.go.id",
    password: "123456",
    nama: "PIC Gaji, Tunjangan, & Fasilitas",
    allowedIds: ["gaji-tunjangan"],
  },

  // C. Manajemen Kinerja
  {
    email: "pengelola.kinerja@kpk.go.id",
    password: "123456",
    nama: "PIC Manajemen Kinerja",
    allowedIds: ["mankin"],
  },

  // D. Sistem Informasi
  {
    email: "sistem.kepegawaian@kpk.go.id",
    password: "123456",
    nama: "PIC Sistem Informasi SDM",
    allowedIds: ["sisfo"],
  },

  // E. Cuti (kalau mau PIC khusus)
  {
    email: "cuti@kpk.go.id",
    password: "123456",
    nama: "PIC Cuti & Izin",
    allowedIds: ["cuti"],
  },

  // F. Jabatan Fungsional & Pelaksana
  {
    email: "Sekretariat.JF@kpk.go.id",
    password: "123456",
    nama: "PIC Jabatan Fungsional & Pelaksana",
    allowedIds: ["jf-pelaksana"],
  },

  // G. Mutasi & Penugasan
  {
    email: "mutasi@kpk.go.id",
    password: "123456",
    nama: "PIC Mutasi & Penugasan",
    allowedIds: ["mutasi-penugasan"],
  },

  // H. Tugas Belajar
  {
    email: "Tubel.kpk@kpk.go.id",
    password: "123456",
    nama: "PIC Tugas Belajar",
    allowedIds: ["tugas-belajar"],
  },

  // I. Manajemen Talenta
  {
    email: "Manajemen.Talenta@kpk.go.id",
    password: "123456",
    nama: "PIC Manajemen Talenta",
    allowedIds: ["manajemen-talenta"],
  },

  // J. Penghargaan
  {
    email: "penghargaan@kpk.go.id",
    password: "123456",
    nama: "PIC Penghargaan",
    allowedIds: ["penghargaan"],
  },

  // K. Pemberhentian (beberapa PIC untuk satu layanan)
  {
    email: "maria.angelita@kpk.go.id",
    password: "123456",
    nama: "PIC Pemberhentian (Maria Angelita)",
    allowedIds: ["pemberhentian"],
  },
  {
    email: "nur.inna@kpk.go.id",
    password: "123456",
    nama: "PIC Pemberhentian (Nur Inna)",
    allowedIds: ["pemberhentian"],
  },
  {
    email: "andriani.satuti@kpk.go.id",
    password: "123456",
    nama: "PIC Pemberhentian (Andriani Woro Satuti)",
    allowedIds: ["pemberhentian"],
  },

  // L. Peninjauan Masa Kerja
  {
    email: "pmk@kpk.go.id",
    password: "123456",
    nama: "PIC Peninjauan Masa Kerja",
    allowedIds: ["pmk"],
  },

  // M. Klinik & Kesehatan Kerja
  {
    email: "poliklinik@kpk.go.id",
    password: "123456",
    nama: "PIC Poliklinik",
    allowedIds: ["klinik-k3"],
  },
  {
    email: "informasi.k3@kpk.go.id",
    password: "123456",
    nama: "PIC K3 Non Pengobatan",
    allowedIds: ["klinik-k3"],
  },

  // N. Pernikahan & Perceraian
  {
    email: "ayudea.hapsari@kpk.go.id",
    password: "123456",
    nama: "PIC Pernikahan & Perceraian (Ayudea)",
    allowedIds: ["pernikahan-perceraian"],
  },
  {
    email: "waode.nasra@kpk.go.id",
    password: "123456",
    nama: "PIC Pernikahan & Perceraian (Waode Nasra)",
    allowedIds: ["pernikahan-perceraian"],
  },

  // O. Surat Keterangan
  {
    email: "nesha.leviana@kpk.go.id",
    password: "123456",
    nama: "PIC Surat Keterangan",
    allowedIds: ["surat-keterangan"],
  },

  // P. Arsip Kepegawaian
  {
    email: "pelayanan.kepegawaian@kpk.go.id",
    password: "123456",
    nama: "PIC Arsip Kepegawaian",
    allowedIds: ["arsip-kepegawaian"],
  },

  // contoh lama kalau masih mau dipakai
  {
    email: "gaji@kpk.go.id",
    password: "123456",
    nama: "PIC Gaji (legacy)",
    allowedIds: ["gaji-tunjangan"],
  },
];

export function findPic(email, password) {
  return (
    PIC_USERS.find(
      (u) => u.email === email && u.password === password
    ) || null
  );
}
