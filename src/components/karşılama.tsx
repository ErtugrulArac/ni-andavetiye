"use client";

import { useId, useRef, useState } from "react";
import { Patrick_Hand } from "next/font/google";
import Davetiye from "@/components/davetiye";
import Eller from "@/components/eller";
import ParlakButon from "@/components/ui/parlak-buton";
import "./karsilama.css";

const elYazisi = Patrick_Hand({
  weight: "400",
  subsets: ["latin", "latin-ext"],
});

/* ---- davetiye bilgileri: yazıları buradan değiştirin ---- */
const ISIM_1 = "İrem";
const ISIM_2 = "Eren";
const BASLIK = "Nişanlanıyoruz";
const BUTON_YAZISI = "Davetiyeyi Aç";

/**
 * Kapı açılınca içeride görünen karşılama. data-belir olanlar scroll'la belirir.
 * Butona basınca karşılama yukarı kayar, davetiye aynı alana alttan gelir.
 */
export default function Karsilama() {
  const [acik, setAcik] = useState(false);
  const davetiyeId = useId();
  const davetiyeRef = useRef<HTMLElement>(null);
  const butonRef = useRef<HTMLButtonElement>(null);

  // odak görünen sahneye geçsin, sayfa kaymasın
  const gecis = (ac: boolean) => {
    setAcik(ac);
    requestAnimationFrame(() => {
      const hedef = ac ? davetiyeRef.current : butonRef.current;
      hedef?.focus({ preventScroll: true });
    });
  };

  return (
    <div
      data-acik={acik}
      className={`${elYazisi.className} karsilama text-[#4a2f25]`}
    >
      <div className="karsilama-ilk flex w-full flex-col items-center pt-[8svh] text-center sm:pt-0">
        <div data-belir className="flex w-full justify-center">
          <Eller className="h-auto w-[min(92%,37svh)] sm:w-[min(100%,52svh)]" />
        </div>

        <h1
          data-belir
          className="mt-[4svh] text-[clamp(2rem,min(13vw,9svh),4.25rem)] leading-none whitespace-nowrap"
        >
          {ISIM_1} <span className="text-[#8e1f2b]">&amp;</span> {ISIM_2}
        </h1>

        <p
          data-belir
          className="mt-[1.8svh] text-[clamp(0.95rem,min(4.6vw,3svh),1.4rem)] leading-tight tracking-[0.14em] uppercase"
        >
          {BASLIK}
        </p>

        <div data-belir className="mt-[4.5svh]">
          <ParlakButon
            ref={butonRef}
            aria-expanded={acik}
            aria-controls={davetiyeId}
            onClick={() => gecis(true)}
          >
            {BUTON_YAZISI}
          </ParlakButon>
        </div>
      </div>

      <div data-davetiye className="karsilama-davetiye">
        <Davetiye
          id={davetiyeId}
          ref={davetiyeRef}
          onGeri={() => gecis(false)}
        />
      </div>
    </div>
  );
}
