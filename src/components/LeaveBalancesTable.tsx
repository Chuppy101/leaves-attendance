import { Fragment, useEffect, useMemo, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";

import { ASSETS } from "../assets";
import { ASSET_SIZES } from "../config/assetSizes";
import { formatBalance } from "../lib/utils";
import type { Employee } from "../types";
import { AssetIcon } from "./AssetIcon";
import { Avatar } from "./Avatar";
import { useInteractionFeedback } from "./InteractionFeedback";

const columns = ["ID", "Name", "Designation", "AL", "PH", "PDO", "SL", "UL", "SL (HP)", "SL (UP)", "PL", "CL", ""];

const groupLayout = [
  {
    id: "label-2-a",
    leaves: [
      { id: "label-3-a", start: 0, end: 4 },
      { id: "label-3-b", start: 4, end: 7 },
    ],
  },
  {
    id: "label-2-b",
    leaves: [
      { id: "label-3-c", start: 7, end: 11 },
      { id: "label-3-d", start: 11, end: 15 },
    ],
  },
  {
    id: "label-2-c",
    leaves: [
      { id: "label-3-e", start: 15, end: 20 },
      { id: "label-3-f", start: 20, end: 25 },
    ],
  },
] as const;

const groupIds = ["label-1", ...groupLayout.flatMap((group) => [group.id, ...group.leaves.map((leaf) => leaf.id)])];
const expandedGroups = Object.fromEntries(groupIds.map((id) => [id, true]));
const actionMenuWidth = 240;
const actionMenuHeight = 54;
const actionMenuGap = 4;
const viewportPadding = 8;

type ActionMenuState = {
  employee: Employee;
  left: number;
  top: number;
};

type LeaveBalancesTableProps = {
  employees: Employee[];
  visibleEmployeeIds: number[];
  search: string;
  collapseAll: boolean;
};

export function LeaveBalancesTable({ collapseAll, employees, search, visibleEmployeeIds }: LeaveBalancesTableProps) {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(expandedGroups);
  const [actionMenu, setActionMenu] = useState<ActionMenuState | null>(null);
  const { showNotice } = useInteractionFeedback();
  const visibleIds = useMemo(() => new Set(visibleEmployeeIds), [visibleEmployeeIds]);

  useEffect(() => {
    setOpenGroups(Object.fromEntries(groupIds.map((id) => [id, !collapseAll])));
  }, [collapseAll]);

  useEffect(() => {
    if (search.trim()) setOpenGroups(expandedGroups);
  }, [search]);

  useEffect(() => {
    if (!actionMenu) return;

    const closeMenu = () => setActionMenu(null);
    const closeOnOutsideClick = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (target?.closest(".row-action-menu") || target?.closest("[aria-controls='manual-adjustment-menu']")) return;
      closeMenu();
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeMenu);
    window.addEventListener("scroll", closeMenu, true);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeMenu);
      window.removeEventListener("scroll", closeMenu, true);
    };
  }, [actionMenu]);

  const toggleGroup = (id: string) => {
    setOpenGroups((current) => ({ ...current, [id]: !current[id] }));
  };

  const toggleActionMenu = (event: MouseEvent<HTMLButtonElement>, employee: Employee) => {
    if (actionMenu?.employee.id === employee.id) {
      setActionMenu(null);
      return;
    }

    const anchor = event.currentTarget.getBoundingClientRect();
    const left = Math.max(
      viewportPadding,
      Math.min(anchor.right - actionMenuWidth, window.innerWidth - actionMenuWidth - viewportPadding),
    );
    const fitsBelow = anchor.bottom + actionMenuGap + actionMenuHeight <= window.innerHeight - viewportPadding;
    const top = fitsBelow
      ? anchor.bottom + actionMenuGap
      : Math.max(viewportPadding, anchor.top - actionMenuGap - actionMenuHeight);

    setActionMenu({ employee, left, top });
  };

  const employeeRows = (leafEmployees: Employee[]) => leafEmployees.map((employee) => (
    <tr className="employee-row row-reveal" key={employee.id}>
      <td className="secondary-cell">{employee.id}</td>
      <td>
        <div className="person-cell">
          <Avatar name={employee.name} />
          <span className="person-cell__name" title={employee.name}>{employee.name}</span>
        </div>
      </td>
      <td>
        <span className="designation-cell" title={employee.designation}>{employee.designation}</span>
      </td>
      <td className="numeric-cell">{formatBalance(employee.al)}</td>
      <td className="numeric-cell">{formatBalance(employee.ph)}</td>
      <td className="numeric-cell">{formatBalance(employee.pdo)}</td>
      <td className="numeric-cell">{formatBalance(employee.sl)}</td>
      <td className="numeric-cell">{formatBalance(employee.ul)}</td>
      <td className="numeric-cell">{formatBalance(employee.sl_hp)}</td>
      <td className="numeric-cell">{formatBalance(employee.sl_up)}</td>
      <td className="numeric-cell">{formatBalance(employee.pl)}</td>
      <td className="numeric-cell">{formatBalance(employee.cl)}</td>
      <td className="numeric-cell row-action-cell">
        <button
          className="row-action"
          type="button"
          aria-label={"Actions for " + employee.name}
          aria-controls="manual-adjustment-menu"
          aria-expanded={actionMenu?.employee.id === employee.id}
          onClick={(event) => toggleActionMenu(event, employee)}
        >
          <AssetIcon src={ASSETS.icons.rowActions} size={ASSET_SIZES.icons.rowAction} />
        </button>
      </td>
    </tr>
  ));

  return (
    <>
      <div className="table-viewport">
        <table className="balances-table">
        <colgroup>
          <col className="leave-col-id" />
          <col className="leave-col-name" />
          <col className="leave-col-designation" />
          {Array.from({ length: 9 }, (_, index) => <col className="leave-col-balance" key={index} />)}
          <col className="leave-col-action" />
        </colgroup>
        <tbody>
          <AccordionRow
            id="label-1"
            label="Label"
            level={1}
            open={openGroups["label-1"]}
            onToggle={toggleGroup}
          />

          {openGroups["label-1"] ? groupLayout.map((group) => {
            const visibleLeaves = group.leaves.map((leaf) => ({
              ...leaf,
              employees: employees.slice(leaf.start, leaf.end).filter((employee) => visibleIds.has(employee.id)),
            })).filter((leaf) => leaf.employees.length);

            if (!visibleLeaves.length) return null;

            return (
              <Fragment key={group.id}>
                <AccordionRow
                  id={group.id}
                  label="Label 2"
                  level={2}
                  open={openGroups[group.id]}
                  onToggle={toggleGroup}
                />
                {openGroups[group.id] ? visibleLeaves.map((leaf) => (
                  <Fragment key={leaf.id}>
                    <AccordionRow
                      id={leaf.id}
                      label="Label 3"
                      level={3}
                      open={openGroups[leaf.id]}
                      onToggle={toggleGroup}
                    />
                    {openGroups[leaf.id] ? (
                      <>
                        <ColumnHeaderRow />
                        {employeeRows(leaf.employees)}
                        <tr className="group-spacer" aria-hidden="true"><td colSpan={columns.length} /></tr>
                      </>
                    ) : null}
                  </Fragment>
                )) : null}
              </Fragment>
            );
          }) : null}

          {!visibleEmployeeIds.length ? (
            <tr className="empty-state-row">
              <td colSpan={columns.length}>
                <div className="empty-state">
                  <strong>No employees found</strong>
                  <span>No names or active filters match “{search}”.</span>
                </div>
              </td>
            </tr>
          ) : null}
        </tbody>
        </table>
      </div>
      {actionMenu ? createPortal(
        <div
          id="manual-adjustment-menu"
          className="row-action-menu menu-surface--animated"
          role="menu"
          style={{ left: actionMenu.left, top: actionMenu.top }}
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              showNotice(`Ручная корректировка выбрана для ${actionMenu.employee.name}. Сохранение не входит в тестовое задание.`);
              setActionMenu(null);
            }}
          >
            <AssetIcon src={ASSETS.icons.manualAdjustment} size={ASSET_SIZES.icons.control} />
            Manual adjustment
          </button>
        </div>,
        document.body,
      ) : null}
    </>
  );
}

function AccordionRow({
  id,
  label,
  level,
  onToggle,
  open,
}: {
  id: string;
  label: string;
  level: 1 | 2 | 3;
  onToggle: (id: string) => void;
  open: boolean;
}) {
  return (
    <tr className={`accordion-row accordion-row--level-${level}`}>
      <td colSpan={columns.length}>
        <button type="button" aria-expanded={open} onClick={() => onToggle(id)}>
          <AssetIcon
            src={ASSETS.icons.accordionChevron}
            className={open ? "accordion-caret accordion-caret--open" : "accordion-caret"}
            size={ASSET_SIZES.icons.accordion}
          />
          <span>{label}</span>
        </button>
      </td>
    </tr>
  );
}

function ColumnHeaderRow() {
  return (
    <tr className="balances-header-row row-reveal">
      {columns.map((column, index) => (
        <th key={column || "actions"} className={index >= 3 ? "numeric-cell" : undefined} scope="col">
          {column}
        </th>
      ))}
    </tr>
  );
}
