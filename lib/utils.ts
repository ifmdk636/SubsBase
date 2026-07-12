// utils/format.ts
import { numericFormatter } from "react-number-format";

export function formatDollar(value: number | string): string {
  // Pastikan ada desimal .00 kalau nilainya bulat, atau biarkan sesuai input
  return numericFormatter(String(value), {
    thousandSeparator: true,
    prefix: "$",
    // Tambahin ini kalau mau maksa selalu ada 2 angka di belakang koma (seperti $198.53)
    decimalScale: 2,
    fixedDecimalScale: true,
  });
}
