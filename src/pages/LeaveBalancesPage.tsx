import { useMemo, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";

import employeesData from "../data/employees.json";
import type { Employee } from "../types";
import { ChainSelector } from "../components/ChainSelector";
import { LeaveBalancesTable } from "../components/LeaveBalancesTable";
import { LeaveTableControls } from "../components/LeaveTableControls";
import { Select } from "../components/ui/select";

const employees = employeesData as Employee[];

export function LeaveBalancesPage() {
  const [search, setSearch] = useState("");
  const [businessUnit, setBusinessUnit] = useState("restaurants");
  const [location, setLocation] = useState("all");
  const [collapseAll, setCollapseAll] = useState(false);
  const [hideArchived, setHideArchived] = useState(false);
  const [negativeOnly, setNegativeOnly] = useState(false);
  const [missingOnly, setMissingOnly] = useState(false);

  const filteredEmployees = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase();
    const balanceKeys: (keyof Employee)[] = ["al", "ph", "pdo", "sl", "ul", "sl_hp", "sl_up", "pl", "cl"];

    return employees.filter((employee) => {
      const matchesName = !normalizedSearch || employee.name.toLocaleLowerCase().includes(normalizedSearch);
      const hasNegative = balanceKeys.some((key) => {
        const value = employee[key];
        return typeof value === "number" && value < 0;
      });
      const hasMissing = balanceKeys.some((key) => employee[key] === null);

      return matchesName && (!negativeOnly || hasNegative) && (!missingOnly || hasMissing);
    });
  }, [missingOnly, negativeOnly, search]);

  return (
    <section className="page leave-page" aria-labelledby="leave-balances-title">
      <header className="leave-page__header">
        <div className="title-row">
          <h1 id="leave-balances-title">Leave Balances</h1>
        </div>

        <div className="business-tabs-row">
          <Tabs.Root value={businessUnit} className="business-tabs" onValueChange={setBusinessUnit}>
            <Tabs.List aria-label="Business unit">
              <Tabs.Trigger value="head-office">Head office</Tabs.Trigger>
              <Tabs.Trigger value="restaurants">Restaurants</Tabs.Trigger>
            </Tabs.List>
          </Tabs.Root>
        </div>

        <div className="page-filter-row">
          <ChainSelector />
          <Select
            className="location-select"
            ariaLabel="Location"
            prefix="Location:"
            value="all"
            options={[{ value: "all", label: "All" }]}
            onValueChange={setLocation}
          />
        </div>
      </header>

      <div className="table-card leave-table-card">
        <LeaveTableControls
          search={search}
          onSearchChange={setSearch}
          collapseAll={collapseAll}
          onToggleCollapseAll={() => setCollapseAll((current) => !current)}
          hideArchived={hideArchived}
          onToggleHideArchived={() => setHideArchived((current) => !current)}
          negativeOnly={negativeOnly}
          onNegativeOnlyChange={setNegativeOnly}
          missingOnly={missingOnly}
          onMissingOnlyChange={setMissingOnly}
        />
        <LeaveBalancesTable
          employees={employees}
          visibleEmployeeIds={filteredEmployees.map((employee) => employee.id)}
          search={search}
          collapseAll={collapseAll}
        />
      </div>
    </section>
  );
}
