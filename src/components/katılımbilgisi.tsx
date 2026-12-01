"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { KALEM_YOLU, MUREKKEP } from "@/components/kalp";
import {
  Fiyonk,
  Isimler,
  Satir,
  type KisimProps,
} from "@/components/sahne";
import ParlakButon from "@/components/ui/parlak-buton";
import {
  adDuzelt,
  adGecerli,
  EN_FAZLA_KISI,
  type Katilim,
} from "@/lib/katilim";
import { cihazKimligi } from "@/lib/kimlik";
import "./katilim.css";

/* ---- katılım yazıları: buradan değiştirin ---- */
const BASLIK = "Katılım Bilgisi";
const SORU = "Aramızda olacak mısınız?";
const DIZE =
  "Mutluluk paylaştıkça çoğalır; varlığınız soframıza bereket, gönlümüze neşe katar.";
const AD_ZORUNLU = "Ad soyad bilgisi zorunludur.";
const AD_GECERSIZ = "Lütfen geçerli bir ad soyad yazın.";
const ULASTI = "Cevabınız bize ulaştı.";
/* cevap gönderilince görünen mesajlar */
const GELIYOR = {
  baslik: "Çok mutlu olduk!",
  mesaj:
    "Geleceğinizi bilmek bize ayrı bir heyecan verdi. Soframızda yeriniz hazır, sizi ağırlamak için gün sayıyoruz.",
};
const GELMIYOR = {
  baslik: "Canınız sağ olsun",
  mesaj:
    "Keşke o gün aramızda olabilseydiniz. Gönlümüzdeki yeriniz hep ayrı. Planınız değişirse başımızın üstünde yeriniz var.",
};

/** Cevap kaydedilince yükleme ekranındaki kalp yeniden çizilir. */
function CizilenKalp() {
  const maskeId = useId();

  return (
    <svg viewBox="0 0 204 200" aria-hidden="true" className="katilim-kalp">
      <mask id={maskeId} maskUnits="userSpaceOnUse" x="0" y="0" width="204" height="200">
        <path
          d={KALEM_YOLU}
          pathLength={1}
          strokeDasharray="1 1"
          className="katilim-kalem"
        />
      </mask>
      <path d={MUREKKEP} mask={`url(#${maskeId})`} />
    </svg>
  );
}

