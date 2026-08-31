export type Employee = {
  id: number;
  name: string;
  designation: string;
  al: number | null;
  ph: number | null;
  pdo: number | null;
  sl: number | null;
  ul: number | null;
  sl_hp: number | null;
  sl_up: number | null;
  pl: number | null;
  cl: number | null;
};

export type AuditRecord = {
  id: number;
  date: string;
  time: string;
  actor: string;
  employee: string;
  balance: string;
  oldValue: number;
  newValue: number;
};
