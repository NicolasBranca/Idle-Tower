// Hasta 999 exactos; después K y M, y desde mil millones pares de letras (aa, ab, ...). Coma decimal.
export function abreviar(n: number): string {
  if (!Number.isFinite(n)) return '∞';
  if (n < 999.5) return String(Math.round(n));
  let i = Math.floor(Math.log10(n) / 3);
  let v = n / 1000 ** i;
  if (v >= 999.5) { v /= 1000; i++; }
  const txt = (v >= 99.95 ? v.toFixed(0) : v >= 9.995 ? v.toFixed(1) : v.toFixed(2)).replace('.', ',');
  const letra = (k: number) => String.fromCharCode(97 + k);
  const sufijo = i === 1 ? 'K' : i === 2 ? 'M' : letra(Math.floor((i - 3) / 26)) + letra((i - 3) % 26);
  return `${txt} ${sufijo}`;
}
export function tiempo(s: number): string {
  s = Math.max(0, Math.round(s));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
  return h ? `${h} h ${m} min` : m ? `${m} min ${s % 60} s` : `${s} s`;
}
