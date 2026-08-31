import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatBalance(value: number | null): string {
  return value === null ? "—" : value.toFixed(2);
}
