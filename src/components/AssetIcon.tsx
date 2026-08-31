type AssetIconProps = {
  src: string;
  size: number;
  className?: string;
};

export function AssetIcon({ className, size, src }: AssetIconProps) {
  return (
    <img
      className={className ? `asset-icon ${className}` : "asset-icon"}
      src={src}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      draggable="false"
    />
  );
}
