"use client";

import { useRef, useState } from "react";
import Davetiye from "@/components/davetiye";
import Eller from "@/components/eller";
import Konum from "@/components/konum";
import { Isimler, type Durum } from "@/components/sahne";
import Tarih from "@/components/tarih";
import ParlakButon from "@/components/ui/parlak-buton";
import { elYazisi, isimYazisi } from "@/lib/yazi";
import "./karsilama.css";

/* ---- davetiye bilgileri: yazıları buradan değiştirin (isimler sahne.tsx'te) ---- */
const BASLIK = "Nişanlanıyoruz";
const BUTON_YAZISI = "Davetiyeyi Aç";

/** Alttaki kalplerin sırası ve ekran okuyucudaki adları */
const KISIMLAR = ["Karşılama", "Davetiye", "Tarih", "Konum"];

/** Kısım düğmelerindeki küçük kalp (yükleme ekranındakinin sade hali) */
const KUCUK_KALP =
  "M104 168C70 147 27 120 24 76 22 46 44 28 66 32 88 36 98 56 99 80 102 52 122 22 150 26 178 30 185 64 167 95 153 119 128 140 104 168Z";

/**
 * Kapının içindeki kısımlar aynı alanda durur: karşılama, davetiye, tarih,
 * konum.
 * İleri gidince kısım yukarı kayar, yenisi alttan gelir; geri dönünce tersi.
 * data-belir olanlar kapı açılınca sırayla belirir (bkz. girişkapı.tsx).
 */
export default function Karsilama() {
  const [kisim, setKisim] = useState(0);
  const davetiyeRef = useRef<HTMLElement>(null);
  const tarihRef = useRef<HTMLElement>(null);
  const konumRef = useRef<HTMLElement>(null);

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

  return (
    <div
      className={`${elYazisi.className} ${isimYazisi.variable} karsilama text-[#4a2f25]`}
    >
      <div
        data-durum={durum(0)}
        className="karsilama-ilk flex w-full flex-col items-center pt-[5svh] text-center sm:pt-0"
      >
        <div data-belir className="flex w-full justify-center">
          <Eller className="h-auto w-[min(92%,27svh)] sm:w-[min(100%,48svh)]" />
        </div>

        <h1
          data-belir
          className="isimler mt-[2.5svh] text-[clamp(1.85rem,min(9.4vw,8svh),3.8rem)] whitespace-nowrap"
        >
          <Isimler baglac="&" />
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
        <Konum durum={durum(3)} ref={konumRef} />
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
