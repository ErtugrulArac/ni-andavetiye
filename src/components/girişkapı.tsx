"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Kalp from "@/components/kalp";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** public/frames/kapi/<kalite>/001.webp ... 073.webp */
const KARE_SAYISI = 73;
const KAYNAK_EN = 1080;
const KAYNAK_BOY = 1916;
/** 620w setinin gerçek yüksekliği (ffmpeg scale=620:-2 sonucu) */
const KUCUK_BOY = 1100;

/** Kareler hemen inse bile kalp çizilip birkaç kez atsın (ms) */
const EN_AZ_YUKLEME = 2200;

/** Ziyaret kaydı (bkz. api/ziyaret) için açılıştaki bilgilendirme */
const GIZLILIK =
  "Bu davetiyede ziyaret zamanı, IP adresi, yaklaşık konum ve cihaz türü kaydedilir.";

type Kalite = 620 | 1080;

function kareYolu(kalite: Kalite, i: number) {
  return `/frames/kapi/${kalite}/${String(i).padStart(3, "0")}.webp`;
}

/**
 * Ekran ve bağlantıya göre hangi kare setini indireceğimizi seçer.
 * 620w set ~3.3MB, 1080w set ~5.7MB.
 */
function kaliteSec(): Kalite {
  const bag = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;

  if (bag?.saveData) return 620;
  if (bag?.effectiveType && /slow-2g|2g|3g/.test(bag.effectiveType)) return 620;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const en = window.innerWidth * dpr;
  const boy = window.innerHeight * dpr;
  // cover ile kaplamak için gereken kaynak yüksekliği
  const gereken = Math.max(boy, en * (KAYNAK_BOY / KAYNAK_EN));

  return gereken > KUCUK_BOY ? 1080 : 620;
}

/**
 * children: kapı açılınca içerideki panelde görünen içerik.
 * İçindeki [data-belir] öğeleri sırayla belirir, [data-ciz] yolları çizilir.
 */
