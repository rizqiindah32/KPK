// src/data/servicesConfig.js

export const SERVICES = [
  {
    id: "reksel",
    title: "Layanan Rekrutmen & Seleksi",
    unit: "Rekrutmen",
    picEmail: "Pansel.JPT@kpk.go.id",
    sub: [
      { id: "reksel-jpt", label: "Reksel JPT" },
      { id: "reksel-admin", label: "Reksel Administrator" },
    ],
  },
  {
    id: "gaji-tunjangan",
    title: "Gaji, Tunjangan, & Fasilitas",
    unit: "Pengelolaan Kompensasi",
    picEmail: "KombenKPK@kpk.go.id",
    sub: [
      { id: "gaji-pokok", label: "Gaji Pokok & Tunjangan Melekat" },
      { id: "tukin", label: "Tunjangan Kinerja" },
      { id: "tunjangan-khusus", label: "Tunjangan Khusus" },
      { id: "asuransi", label: "Asuransi Kesehatan & Jiwa" },
      { id: "bpjs-kesehatan", label: "BPJS Kesehatan" },
      { id: "tht", label: "THT" },
      { id: "taspen", label: "Taspen" },
      { id: "konseling-psikologis", label: "Layanan Konseling Psikologis" },
    ],
  },
  {
    id: "mankin",
    title: "Manajemen Kinerja",
    unit: "Pengembangan Organisasi",
    picEmail: "pengelola.kinerja@kpk.go.id",
    sub: [
      { id: "perencanaan-kinerja", label: "Perencanaan Kinerja" },
      { id: "skp-utama", label: "SKP - Kinerja Utama" },
      { id: "skp-tambahan", label: "SKP - Kinerja Tambahan" },
      { id: "hasil-penilaian", label: "Hasil Penilaian Kinerja" },
      { id: "penilaian-360", label: "Penilaian 360" },
    ],
  },
  {
    id: "sisfo",
    title: "Sistem Informasi",
    unit: "Teknologi Informasi SDM",
    picEmail: "sistem.kepegawaian@kpk.go.id",
    sub: [
      { id: "hris", label: "HRIS" },
      { id: "myasn-bkn", label: "MYASN-BKN" },
      { id: "timesheet", label: "Timesheet" },
      { id: "kehadiran", label: "Kehadiran" },
      { id: "perubahan-atasan", label: "Perubahan Atasan" },
    ],
  },
  {
    id: "cuti",
    title: "Cuti",
    unit: "Administrasi Kepegawaian",
    // email bisa diisi kalau sudah ada
    sub: [
      { id: "cuti-umum", label: "Cuti" },
      { id: "izin", label: "Izin" },
    ],
  },
  {
    id: "jf-pelaksana",
    title: "Jabatan Fungsional & Pelaksana",
    unit: "Pengembangan Jabatan",
    picEmail: "Sekretariat.JF@kpk.go.id",
    sub: [
      { id: "formasi-jabatan", label: "Formasi Jabatan" },
      { id: "pjl", label: "Perpindahan Jabatan Lain (PJL)" },
      {
        id: "kenaikan-jenjang",
        label: "Kenaikan Jenjang (KJ) / Kelas Jabatan",
      },
      { id: "angka-kredit", label: "Angka Kredit" },
    ],
  },
  {
    id: "mutasi-penugasan",
    title: "Mutasi & Penugasan",
    unit: "Administrasi Kepegawaian",
    sub: [
      {
        id: "mutasi-antar-unit",
        label: "Mutasi Antar Unit Kerja",
      },
      {
        id: "mutasi-antar-instansi",
        label: "Mutasi Antar Instansi (Pindah Instansi)",
      },
      {
        id: "penugasan-antar-unit",
        label: "Penugasan Antar Unit Kerja",
      },
      {
        id: "penugasan-antar-instansi",
        label: "Penugasan Antar Instansi/Lembaga",
      },
    ],
  },
  {
    id: "tugas-belajar",
    title: "Tugas Belajar",
    unit: "Pengembangan SDM",
    picEmail: "Tubel.kpk@kpk.go.id",
    sub: [
      { id: "beasiswa", label: "Beasiswa" },
      { id: "biaya-mandiri", label: "Biaya Mandiri" },
    ],
  },
  {
    id: "manajemen-talenta",
    title: "Manajemen Talenta",
    unit: "Pengembangan Karier",
    picEmail: "Manajemen.Talenta@kpk.go.id",
    sub: [{ id: "talenta", label: "Manajemen Talenta" }],
  },
  {
    id: "penghargaan",
    title: "Penghargaan",
    unit: "Pengembangan Karier / HR Recognition",
    sub: [
      { id: "satyalancana", label: "Satyalancana Karya Satya" },
      { id: "bintang-mahaputera", label: "Bintang Mahaputera" },
      { id: "sertifikat", label: "Sertifikat" },
    ],
  },
  {
    id: "pemberhentian",
    title: "Pemberhentian",
    unit: "Administrasi Kepegawaian",
    sub: [
      {
        id: "pensiun",
        label: "Pensiun",
        picEmail: "maria.angelita@kpk.go.id",
      },
      {
        id: "aps",
        label: "Atas Permintaan Sendiri",
        picEmail: "nur.inna@kpk.go.id",
      },
      {
        id: "pnyd-kembali",
        label: "PNYD Kembali ke Instansi Induk",
        picEmail: "andriani.satuti@kpk.go.id",
      },
    ],
  },
  {
    id: "pmk",
    title: "Peninjauan Masa Kerja",
    unit: "Administrasi Kepegawaian",
    sub: [
      {
        id: "pmk-layanan",
        label: "Peninjauan Masa Kerja",
        // lebih dari satu PIC → bisa digabung pakai koma
        picEmail: "maria.angelita@kpk.go.id,andriani.satuti@kpk.go.id",
      },
    ],
  },
  {
    id: "klinik-k3",
    title: "Klinik & Kesehatan Kerja",
    unit: "Kesehatan Kerja",
    sub: [
      {
        id: "poliklinik",
        label: "Poliklinik",
        picEmail: "poliklinik@kpk.go.id",
      },
      {
        id: "k3-non-pengobatan",
        label: "K3 Non Pengobatan",
        picEmail: "informasi.k3@kpk.go.id",
      },
    ],
  },
  {
    id: "pernikahan-perceraian",
    title: "Pernikahan & Perceraian",
    unit: "Administrasi Kepegawaian",
    // dua email → digabung
    picEmail: "ayudea.hapsari@kpk.go.id,waode.nasra@kpk.go.id",
    sub: [
      { id: "lapor-pernikahan", label: "Lapor Pernikahan" },
      { id: "lapor-perceraian", label: "Lapor Perceraian" },
    ],
  },
  {
    id: "surat-keterangan",
    title: "Surat Keterangan",
    unit: "Administrasi Kepegawaian",
    picEmail: "nesha.leviana@kpk.go.id",
    sub: [
      { id: "sk-kerja", label: "Surat Keterangan Bekerja" },
      { id: "slip-gaji", label: "Slip Gaji" },
    ],
  },
  {
    id: "arsip-kepegawaian",
    title: "Arsip Kepegawaian",
    unit: "Administrasi Kepegawaian",
    picEmail: "pelayanan.kepegawaian@kpk.go.id",
    sub: [
      { id: "petikan-sk", label: "Petikan / Salinan SK" },
      { id: "dok-lain", label: "Dokumen Kepegawaian Lainnya" },
    ],
  },
];
