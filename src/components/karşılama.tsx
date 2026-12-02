"use client";

import { useRef, useState } from "react";
import Davetiye from "@/components/davetiye";
import Eller from "@/components/eller";
import KatilimBilgisi from "@/components/katılımbilgisi";
import Konum from "@/components/konum";
import type { Durum } from "@/components/sahne";
import Tarih from "@/components/tarih";
import ParlakButon from "@/components/ui/parlak-buton";
import { elYazisi } from "@/lib/yazi";
import "./karsilama.css";

/* ---- davetiye bilgileri: yazıları buradan değiştirin ---- */
const ISIM_1 = "İrem Esra";
const ISIM_2 = "Sefa Eren";
const BASLIK = "Nişanlanıyoruz";
const BUTON_YAZISI = "Davetiyeyi Aç";

/** Alttaki kalplerin sırası ve ekran okuyucudaki adları */
const KISIMLAR = ["Karşılama", "Davetiye", "Tarih", "Konum", "Katılım"];

/** Kısım düğmelerindeki küçük kalp (yükleme ekranındakinin sade hali) */
const KUCUK_KALP =
  "M104 168C70 147 27 120 24 76 22 46 44 28 66 32 88 36 98 56 99 80 102 52 122 22 150 26 178 30 185 64 167 95 153 119 128 140 104 168Z";

/**
 * Kapının içindeki kısımlar aynı alanda durur: karşılama, davetiye, tarih,
 * konum, katılım.
 * İleri gidince kısım yukarı kayar, yenisi alttan gelir; geri dönünce tersi.
 * data-belir olanlar kapı açılınca sırayla belirir (bkz. girişkapı.tsx).
 */
export default function Karsilama() {
  const [kisim, setKisim] = useState(0);
  const davetiyeRef = useRef<HTMLElement>(null);
  const tarihRef = useRef<HTMLElement>(null);
  const konumRef = useRef<HTMLElement>(null);
  const katilimRef = useRef<HTMLElement>(null);

  const durum = (sira: number): Durum =>
    sira === kisim ? "simdi" : sira < kisim ? "once" : "sonra";

  // basılan buton gizlenir: odak yeni kısma geçsin, sayfa kaymasın
  const davetiyeyeGec = () => {
    setKisim(1);
    requestAnimationFrame(() =>
      davetiyeRef.current?.focus({ preventScroll: true }),
    );
  };
  const tariheGec = () => {
    setKisim(2);
    requestAnimationFrame(() =>
      tarihRef.current?.focus({ preventScroll: true }),
    );
  };
  const konumaGec = () => {
    setKisim(3);
    requestAnimationFrame(() =>
      konumRef.current?.focus({ preventScroll: true }),
    );
  };
  const katilimaGec = () => {
    setKisim(4);
    requestAnimationFrame(() =>
      katilimRef.current?.focus({ preventScroll: true }),
    );
  };

  return (
    <div className={`${elYazisi.className} karsilama text-[#4a2f25]`}>
      <div
        data-durum={durum(0)}
        className="karsilama-ilk flex w-full flex-col items-center pt-[5svh] text-center sm:pt-0"
      >
        <div data-belir className="flex w-full justify-center">
          <Eller className="h-auto w-[min(92%,34svh)] sm:w-[min(100%,48svh)]" />
        </div>

        <h1
          data-belir
          className="mt-[3svh] text-[clamp(1.75rem,min(10.4vw,9svh),4.25rem)] leading-[1.05] whitespace-nowrap"
        >
          {/* telefonda iki satır, geniş ekranda tek satır */}
          <span className="block sm:inline">
            {ISIM_1} <span className="text-[#8e1f2b]">&amp;</span>
          </span>{" "}
          <span className="block sm:inline">{ISIM_2}</span>
        </h1>

        <p
          data-belir
          className="mt-[1.8svh] text-[clamp(0.95rem,min(4.6vw,3svh),1.4rem)] leading-tight tracking-[0.14em] uppercase"
        >
          {BASLIK}
        </p>

        <div data-belir className="mt-[3.5svh]">
          <ParlakButon onClick={davetiyeyeGec}>{BUTON_YAZISI}</ParlakButon>
        </div>
      </div>

      <div data-davetiye className="karsilama-davetiye">
        <Davetiye durum={durum(1)} ref={davetiyeRef} onIleri={tariheGec} />
      </div>

      <div data-davetiye className="karsilama-davetiye">
        <Tarih durum={durum(2)} ref={tarihRef} onIleri={konumaGec} />
      </div>

      <div data-davetiye className="karsilama-davetiye">
        <Konum durum={durum(3)} ref={konumRef} onIleri={katilimaGec} />
      </div>

      <div data-davetiye className="karsilama-davetiye">
        <KatilimBilgisi durum={durum(4)} ref={katilimRef} />
      </div>

      <nav aria-label="Davetiyenin kısımları" className="kisimlar">
        <div data-belir className="flex">
          {KISIMLAR.map((ad, sira) => (
            <button
              key={ad}
              type="button"
              aria-label={ad}
              aria-current={sira === kisim ? "step" : undefined}
              onClick={() => setKisim(sira)}
              className="kisim"
            >
              <svg viewBox="10 14 184 164" aria-hidden="true">
                <path d={KUCUK_KALP} />
              </svg>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