export default function GirisKapi({ children }: { children: ReactNode }) {
  const sarmalRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const icerikRef = useRef<HTMLDivElement | null>(null);
  const ipucuRef = useRef<HTMLDivElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const karelerRef = useRef<HTMLImageElement[]>([]);
  const aktifRef = useRef(0);
  const cizRef = useRef<(k: number) => void>(() => {});

  const [yuzde, setYuzde] = useState(0);
  const [hazir, setHazir] = useState(false);

  /* ---- kareleri indir ---- */
  useEffect(() => {
    let iptal = false;
    const kalite = kaliteSec();
    let sayac = 0;

    const indir = (i: number) =>
      new Promise<HTMLImageElement>((bitti) => {
        const img = new Image();
        img.decoding = "async";
        img.src = kareYolu(kalite, i);
        const tamam = () => {
          if (iptal) return;
          sayac += 1;
          setYuzde(Math.round((sayac / KARE_SAYISI) * 100));
          bitti(img);
        };
        img.onload = () => {
          // decode'u peşinen yap: ilk scroll'da çizim takılmasın
          if (img.decode) img.decode().then(tamam, tamam);
          else tamam();
        };
        img.onerror = tamam;
        karelerRef.current[i - 1] = img;
      });

    const sira = Array.from({ length: KARE_SAYISI }, (_, k) => k + 1);
    let zamanlayici: ReturnType<typeof setTimeout> | undefined;
    const enAzSure = new Promise<void>((bitti) => {
      zamanlayici = setTimeout(bitti, EN_AZ_YUKLEME);
    });
    Promise.all([enAzSure, ...sira.map(indir)]).then(() => {
      if (!iptal) setHazir(true);
    });

    return () => {
      iptal = true;
      clearTimeout(zamanlayici);
    };
  }, []);

  /* ---- canvas boyutu + çizim ---- */
  useEffect(() => {
    const ciz = (k: number) => {
      const c = canvasRef.current;
      const ctx = ctxRef.current;
      const img = karelerRef.current[k];
      if (!c || !ctx || !img?.complete || !img.naturalWidth) return;

      aktifRef.current = k;
      const oran = Math.max(c.width / img.naturalWidth, c.height / img.naturalHeight);
      const w = img.naturalWidth * oran;
      const h = img.naturalHeight * oran;
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.drawImage(img, (c.width - w) / 2, (c.height - h) / 2, w, h);
    };

    const boyutla = () => {
      const c = canvasRef.current;
      if (!c) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const en = Math.round(c.clientWidth * dpr);
      const boy = Math.round(c.clientHeight * dpr);
      if (en === c.width && boy === c.height) return;
      c.width = en;
      c.height = boy;
      ciz(aktifRef.current);
    };

    const c = canvasRef.current;
    if (c) ctxRef.current = c.getContext("2d", { alpha: false });
    cizRef.current = ciz;
    boyutla();

    const ro = new ResizeObserver(boyutla);
    if (c) ro.observe(c);
    return () => ro.disconnect();
  }, [hazir]);

  /* ---- scroll'a bağla ---- */
  useGSAP(
    () => {
      if (!hazir || !sarmalRef.current) return;

      cizRef.current(0);

      // hareket azaltma tercihi: kapıyı açık göster, scroll'a bağlamadan
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        cizRef.current(KARE_SAYISI - 1);
        gsap.set(icerikRef.current, { autoAlpha: 1 });
        return;
      }

      const belirenler = gsap.utils.toArray<HTMLElement>(
        "[data-belir]",
        icerikRef.current,
      );
      const cizilenler = gsap.utils.toArray<SVGPathElement>(
        "[data-ciz]",
        icerikRef.current,
      );
      const davetiye = gsap.utils.toArray<HTMLElement>(
        "[data-davetiye]",
        icerikRef.current,
      );
      gsap.set(belirenler, { autoAlpha: 0, y: 18 });
      gsap.set(davetiye, { opacity: 0 });
      gsap.set(cizilenler, { strokeDashoffset: 1 });

      const durum = { k: 0 };
      gsap
        .timeline({
          scrollTrigger: {
            trigger: sarmalRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
          },
        })
        .to(
          durum,
          {
            k: KARE_SAYISI - 1,
            duration: 0.6,
            ease: "none",
            snap: { k: 1 },
            onUpdate: () => cizRef.current(durum.k),
          },
          0,
        )
        .to(ipucuRef.current, { autoAlpha: 0, duration: 0.08, ease: "none" }, 0)
        // kapı tamamen açılınca içerik sırayla belirir, kurdele çizilir
        .set(icerikRef.current, { autoAlpha: 1 }, 0.6)
        .to(
          belirenler,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.1,
            stagger: 0.06,
            ease: "power2.out",
          },
          0.61,
        )
        // davetiye açıkken geri kaydırılırsa kapıyla birlikte solsun
        .to(davetiye, { opacity: 1, duration: 0.1, ease: "none" }, 0.61)
        .to(
          cizilenler,
          {
            strokeDashoffset: 0,
            autoRound: false, // 0-1 arası değer tam sayıya yuvarlanmasın
            duration: 0.16,
            stagger: 0.06,
            ease: "power1.inOut",
          },
          0.64,
        )
        // sondaki pay: mobilde adres çubuğu gizlenince scroll biraz kısalır,
        // yazı yine de tam görünür hale gelsin
        .to({}, { duration: 0.08 });
    },
    { dependencies: [hazir] },
  );

  return (
    <section
      ref={sarmalRef}
      aria-label="Giriş kapısı"
      // 350vh = kapının scroll uzunluğu; büyütmek animasyonu yavaşlatır
      className="relative h-[350vh] w-full shrink-0 bg-[#f0ece4] motion-reduce:h-dvh"
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden">
        <canvas ref={canvasRef} className="block h-full w-full" />

        {/* kapının içindeki yazı */}
        <div
          ref={icerikRef}
          className="invisible absolute inset-0 flex items-center justify-center opacity-0"
        >
          <div className="w-[70%] max-w-lg">
            {children}
          </div>
        </div>

        {/* yükleniyor katmanı — gecikme, kalbin çizimi bitsin diye */}
        <div
          className={`absolute inset-0 flex items-center justify-center bg-[#e9e3d8] transition-[opacity,visibility] duration-1000 ease-in-out ${
            hazir ? "pointer-events-none invisible opacity-0 delay-800" : "opacity-100"
          }`}
        >
          <div
            role="progressbar"
            aria-label="Davetiye yükleniyor"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={yuzde}
          >
            <Kalp ilerleme={yuzde / 100} />
          </div>
          <p className="absolute inset-x-8 bottom-[5svh] text-center text-xs leading-relaxed text-balance text-[#5c4330]">
            {GIZLILIK}
          </p>
        </div>

        {/* scroll ipucu */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-10 transition-opacity duration-700 motion-reduce:hidden ${
            hazir ? "opacity-100 delay-1800" : "opacity-0"
          }`}
        >
          <div ref={ipucuRef} className="flex flex-col items-center gap-3">
            <span className="text-[0.7rem] tracking-[0.3em] text-[#5c4330]/70 uppercase">
              Kaydırın
            </span>
            <span className="h-10 w-px animate-pulse bg-gradient-to-b from-[#5c4330]/60 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
