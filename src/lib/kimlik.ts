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

const bellek = new Map<string, string>();

/**
 * Tarayıcıda saklanan rastgele kimlik: aynı cihaz tabloda tek satırda kalır.
 * Katılım ve ziyaret farklı anahtar kullanır; ikisi birbirine bağlanmaz.
 */
export function cihazKimligi(anahtar: "katilim-kimlik" | "ziyaret-kimlik") {
  let kimlik = bellek.get(anahtar) ?? "";
  if (kimlik) return kimlik;
  try {
    kimlik = localStorage.getItem(anahtar) ?? "";
  } catch {
    // depolama kapalıysa kimlik yalnızca sayfa açıkken geçerli olur
  }
  if (!kimlikGecerli(kimlik)) {
    kimlik = yeniKimlik();
    try {
      localStorage.setItem(anahtar, kimlik);
    } catch {}
  }
  bellek.set(anahtar, kimlik);
  return kimlik;
}
