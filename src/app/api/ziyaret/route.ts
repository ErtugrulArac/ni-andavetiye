import { isIP } from "node:net";
import { kimlikGecerli } from "@/lib/kimlik";
import { istekOku, tabloyaYaz, yanit } from "@/lib/tablo";

export const maxDuration = 30;

const BILINMIYOR = "Bilinmiyor";

function ipAdresi(basliklar: Headers) {
  const ip =
    basliklar.get("x-forwarded-for")?.split(",")[0].trim() ||
    basliklar.get("x-real-ip")?.trim() ||
    "";
  return isIP(ip) ? ip : BILINMIYOR;
}

/** Vercel'in IP adresinden tahmin ettiği şehir ve ülke; kesin konum değildir. */
function yaklasikKonum(basliklar: Headers) {
  let sehir = basliklar.get("x-vercel-ip-city") ?? "";
  try {
    sehir = decodeURIComponent(sehir);
  } catch {
    sehir = "";
  }
  const ulke = basliklar.get("x-vercel-ip-country") ?? "";
  const konum = [sehir, ulke].filter(Boolean).join(", ");
  return /^\p{L}[\p{L}\p{M} .,'’()-]{1,79}$/u.test(konum) ? konum : BILINMIYOR;
}

function cihazTuru(basliklar: Headers) {
  const ua = basliklar.get("user-agent") ?? "";
  if (/iPhone/.test(ua)) return "iPhone";
  if (/iPad/.test(ua)) return "iPad";
  if (/Android/.test(ua)) return "Android";
  if (/Windows/.test(ua)) return "Windows";
  if (/Macintosh/.test(ua)) return "Mac";
  if (/Linux/.test(ua)) return "Linux";
  return BILINMIYOR;
}

/**
 * Ziyaret eden cihazın IP adresini, yaklaşık konumunu ve türünü kaydeder.
 * Misafirler açılış ekranında ve katılım formunda bilgilendirilir.
 */
export async function POST(request: Request) {
  const istek = await istekOku(request);
  if ("status" in istek) return yanit(istek.status);

  const kimlik = (istek.veri as { kimlik?: unknown } | null)?.kimlik;
  if (typeof kimlik !== "string" || !kimlikGecerli(kimlik)) return yanit(400);

  return yanit(
    await tabloyaYaz({
      tur: "ziyaret",
      kimlik,
      ip: ipAdresi(request.headers),
      konum: yaklasikKonum(request.headers),
      cihaz: cihazTuru(request.headers),
    }),
  );
}
