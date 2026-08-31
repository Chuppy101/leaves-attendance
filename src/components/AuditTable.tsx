import { useEffect, useState } from "react";

import { ASSETS } from "../assets";
import { ASSET_SIZES } from "../config/assetSizes";
import type { AuditRecord } from "../types";
import { AssetIcon } from "./AssetIcon";
import { Avatar } from "./Avatar";
import { useInteractionFeedback } from "./InteractionFeedback";
import { Checkbox } from "./ui/checkbox";

const columns = ["", "Date", "Who", "Affected employee", "Balance", "Old", "New", ""];

type AuditTableProps = {
  records: AuditRecord[];
};

export function AuditTable({ records }: AuditTableProps) {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const { showNotice } = useInteractionFeedback();
  const allSelected = records.length > 0 && records.every((record) => selectedIds.has(record.id));

  useEffect(() => {
    const visibleIds = new Set(records.map((record) => record.id));
    setSelectedIds((current) => new Set([...current].filter((id) => visibleIds.has(id))));
  }, [records]);

  const toggleAll = (checked: boolean) => {
    setSelectedIds(checked ? new Set(records.map((record) => record.id)) : new Set());
  };

  const toggleRow = (id: number, checked: boolean) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  return (
    <div className="table-viewport">
      <table className="audit-table">
        <colgroup>
          <col className="audit-col-check" />
          <col className="audit-col-date" />
          <col className="audit-col-person" />
          <col className="audit-col-person" />
          <col className="audit-col-balance" />
          <col className="audit-col-number" />
          <col className="audit-col-number" />
          <col className="audit-col-action" />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">
              <Checkbox
                checked={allSelected}
                onCheckedChange={(checked) => toggleAll(checked === true)}
                aria-label="Select all"
              />
            </th>
            {columns.slice(1).map((column, index) => (
              <th key={column || "actions"} className={index >= 3 ? "numeric-cell" : undefined} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr className="row-reveal" key={record.id}>
              <td className="numeric-cell">
                <Checkbox
                  checked={selectedIds.has(record.id)}
                  onCheckedChange={(checked) => toggleRow(record.id, checked === true)}
                  aria-label={"Select row " + record.id}
                />
              </td>
              <td>
                <span className="date-cell__date">{record.date}</span>
                <span className="date-cell__time">{record.time}</span>
              </td>
              <td><PersonLink name={record.actor} /></td>
              <td><PersonLink name={record.employee} /></td>
              <td className="numeric-cell">{record.balance}</td>
              <td className="numeric-cell">{record.oldValue.toFixed(2)}</td>
              <td className="numeric-cell">{record.newValue.toFixed(2)}</td>
              <td className="numeric-cell row-action-cell">
                <button
                  className="row-action"
                  type="button"
                  aria-label={"Actions for audit row " + record.id}
                  onClick={() => showNotice(`Для записи аудита №${record.id} дополнительное действие не предусмотрено макетом.`)}
                >
                  <AssetIcon src={ASSETS.icons.rowActions} size={ASSET_SIZES.icons.rowAction} />
                </button>
              </td>
            </tr>
          ))}
          {!records.length ? (
            <tr className="empty-state-row">
              <td colSpan={columns.length}>
                <div className="empty-state">
                  <strong>No audit entries found</strong>
                  <span>Change or clear the active filters.</span>
                </div>
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}

function PersonLink({ name }: { name: string }) {
  return (
    <div className="person-cell">
      <Avatar name={name} />
      <span className="person-cell__name" title={name}>{name}</span>
    </div>
  );
}
