import * as SelectPrimitive from "@radix-ui/react-select";

import { ASSETS } from "../../assets";
import { ASSET_SIZES } from "../../config/assetSizes";
import { cn } from "../../lib/utils";
import { AssetIcon } from "../AssetIcon";

type SelectOption = {
  value: string;
  label: string;
};

type SelectProps = {
  value: string;
  options: SelectOption[];
  ariaLabel: string;
  prefix?: string;
  className?: string;
  onValueChange?: (value: string) => void;
};

export function Select({ ariaLabel, className, onValueChange, options, prefix, value }: SelectProps) {
  return (
    <SelectPrimitive.Root value={value} onValueChange={onValueChange}>
      <SelectPrimitive.Trigger className={cn("ui-select", className)} aria-label={ariaLabel}>
        <span className="ui-select__text">
          {prefix ? <span className="ui-select__prefix">{prefix}</span> : null}
          <SelectPrimitive.Value />
        </span>
        <SelectPrimitive.Icon className="ui-select__icon">
          <AssetIcon src={ASSETS.icons.selectChevron} size={ASSET_SIZES.icons.control} />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content className="ui-select-content" position="popper" sideOffset={4}>
          <SelectPrimitive.Viewport>
            {options.map((option) => (
              <SelectPrimitive.Item key={option.value} value={option.value} className="ui-select-item">
                <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
