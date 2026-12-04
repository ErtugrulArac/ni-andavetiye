"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import Kalp from "@/components/kalp";
import { elYazisi } from "@/lib/yazi";
import { MASAUSTU } from "@/lib/cihaz";
import "./muhur.css";

gsap.registerPlugin(useGSAP);

/** public/frames/kapi/<kalite>/001.webp ... 073.webp */
const KARE_SAYISI = 73;
const KAYNAK_EN = 1080;
const KAYNAK_BOY = 1916;
/** 620w setinin gerçek yüksekliği (ffmpeg scale=620:-2 sonucu) */
const KUCUK_BOY = 1100;

/** Kareler hemen inse bile kalp çizilip birkaç kez atsın (ms) */
const EN_AZ_YUKLEME = 2200;

/** Kapının açılma süresi (sn); içerik ardından kendiliğinden belirir */
const KAPI_SURESI = 2.6;

/** Kapıyı açan tuşlar */
const TUSLAR = ["ArrowDown", "PageDown", " ", "Enter", "End"];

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
    // masaüstünde davetiye gizli (bkz. masaustu.tsx): kareleri boşuna indirme
    if (window.matchMedia(MASAUSTU).matches) return;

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

  /* ---- ilk kaydırmada kapı kendiliğinden açılır ---- */
  useGSAP(
    () => {
      const sarmal = sarmalRef.current;
      if (!hazir || !sarmal) return;

      cizRef.current(0);

      // hareket azaltma tercihi: kapıyı açık göster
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
      const akis = gsap
        .timeline({ paused: true })
        .to(ipucuRef.current, { autoAlpha: 0, duration: 0.4 }, 0)
        .to(
          durum,
          {
            k: KARE_SAYISI - 1,
            duration: KAPI_SURESI,
            ease: "power1.inOut",
            snap: { k: 1 },
            onUpdate: () => cizRef.current(durum.k),
          },
          0,
        )
        // kapı tamamen açılınca içerik sırayla belirir, kurdele çizilir
        .set(icerikRef.current, { autoAlpha: 1 }, KAPI_SURESI)
        .to(
          belirenler,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.18,
            ease: "power2.out",
          },
          KAPI_SURESI + 0.05,
        )
        .to(davetiye, { opacity: 1, duration: 0.4 }, KAPI_SURESI + 0.05)
        .to(
          cizilenler,
          {
            strokeDashoffset: 0,
            autoRound: false, // 0-1 arası değer tam sayıya yuvarlanmasın
            duration: 0.75,
            stagger: 0.22,
            ease: "power1.inOut",
          },
          KAPI_SURESI + 0.15,
        );

      // tek bir kaydırma, kaydırma hareketi, dokunma veya tuş yeterli
      let basladi = false;
      let dokunY: number | null = null;
      const basla = () => {
        if (basladi) return;
        basladi = true;
        kaldir();
        akis.play();
      };
      const teker = (e: WheelEvent) => {
        if (Math.abs(e.deltaY) > 2) basla();
      };
      const dokunBasla = (e: TouchEvent) => {
        dokunY = e.touches[0]?.clientY ?? null;
      };
      const dokunKay = (e: TouchEvent) => {
        const y = e.touches[0]?.clientY;
        if (dokunY !== null && y !== undefined && Math.abs(y - dokunY) > 12)
          basla();
      };
      const tus = (e: KeyboardEvent) => {
        if (TUSLAR.includes(e.key)) basla();
      };
      const kaldir = () => {
        window.removeEventListener("wheel", teker);
        window.removeEventListener("touchstart", dokunBasla);
        window.removeEventListener("touchmove", dokunKay);
        window.removeEventListener("keydown", tus);
        sarmal.removeEventListener("click", basla);
      };
      window.addEventListener("wheel", teker, { passive: true });
      window.addEventListener("touchstart", dokunBasla, { passive: true });
      window.addEventListener("touchmove", dokunKay, { passive: true });
      window.addEventListener("keydown", tus);
      sarmal.addEventListener("click", basla);
      return kaldir;
    },
    { dependencies: [hazir] },
  );

  return (
    <section
      ref={sarmalRef}
      aria-label="Giriş kapısı"
      // sayfa kaymaz: her şey tek ekranda, kapının içinde
      className="relative h-dvh w-full shrink-0 overflow-hidden bg-[#f0ece4]"
    >
      <div className="relative h-full w-full">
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
          role="progressbar"
          aria-label="Davetiye yükleniyor"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={yuzde}
          className={`absolute inset-0 flex items-center justify-center bg-[#e9e3d8] transition-[opacity,visibility] duration-1000 ease-in-out ${
            hazir ? "pointer-events-none invisible opacity-0 delay-800" : "opacity-100"
          }`}
        >
          <Kalp ilerleme={yuzde / 100} />
        </div>

        {/* açılış ipucu: mühürden halkalar yayılır, ilk harekette kaybolur */}
        <div
          className={`muhur pointer-events-none absolute inset-0 transition-opacity duration-700 motion-reduce:hidden ${
            hazir ? "opacity-100 delay-1800" : "opacity-0"
          }`}
        >
          {/* GSAP bunu soldurur; halkaların yeri ve hareketi muhur.css'te */}
          <div ref={ipucuRef} className="muhur-alan">
            <span className="muhur-isik" />
            <span className="muhur-halka" />
            <span className="muhur-halka" />
            <span className="muhur-halka" />
            <span className={`muhur-yazi ${elYazisi.className}`}>Dokunun</span>
          </div>
        </div>
      </div>
    </section>
  );
}
