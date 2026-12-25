// Tres capas: dos copias alternadas en localStorage, una copia diaria en IndexedDB y exportar/importar.
import { partidaNueva, type Guardado } from '../sim/estado';

const PREFIJO = `torre:${import.meta.env.BASE_URL}`; // la beta y la estable nunca se mezclan
const CLAVES = [`${PREFIJO}a`, `${PREFIJO}b`];
const CLAVE_EXPORTADO = `${PREFIJO}exportado`;
export const estado = { ultimo: 0, error: '', protegido: null as boolean | null };

function suma(texto: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(16);
}

/** null si hay un número que JSON rompería (Infinity o NaN). */
export function serializar(g: Guardado): string | null {
  let mal = false;
  const cuerpo = JSON.stringify({ ...g, suma: '' }, (_, v) => {
    if (typeof v === 'number' && !Number.isFinite(v)) mal = true;
    return v;
  });
  if (mal) return null;
  return cuerpo.replace('"suma":""', `"suma":"${suma(cuerpo)}"`);
}

export function leer(texto: string | null): Guardado | null {
  if (!texto) return null;
  try {
    const g = JSON.parse(texto) as Guardado;
    const cuerpo = texto.replace(`"suma":"${g.suma}"`, '"suma":""');
    if (suma(cuerpo) !== g.suma) return null;
    return migrar(g);
  } catch {
    return null;
  }
}

/** Completa campos nuevos sobre una partida vieja. Un cambio de formato suma un paso acá. */
export function migrar(g: Guardado): Guardado | null {
  if (g.formato !== 1) return null;
  const n = partidaNueva();
  // JSON guarda como null los niveles sin marca: vuelven a quedar vacíos
  const huecos = (a: number[] = []) => a.map((v) => v ?? undefined) as number[];
  return {
    ...n, ...g,
    permanente: { ...n.permanente, ...g.permanente },
    corrida: { ...n.corrida, ...g.corrida, marcas: huecos(g.corrida?.marcas) },
    fantasma: huecos(g.fantasma),
    libro: { ...n.libro, ...g.libro },
    ajustes: { ...n.ajustes, ...g.ajustes, autoCompra: { ...n.ajustes.autoCompra, ...g.ajustes?.autoCompra } },
  };
}

export function cargar(): Guardado | null {
  const copias = CLAVES.map((k) => leer(localStorage.getItem(k))).filter((g): g is Guardado => !!g);
  return copias.sort((a, b) => b.secuencia - a.secuencia)[0] ?? null;
}

export function guardar(g: Guardado): boolean {
  g.secuencia++;
  g.hora = Date.now();
  g.version = __VERSION__;
  const texto = serializar(g);
  if (!texto) { estado.error = 'La partida tiene un número inválido; no se guardó.'; return false; }
  try {
    localStorage.setItem(CLAVES[g.secuencia % 2]!, texto);
  } catch (e) {
    estado.error = String(e);
    return false;
  }
  estado.ultimo = g.hora;
  void diaria(texto);
  return true;
}

function base(): Promise<IDBDatabase> {
  return new Promise((ok, mal) => {
    const p = indexedDB.open(`${PREFIJO}copias`, 1);
    p.onupgradeneeded = () => p.result.createObjectStore('dias');
    p.onsuccess = () => ok(p.result);
    p.onerror = () => mal(p.error);
  });
}
let ultimoDia = '';
let ultimaDiaria = 0;
async function diaria(texto: string) {
  const dia = new Date().toISOString().slice(0, 10);
  if (dia === ultimoDia && Date.now() - ultimaDiaria < 600_000) return;
  ultimoDia = dia;
  ultimaDiaria = Date.now();
  try {
    const db = await base();
    const t = db.transaction('dias', 'readwrite'), s = t.objectStore('dias');
    s.put(texto, dia);
    const claves = s.getAllKeys();
    claves.onsuccess = () => { for (const k of claves.result.slice(0, -7)) s.delete(k); };
    t.oncomplete = () => db.close();
  } catch { /* la copia diaria es un extra */ }
}
/** La copia diaria más nueva, por si localStorage se perdió. */
export async function recuperar(): Promise<Guardado | null> {
  try {
    const db = await base();
    return await new Promise((ok) => {
      const p = db.transaction('dias').objectStore('dias').getAll();
      p.onsuccess = () => ok((p.result as string[]).map(leer).filter((g): g is Guardado => !!g).sort((a, b) => b.secuencia - a.secuencia)[0] ?? null);
      p.onerror = () => ok(null);
    });
  } catch {
    return null;
  }
}

export async function proteger() {
  try {
    estado.protegido = (await navigator.storage?.persisted?.()) || (await navigator.storage?.persist?.()) || false;
  } catch {
    estado.protegido = false;
  }
}

export function exportarTexto(g: Guardado): string {
  localStorage.setItem(CLAVE_EXPORTADO, String(Date.now()));
  return serializar(g) ?? '';
}
export const importarTexto = (t: string) => leer(t.trim());
/** Días desde el último export (desde la primera vez que se preguntó, si nunca). */
export function diasSinExportar(): number {
  let t = Number(localStorage.getItem(CLAVE_EXPORTADO));
  if (!t) { t = Date.now(); localStorage.setItem(CLAVE_EXPORTADO, String(t)); }
  return (Date.now() - t) / 86_400_000;
}
/** Pisa las dos copias con la partida importada o una nueva. */
export function reemplazar(g: Guardado) {
  g.secuencia += 1000;
  for (const k of CLAVES) localStorage.removeItem(k);
  guardar(g);
}
