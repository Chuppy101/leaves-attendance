import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { ASSETS } from "../assets";
import { ASSET_SIZES } from "../config/assetSizes";
import type { AuditRecord } from "../types";
import { AssetIcon } from "../components/AssetIcon";
import { AuditTable } from "../components/AuditTable";
import { useInteractionFeedback } from "../components/InteractionFeedback";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Select } from "../components/ui/select";

const auditRecords: AuditRecord[] = Array.from({ length: 15 }, (_, index) => ({
  id: index + 1,
  date: "25 Jun 2026",
  time: "14:32",
  actor: "Alessio Cofone",
  employee: "Alessio Cofone",
  balance: "AL",
  oldValue: 5,
  newValue: 7,
}));

const filterOptions = {
  period: [
    { value: "last-7-days", label: "Last 7 days" },
    { value: "last-30-days", label: "Last 30 days" },
  ],
  action: [
    { value: "all-actions", label: "All actions" },
    { value: "manual-adjustment", label: "Manual adjustment" },
  ],
  balance: [
    { value: "all-balances", label: "All balances" },
    { value: "AL", label: "AL" },
    { value: "PH", label: "PH" },
    { value: "PDO", label: "PDO" },
  ],
  user: [
    { value: "any-user", label: "Any user" },
    { value: "Alessio Cofone", label: "Alessio Cofone" },
  ],
};

export function BalanceAuditPage() {
  const navigate = useNavigate();
  const { showNotice } = useInteractionFeedback();
  const [search, setSearch] = useState("");
  const [period, setPeriod] = useState("last-30-days");
  const [action, setAction] = useState("all-actions");
  const [balance, setBalance] = useState("all-balances");
  const [user, setUser] = useState("any-user");

  const filteredRecords = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase();
    return auditRecords.filter((record) => {
      const matchesSearch = !normalizedSearch
        || record.actor.toLocaleLowerCase().includes(normalizedSearch)
        || record.employee.toLocaleLowerCase().includes(normalizedSearch);
      const matchesBalance = balance === "all-balances" || record.balance === balance;
      const matchesUser = user === "any-user" || record.actor === user;
      return matchesSearch && matchesBalance && matchesUser;
    });
  }, [balance, search, user]);

  const clearFilters = () => {
    setSearch("");
    setPeriod("last-30-days");
    setAction("all-actions");
    setBalance("all-balances");
    setUser("any-user");
  };

  return (
    <section className="page audit-page" aria-labelledby="balance-audit-title">
      <header className="audit-page__header">
        <div className="audit-page__heading-group">
          <Button variant="secondary" size="small" onClick={() => navigate("/leave-balances")}>
            <AssetIcon src={ASSETS.icons.back} size={ASSET_SIZES.icons.control} />Back
          </Button>
          <h1 id="balance-audit-title">Balance Audit</h1>
        </div>
        <Button
          variant="primary"
          onClick={() => showNotice("Экспорт доступен для нажатия, но выгрузка файла не входит в тестовое задание.")}
        >
          <AssetIcon src={ASSETS.icons.export} size={ASSET_SIZES.icons.control} />Export
        </Button>
      </header>

      <div className="table-card audit-table-card">
        <div className="audit-filters">
          <Input
            placeholder="Search by name or email"
            aria-label="Search audit"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <Select ariaLabel="Period" value={period} options={filterOptions.period} onValueChange={setPeriod} />
          <Select ariaLabel="Action" value={action} options={filterOptions.action} onValueChange={setAction} />
          <Select ariaLabel="Balance" value={balance} options={filterOptions.balance} onValueChange={setBalance} />
          <Select ariaLabel="User" value={user} options={filterOptions.user} onValueChange={setUser} />
          <Button size="mini" variant="ghost" onClick={clearFilters}>Clear</Button>
        </div>
        <AuditTable records={filteredRecords} />
      </div>
    </section>
  );
}
