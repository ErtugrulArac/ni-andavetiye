import { katilimDogrula } from "@/lib/katilim";
import { istekOku, tabloyaYaz, yanit } from "@/lib/tablo";

export const maxDuration = 30;

/** Katılım cevabını doğrular ve Google tablosuna kaydeder. */
export async function POST(request: Request) {
  const istek = await istekOku(request);
  if ("status" in istek) return yanit(istek.status);

  const katilim = katilimDogrula(istek.veri);
  // "tuzak" alanını insanlar görmez, yalnızca botlar doldurur
  if (!katilim || (istek.veri as { tuzak?: unknown }).tuzak) return yanit(400);

  return yanit(await tabloyaYaz(katilim));
}
