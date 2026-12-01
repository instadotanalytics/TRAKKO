import { Routes, Route } from "react-router-dom";

import AppRoutes from "./routes/AppRoutes";
import AdminRoutes from "./admin/routes/AdminRoutes";
import ScrollToTop from "./components/common/ScrollToTop";

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>

        {/* Public Website */}
        <Route path="/*" element={<AppRoutes />} />

        {/* Admin Panel */}
        <Route path="/admin/*" element={<AdminRoutes />} />

      </Routes>
    </>
  );
}

export default App;