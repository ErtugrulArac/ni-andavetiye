const KIMLIK = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

export function kimlikGecerli(kimlik: string) {
  return KIMLIK.test(kimlik);
}

function yeniKimlik() {
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return [
    h.slice(0, 8),
    h.slice(8, 12),
    h.slice(12, 16),
    h.slice(16, 20),
    h.slice(20),
  ].join("-");
}

const ANAHTAR = "katilim-kimlik";
let bellek = "";

/** Tarayıcıda saklanan rastgele kimlik: aynı cihazın cevabı tek satırda kalır. */
export function cihazKimligi() {
  if (bellek) return bellek;
  let kimlik = "";
  try {
    kimlik = localStorage.getItem(ANAHTAR) ?? "";
  } catch {
    // depolama kapalıysa kimlik yalnızca sayfa açıkken geçerli olur
  }
  if (!kimlikGecerli(kimlik)) {
    kimlik = yeniKimlik();
    try {
      localStorage.setItem(ANAHTAR, kimlik);
    } catch {}
  }
  bellek = kimlik;
  return kimlik;
}
