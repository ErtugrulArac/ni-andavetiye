/** Yalnızca sunucuda kullanılır: istek kontrolü ve Google tablosuna yazma. */
const EN_FAZLA_BOYUT = 2000;

export function yanit(status: number) {
  return Response.json(
    { ok: status === 200 },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

/** Tarayıcıdan geliyorsa yalnızca bu sitenin kendi sayfasından kabul edilir. */
function kendiSitemiz(request: Request) {
  const kaynak = request.headers.get("origin");
  if (!kaynak) return true;
  try {
    return new URL(kaynak).host === request.headers.get("host");
  } catch {
    return false;
  }
}

/** İsteği kontrol edip JSON'unu okur; uygun değilse hata kodunu döner. */
export async function istekOku(
  request: Request,
): Promise<{ veri: unknown } | { status: number }> {
  if (!kendiSitemiz(request)) return { status: 403 };
  const metin = await request.text();
  if (metin.length > EN_FAZLA_BOYUT) return { status: 413 };
  try {
    return { veri: JSON.parse(metin) };
  } catch {
    return { status: 400 };
  }
}

/**
 * Veriyi Google tablosuna gönderir, sonucun HTTP kodunu döner.
 * Tablonun adresi (KATILIM_URL) gizlidir: tarayıcıya gitmez, loglara yazılmaz.
 */
export async function tabloyaYaz(veri: object) {
  const adres = process.env.KATILIM_URL?.trim();
  if (!adres) {
    console.error("Tabloya yazılamadı: KATILIM_URL tanımlı değil");
    return 503;
  }
  try {
    const cevap = await fetch(adres, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(veri),
      cache: "no-store",
      signal: AbortSignal.timeout(25_000),
    });
    const sonuc: { ok?: unknown; hata?: unknown } = await cevap.json();
    if (cevap.ok && sonuc.ok === true) return 200;
    console.error("Tablo kaydı kabul etmedi:", cevap.status, sonuc.hata);
  } catch (hata) {
    // hata metni adresi içerebilir, yalnızca türünü yaz
    console.error(
      "Tabloya ulaşılamadı:",
      hata instanceof Error ? hata.name : "bilinmeyen hata",
    );
  }
  return 502;
}
