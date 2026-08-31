import { ASSETS } from "../assets";
import { ASSET_SIZES } from "../config/assetSizes";

type AvatarProps = {
  name: string;
};

export function Avatar({ name }: AvatarProps) {
  return (
    <img
      className="employee-avatar"
      src={ASSETS.images.avatarPlaceholder}
      width={ASSET_SIZES.images.avatar}
      height={ASSET_SIZES.images.avatar}
      alt=""
      aria-hidden="true"
      data-avatar-for={name}
    />
  );
}
