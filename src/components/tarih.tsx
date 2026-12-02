import { useId } from "react";
import { KALEM_YOLU, MUREKKEP } from "@/components/kalp";
import { Fiyonk, Satir, type KisimProps } from "@/components/sahne";
import ParlakButon from "@/components/ui/parlak-buton";

/* ---- tarih bilgileri: yazıları buradan değiştirin ---- */
const BASLIK = "Nişan Tarihimiz";
const AY = "Aralık";
const GUN = "12";
const YIL = "2026";
const SAAT = "16.00";
const MESAJ = "Bu özel günümüzde sizleri de aramızda görmekten mutluluk duyarız.";
const YEMEK = "Nişanımız yemeklidir";
const BUTON_YAZISI = "Konumu Gör";

/** 3. kısım: takvimde işaretlenmiş gibi, günün çevresine kalp çizilir */
export default function Tarih({
  durum,
  ref,
  onIleri,
}: KisimProps & { onIleri: () => void }) {
  const maskeId = useId();

  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-label="Nişan tarihi"
      data-durum={durum}
      className="davetiye davetiye-dolu"
    >
      <Satir sira={0}>
        <Fiyonk />
      </Satir>

      <Satir sira={1}>
        <h2 className="davetiye-ust">{BASLIK}</h2>
      </Satir>

      <Satir sira={2}>
        <p className="sr-only">
          {GUN} {AY} {YIL}, saat {SAAT}
        </p>
        <div aria-hidden="true" className="tarih">
          <span className="tarih-yan">
            {AY}
            <small>{YIL}</small>
          </span>

          <div className="tarih-gun">
            <svg viewBox="0 0 204 200" className="tarih-kalp">
              <mask
                id={maskeId}
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="204"
                height="200"
              >
                <path
                  d={KALEM_YOLU}
                  pathLength={1}
                  strokeDasharray="1 1"
                  className="tarih-kalem"
                />
              </mask>
              <path d={MUREKKEP} mask={`url(#${maskeId})`} />
            </svg>
            <span className="tarih-sayi">
              <span>{GUN}</span>
            </span>
          </div>

          <span className="tarih-yan">
            {SAAT}
            <small>saat</small>
          </span>
        </div>
      </Satir>

      <Satir sira={3}>
        <p className="davetiye-mesaj">{MESAJ}</p>
      </Satir>

      <Satir sira={4} className="davetiye-yemek">
        <svg viewBox="0 0 44 28" aria-hidden="true">
          <path d="M22.2 4.6C28 4.4 31.6 8.5 31.4 14 31.2 19.6 27.4 23.5 21.8 23.4 16.2 23.2 12.6 19.3 12.7 13.8 12.8 8.4 16.6 4.8 22.2 4.6ZM22.1 8.9C25.2 8.8 27.2 11.1 27.1 14.1 27 17.1 25 19.2 21.9 19.1 18.9 19 17 16.9 17.1 13.9 17.1 11 19.1 9 22.1 8.9ZM3 4.2C2.8 6.6 2.9 8.4 3.3 10 3.8 12 7.6 12 8.1 9.9 8.4 8.3 8.4 6.5 8.2 4.1M5.6 4C5.7 10 5.5 17 5.7 24.2M37.6 24.1C37.8 17.5 37.5 10.6 37.7 3.9 40.9 5.8 41.6 11.2 40.5 14.9L37.7 15.2" />
        </svg>
        <p>{YEMEK}</p>
      </Satir>

      <Satir sira={5} className="davetiye-buton">
        <ParlakButon onClick={onIleri}>{BUTON_YAZISI}</ParlakButon>
      </Satir>
    </section>
  );
}
