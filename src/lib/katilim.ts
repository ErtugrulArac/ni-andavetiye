import { kimlikGecerli } from "@/lib/kimlik";

/** Form ile sunucunun ortak kuralları (Google tablosundaki kodla aynı). */
export type Katilim = {
  ad: string;
  katiliyor: boolean;
  /** kendisi dahil gelecek kişi sayısı; katılmıyorsa 0 */
  kisi: number;
  /** cihaza özel kimlik: aynı cihazdan gelen yeni cevap eskisini günceller */
  kimlik: string;
};

export const EN_FAZLA_KISI = 20;

const AD = /^\p{L}[\p{L}\p{M} .'’-]{1,59}$/u;

export function adDuzelt(ad: string) {
  return ad.trim().replace(/\s+/g, " ");
}

export function adGecerli(ad: string) {
  return AD.test(ad);
}

/** Gelen veriyi doğrular; geçersizse null döner. */
export function katilimDogrula(veri: unknown): Katilim | null {
  if (typeof veri !== "object" || veri === null) return null;
  const { ad, katiliyor, kisi, kimlik } = veri as Record<string, unknown>;

  if (typeof ad !== "string" || ad.length > 200) return null;
  if (typeof katiliyor !== "boolean") return null;
  if (typeof kimlik !== "string" || !kimlikGecerli(kimlik)) return null;

  const temizAd = adDuzelt(ad);
  if (!adGecerli(temizAd)) return null;

  if (!katiliyor) return { ad: temizAd, katiliyor, kisi: 0, kimlik };
  if (typeof kisi !== "number" || !Number.isInteger(kisi)) return null;
  if (kisi < 1 || kisi > EN_FAZLA_KISI) return null;
  return { ad: temizAd, katiliyor, kisi, kimlik };
}
