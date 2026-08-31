import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { ASSETS } from "../assets";
import { ASSET_SIZES } from "../config/assetSizes";
import { AssetIcon } from "./AssetIcon";
import { useInteractionFeedback } from "./InteractionFeedback";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Input } from "./ui/input";

type LeaveTableControlsProps = {
  search: string;
  onSearchChange: (value: string) => void;
  collapseAll: boolean;
  onToggleCollapseAll: () => void;
  hideArchived: boolean;
  onToggleHideArchived: () => void;
  negativeOnly: boolean;
  onNegativeOnlyChange: (checked: boolean) => void;
  missingOnly: boolean;
  onMissingOnlyChange: (checked: boolean) => void;
};

export function LeaveTableControls({
  collapseAll,
  hideArchived,
  missingOnly,
  negativeOnly,
  onMissingOnlyChange,
  onNegativeOnlyChange,
  onSearchChange,
  onToggleCollapseAll,
  onToggleHideArchived,
  search,
}: LeaveTableControlsProps) {
  const navigate = useNavigate();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { showNotice } = useInteractionFeedback();

  return (
    <div className="table-toolbar">
      <div className="table-toolbar__search">
        <Button
          size="icon"
          aria-label="Import balances"
          onClick={() => showNotice("Импорт доступен для нажатия, но загрузка файлов не входит в тестовое задание.")}
        >
          <AssetIcon src={ASSETS.icons.importBalances} size={ASSET_SIZES.icons.control} />
        </Button>
        <Input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by name or email"
          aria-label="Search employees by name"
        />
      </div>

      <div className="table-toolbar__actions">
        <div className="filter-control">
          <Button
            aria-expanded={filtersOpen}
            aria-pressed={filtersOpen}
            data-active={filtersOpen || negativeOnly || missingOnly}
            onClick={() => setFiltersOpen((current) => !current)}
          >
            <AssetIcon src={ASSETS.icons.filters} size={ASSET_SIZES.icons.control} />Filters
          </Button>
          {filtersOpen ? (
            <div className="filter-menu menu-surface--animated" role="menu" aria-label="Employee filters">
              <label className="filter-menu__option">
                <Checkbox
                  checked={negativeOnly}
                  onCheckedChange={(checked) => onNegativeOnlyChange(checked === true)}
                />
                <span>Negative balances</span>
              </label>
              <label className="filter-menu__option">
                <Checkbox
                  checked={missingOnly}
                  onCheckedChange={(checked) => onMissingOnlyChange(checked === true)}
                />
                <span>Missing balances</span>
              </label>
            </div>
          ) : null}
        </div>
        <Button
          className="collapse-button"
          aria-pressed={collapseAll}
          data-active={collapseAll}
          onClick={onToggleCollapseAll}
        >
          <AssetIcon src={ASSETS.icons.collapseExpand} size={ASSET_SIZES.icons.control} />
          {collapseAll ? "Expand all" : "Collapse all"}
        </Button>
        <Button
          className="radio-button"
          aria-pressed={hideArchived}
          data-active={hideArchived}
          onClick={() => {
            onToggleHideArchived();
            showNotice("Видимость архивных записей изменена. В исходных данных нет признака архива.");
          }}
        >
          Hide Archived
        </Button>
        <Button className="radio-button" onClick={() => navigate("/balance-audit")}>Balance Audit</Button>
      </div>
    </div>
  );
}
