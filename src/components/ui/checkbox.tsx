import * as CheckboxPrimitive from "@radix-ui/react-checkbox";

import { ASSETS } from "../../assets";
import { AssetIcon } from "../AssetIcon";
import { ASSET_SIZES } from "../../config/assetSizes";
import { cn } from "../../lib/utils";

type CheckboxProps = CheckboxPrimitive.CheckboxProps & {
  className?: string;
};

export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <CheckboxPrimitive.Root className={cn("ui-checkbox", className)} {...props}>
      <CheckboxPrimitive.Indicator className="ui-checkbox__indicator">
        <AssetIcon src={ASSETS.icons.checkboxCheck} size={ASSET_SIZES.icons.checkbox} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
