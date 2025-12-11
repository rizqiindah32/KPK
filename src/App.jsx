import React from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./pages/login.jsx";
import AdminDashboard from "./pages/admindashboard.jsx";
import PICDashboard from "./pages/picdashboard.jsx";
import UserDashboard from "./pages/userdashboard.jsx";
import ReportDetail from "./pages/reportDetail.jsx";
import SubServiceInbox from "./pages/SubServiceInbox.jsx";
import PICProfile from "./pages/PICProfile.jsx";
import PICSettings from "./pages/PICSettings.jsx";
import LayananPegawai from "./pages/layananpegawai.jsx";

// halaman user: akun, setting, drafts
import UserAkun from "./pages/UserAkun.jsx";
import UserSetting from "./pages/UserSetting.jsx";
import UserDrafts from "./pages/UserDrafts.jsx";

function App() {
  return (
    <Routes>
      {/* halaman awal */}
      <Route path="/" element={<Login />} />

      {/* dashboard admin + PIC */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/pic" element={<PICDashboard />} />

      {/* dashboard user biasa */}
      <Route path="/user" element={<UserDashboard />} />

      {/* laporan & inbox PIC */}
      <Route path="/report/:reportId" element={<ReportDetail />} />
      <Route path="/layanan/:serviceId/:subId" element={<SubServiceInbox />} />

      {/* akun PIC */}
      <Route path="/pic/profil" element={<PICProfile />} />
      <Route path="/pic/pengaturan" element={<PICSettings />} />

      {/* halaman layanan user */}
      <Route path="/user/layanan-kepegawaian" element={<LayananPegawai />} />

      {/* halaman user: akun, setting, drafts */}
      <Route path="/user/akun" element={<UserAkun />} />
      <Route path="/user/setting" element={<UserSetting />} />
      <Route path="/user/drafts" element={<UserDrafts />} />
    </Routes>
  );
}

export default App;
