import { Navigate, Route, Routes } from "react-router-dom";

import { AppShell } from "./components/AppShell";
import { BalanceAuditPage } from "./pages/BalanceAuditPage";
import { LeaveBalancesPage } from "./pages/LeaveBalancesPage";

export function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Navigate to="/leave-balances" replace />} />
        <Route path="/leave-balances" element={<LeaveBalancesPage />} />
        <Route path="/balance-audit" element={<BalanceAuditPage />} />
        <Route path="*" element={<Navigate to="/leave-balances" replace />} />
      </Routes>
    </AppShell>
  );
}