/** 5. kısım: katılım formu; cevaplar sunucu üzerinden Google tablosuna gider */
export default function KatilimBilgisi({ durum, ref }: KisimProps) {
  const [ad, setAd] = useState("");
  const [katiliyor, setKatiliyor] = useState<boolean | null>(null);
  const [kisi, setKisi] = useState(1);
  const [tuzak, setTuzak] = useState("");
  const [asama, setAsama] = useState<"form" | "gonderiliyor" | "tamam">("form");
  const [hata, setHata] = useState("");
  const adRef = useRef<HTMLInputElement>(null);
  const sonucRef = useRef<HTMLHeadingElement>(null);
  const adId = useId();
  const hataId = useId();

  const gonderiliyor = asama === "gonderiliyor";
  const sonuc = katiliyor ? GELIYOR : GELMIYOR;
  const adHatali = hata === AD_ZORUNLU || hata === AD_GECERSIZ;

  const gonder = async (olay: FormEvent<HTMLFormElement>) => {
    olay.preventDefault();
    if (gonderiliyor) return;

    const temizAd = adDuzelt(ad);
    // boşsa ya da yalnızca ad yazılmışsa
    const adEksik = !temizAd.includes(" ");
    if (adEksik || !adGecerli(temizAd)) {
      setHata(adEksik ? AD_ZORUNLU : AD_GECERSIZ);
      adRef.current?.focus({ preventScroll: true });
      return;
    }
    if (katiliyor === null) {
      setHata("Lütfen katılım durumunuzu seçin.");
      return;
    }

    setHata("");
    setAsama("gonderiliyor");
    const katilim: Katilim = {
      ad: temizAd,
      katiliyor,
      kisi: katiliyor ? kisi : 0,
      kimlik: cihazKimligi(),
    };

    let kaydedildi = false;
    try {
      const cevap = await fetch("/api/katilim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...katilim, tuzak }),
      });
      kaydedildi = cevap.ok;
    } catch {
      // bağlantı hatası: aşağıdaki mesaj gösterilir
    }

    if (!kaydedildi) {
      setAsama("form");
      setHata("Kaydedilemedi, lütfen tekrar deneyin.");
      return;
    }
    setAsama("tamam");
    requestAnimationFrame(() =>
      sonucRef.current?.focus({ preventScroll: true }),
    );
  };

  const degistir = () => {
    setAsama("form");
    requestAnimationFrame(() => adRef.current?.focus({ preventScroll: true }));
  };

  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-label={BASLIK}
      data-durum={durum}
      className="davetiye davetiye-dolu katilim"
    >
      {asama === "tamam" ? (
        <Satir sira={0}>
          <div className="katilim-sonuc">
            <p className="davetiye-isim">
              <Isimler />
            </p>
            <CizilenKalp />
            <h2 ref={sonucRef} tabIndex={-1} className="katilim-tesekkur">
              {sonuc.baslik}
            </h2>
            <p className="davetiye-mesaj">{sonuc.mesaj}</p>
            <p className="katilim-ulasti">{ULASTI}</p>
            <button type="button" onClick={degistir} className="katilim-degistir">
              Cevabımı değiştir
            </button>
          </div>
        </Satir>
      ) : (
        <form onSubmit={gonder} noValidate className="katilim-form">
          <Satir sira={0} className="kisa-ekranda-gizli">
            <Fiyonk />
          </Satir>

          <Satir sira={1}>
            <h2 className="davetiye-ust">{BASLIK}</h2>
          </Satir>

          <Satir sira={2}>
            <p className="davetiye-mesaj">{SORU}</p>
          </Satir>

          <Satir sira={3} className="katilim-ad">
            <label htmlFor={adId}>Adınız Soyadınız</label>
            <input
              ref={adRef}
              id={adId}
              type="text"
              autoComplete="name"
              autoCapitalize="words"
              enterKeyHint="done"
              maxLength={60}
              value={ad}
              disabled={gonderiliyor}
              required
              aria-invalid={adHatali}
              aria-describedby={hataId}
              onChange={(olay) => {
                setAd(olay.target.value);
                setHata("");
              }}
            />
          </Satir>

          <Satir sira={4}>
            <fieldset disabled={gonderiliyor} className="katilim-secim">
              <legend className="sr-only">Katılım durumunuz</legend>
              {[true, false].map((secenek) => (
                <label key={String(secenek)}>
                  <input
                    type="radio"
                    name="katiliyor"
                    className="sr-only"
                    checked={katiliyor === secenek}
                    onChange={() => {
                      setKatiliyor(secenek);
                      setHata("");
                    }}
                  />
                  <span>{secenek ? "Katılıyorum" : "Katılamıyorum"}</span>
                </label>
              ))}
            </fieldset>
          </Satir>

          <Satir sira={5}>
            <div
              role="group"
              aria-label="Siz dahil kaç kişi geleceksiniz?"
              className="katilim-kisi"
              data-acik={katiliyor === true}
            >
              <span>Siz dahil kaç kişi?</span>
              <button
                type="button"
                aria-label="Kişi sayısını azalt"
                disabled={gonderiliyor || kisi <= 1}
                onClick={() => setKisi((k) => Math.max(1, k - 1))}
              >
                −
              </button>
              <output>{kisi}</output>
              <button
                type="button"
                aria-label="Kişi sayısını artır"
                disabled={gonderiliyor || kisi >= EN_FAZLA_KISI}
                onClick={() => setKisi((k) => Math.min(EN_FAZLA_KISI, k + 1))}
              >
                +
              </button>
            </div>
          </Satir>

          {/* botlar için tuzak: insanlar görmez, doldurmaz */}
          <div aria-hidden="true" className="katilim-tuzak">
            <input
              type="text"
              name="tuzak"
              tabIndex={-1}
              autoComplete="off"
              value={tuzak}
              onChange={(olay) => setTuzak(olay.target.value)}
            />
          </div>

          <Satir sira={6}>
            <p id={hataId} role="alert" className="katilim-hata">
              {hata}
            </p>
            <ParlakButon type="submit" disabled={gonderiliyor}>
              {gonderiliyor ? "Gönderiliyor…" : "Gönder"}
            </ParlakButon>
            <p className="katilim-dize">{DIZE}</p>
          </Satir>
        </form>
      )}
    </section>
  );
}
