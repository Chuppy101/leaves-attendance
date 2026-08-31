import { useMemo, useState } from "react";

import { ASSETS } from "../assets";
import { ASSET_SIZES } from "../config/assetSizes";
import { AssetIcon } from "./AssetIcon";
import { Checkbox } from "./ui/checkbox";
import { Input } from "./ui/input";

const initialGroups = Array.from({ length: 7 }, (_, index) => ({
  id: index + 1,
  name: "Scalini Group",
  checked: index < 3,
}));

export function ChainSelector() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [groups, setGroups] = useState(initialGroups);
  const visibleGroups = useMemo(
    () => groups.filter((group) => group.name.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase())),
    [groups, search],
  );

  const reset = () => {
    setGroups(initialGroups.map((group) => ({ ...group, checked: false })));
    setSearch("");
  };

  return (
    <div className="chain-selector">
      <button
        className="ui-select chain-selector__trigger"
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="ui-select__text">
          <span className="ui-select__prefix">Chain:</span>
          <span>{open ? "Search Chain" : "All"}</span>
        </span>
        <AssetIcon
          src={ASSETS.icons.chainChevron}
          className={open ? "select-caret select-caret--open" : "select-caret"}
          size={ASSET_SIZES.icons.control}
        />
      </button>

      {open ? (
        <div className="chain-menu menu-surface--animated" role="menu" aria-label="Chain menu">
          <div className="chain-menu__search-row">
            <Input
              className="chain-menu__search"
              placeholder="Search Chain"
              aria-label="Search chain"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <button type="button" className="chain-menu__reset" onClick={reset}>Reset</button>
          </div>
          <div className="chain-menu__options">
            {visibleGroups.map((group, index) => (
              <label className="chain-menu__option" key={group.id}>
                <Checkbox
                  checked={group.checked}
                  onCheckedChange={(checked) => setGroups((current) => current.map((item) => (
                    item.id === group.id ? { ...item, checked: checked === true } : item
                  )))}
                  aria-label={(group.checked ? "Selected " : "Unselected ") + group.name + " " + (index + 1)}
                />
                <span>{group.name}</span>
              </label>
            ))}
            {!visibleGroups.length ? <div className="chain-menu__empty">No chains found</div> : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
