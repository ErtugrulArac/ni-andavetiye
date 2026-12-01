import { useId } from "react";
import { Fiyonk, Satir, type KisimProps } from "@/components/sahne";
import ParlakButon from "@/components/ui/parlak-buton";

/* ---- konum bilgileri (Google Haritalar işletme kaydından) ---- */
const BASLIK = "Nişan Yerimiz";
const MEKAN = "Hacı Baba Cağ Kebap";
const KAT = "Üst Kat";
const ADRES = ["Erzurum Yolu Üzeri 2. km", "Oltu / Erzurum"];
const TELEFON = "+905313310755";
const KOORDINAT = "40.5360963,41.9601517";
const BUTON_YAZISI = "Katılımı Bildir";
const PLACE_ID = "ChIJK8lBI7chaUARktjHJ69psKs";

const YOL_TARIFI = `https://www.google.com/maps/dir/?${new URLSearchParams({
  api: "1",
  destination: KOORDINAT,
  destination_place_id: PLACE_ID,
})}`;
const HARITA = `https://www.google.com/maps/search/?${new URLSearchParams({
  api: "1",
  query: `${MEKAN} Oltu`,
  query_place_id: PLACE_ID,
})}`;

/**
 * Mekânın önünden geçen Ardahan - Erzurum Yolu'nun (D062) gerçek hattı.
 * Kuzey yukarıda, 1 birim = 1,8 metre. Veri: OpenStreetMap.
 */
const YOL =
  "M56.5 199.5C59 196.6 66.7 188.2 71.4 182.1C76.1 175.9 80.3 169 84.6 162.6C88.9 156.1 92.6 149.4 97.1 143.4C101.7 137.4 106.8 132.1 112 126.5C117.1 120.9 122.6 115.3 127.9 109.6C133.2 104 138.5 98.3 143.8 92.8C149.2 87.3 154.5 81.9 160 76.5C165.4 71.2 171.1 65.9 176.7 60.8C182.2 55.7 187.9 50.7 193.5 45.8C199.1 40.8 204.2 35.8 210.1 31.2C216.1 26.5 222.7 22.2 229 17.8C235.3 13.3 241.5 8.7 247.8 4.4C254.2 0.2 260.4 -3.9 266.9 -7.8C273.4 -11.7 280.1 -15.5 286.9 -19.2C293.7 -22.9 300.7 -26.5 307.8 -29.8C314.8 -33.1 322 -36.1 329.3 -39.1C336.5 -42.1 347.7 -46.4 351.4 -47.9";

/** Elle çizilmiş gibi duran sade harita; yol çizilir, kalpli pin yerine iner. */
function CizimHarita() {
  const yolId = useId();

  return (
    <svg
      viewBox="0 0 320 136"
      role="img"
      aria-label={`${MEKAN}, Erzurum Yolu üzerinde, Shell istasyonunun yanında`}
      className="konum-harita"
    >
      {/* süs: yapraklı dallar */}
      <g className="konum-dal">
        <path d="M40 46C43 38 42 30 47 21M42.500 37C37 36 34 33 33 28 38 29 42 32 42.500 37ZM44 30C49 30 53 27 54 22 49 22 45 25 44 30Z" />
        <path d="M262 118C265 110 264 102 269 93M264.500 109C259 108 256 105 255 100 260 101 264 104 264.500 109ZM266 102C271 102 275 99 276 94 271 94 267 97 266 102Z" />
        <path d="M226 122C228 116 228 111 231 105M228 115C224 114 222 112 221 108 225 109 228 111 228 115Z" />
      </g>

      <path id={yolId} d={YOL} pathLength={1} className="konum-yol konum-yol-kenar" />
      <path d={YOL} pathLength={1} className="konum-yol konum-yol-zemin" />
      <path d={YOL} className="konum-serit" />

      <g className="konum-yazi">
        <text dy="25">
          <textPath href={`#${yolId}`} startOffset="0.37">
            Erzurum Yolu
          </textPath>
        </text>
        <circle cx="112" cy="78" r="3" />
        <text x="104" y="84" textAnchor="end">
          Shell
        </text>
      </g>

      <g transform="translate(136 62)">
        <ellipse rx="7" ry="2.200" className="konum-golge" />
        <g className="konum-pin">
          <g transform="scale(1.1)">
            <path d="M0 0C-3-9-15-17-15-30A15 15 0 0 1 15-30C15-17 3-9 0 0Z" />
            <path
              className="konum-pin-kalp"
              d="M0.300-22.500C-4-25.500-8.300-28.500-8.200-33-8-37.500-2-38.500-0.200-34 1.800-39 8-38 8.200-33.200 8.300-28.800 4-25.500 0.300-22.500Z"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}

/** 4. kısım: mekân, çizim harita, yol tarifi ve telefon */
export default function Konum({
  durum,
  ref,
  onIleri,
}: KisimProps & { onIleri: () => void }) {
  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-label="Nişan yeri"
      data-durum={durum}
      className="davetiye davetiye-dolu konum"
    >
      <Satir sira={0} className="kisa-ekranda-gizli">
        <Fiyonk />
      </Satir>

      <Satir sira={1} className="davetiye-ust">
        {BASLIK}
      </Satir>

      <Satir sira={2}>
        <h2 className="konum-ad">{MEKAN}</h2>
        <p className="konum-kat">{KAT}</p>
      </Satir>

      <Satir sira={3}>
        <address className="konum-adres">
          {ADRES.map((satir) => (
            <span key={satir}>{satir}</span>
          ))}
        </address>
      </Satir>

      <Satir sira={4}>
        <CizimHarita />
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          className="konum-kaynak"
        >
          Yol verisi © OpenStreetMap
        </a>
      </Satir>

      <Satir sira={5} className="konum-linkler">
        <a href={YOL_TARIFI} target="_blank" rel="noopener noreferrer">
          Yol Tarifi
        </a>
        <a href={HARITA} target="_blank" rel="noopener noreferrer">
          Harita
        </a>
        <a href={`tel:${TELEFON}`}>Mekânı Ara</a>
      </Satir>

      <Satir sira={6} className="konum-ileri">
        <ParlakButon onClick={onIleri}>{BUTON_YAZISI}</ParlakButon>
      </Satir>
    </section>
  );
}
