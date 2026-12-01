import type { CSSProperties, ReactNode, Ref } from "react";

/* ---- davetiye bilgileri: yazıları buradan değiştirin ---- */
const ISIMLER = ["İrem", "Eren"];
const UST_YAZI = "Nişana Davet";
const MESAJ =
  "Birlikte attığımız bu ilk adımda, mutluluğumuzu sizlerle paylaşmak isteriz.";
const AILE_BASLIGI = "Ailelerimiz";
const AILELER = ["Araç Ailesi", "Özer Ailesi"];
/* boş bırakılan bilgi davetiyede görünmez */
const TARIH = "";
const SAAT = "";
const MEKAN = "";
const YEMEK = "Nişanımız yemeklidir";

/** Ellerdeki kurdelenin devamı olan küçük fiyonk */
const FIYONK =
  "M6 20.3L10 18.5L14 17L18.1 15.7L22.2 14.7L26.3 13.9L30.4 13.2L34.5 12.8L38.7 12.6L42.8 12.5L47 12.6L51.1 12.9L55.3 13.3L59.4 13.9L63.5 14.5L67.6 15.2L71.7 15.9L75.8 16.8L79.8 17.8L80.2 14.2L76.2 13.3L72.1 12.4L68.1 11.6L64 10.9L59.8 10.4L55.7 10.1L51.5 9.9L47.3 9.9L43.2 10L39 10.3L34.8 10.7L30.6 11.4L26.5 12.2L22.3 13.2L18.2 14.5L14.1 16L10.1 17.7L6 19.7ZM80.2 14.2L77.9 12.3L75.4 10.6L73 9L70.5 7.6L68.1 6.4L65.7 5.4L63.3 4.6L61 4.1L58.8 3.7L56.8 3.6L54.9 3.7L53.1 4L51.5 4.6L50.2 5.4L49 6.4L48.2 7.8L47.5 9.4L47.2 11.2L46.8 14.8L47.1 12.9L47.7 11.3L48.6 10L49.7 8.9L51.1 8.1L52.7 7.6L54.4 7.2L56.3 7.1L58.4 7.3L60.6 7.6L62.9 8.2L65.2 9L67.6 10L70.1 11.2L72.5 12.6L75 14.1L77.4 15.9L79.8 17.8ZM46.8 14.8L46.8 16.8L47.2 18.6L47.9 20.1L48.9 21.4L50.2 22.5L51.8 23.3L53.6 24L55.5 24.4L57.7 24.5L59.9 24.5L62.3 24.3L64.8 23.9L67.3 23.3L69.9 22.5L72.4 21.6L74.9 20.5L77.4 19.2L79.8 17.8L82.1 16L84.6 14.4L87 12.9L89.5 11.6L91.9 10.4L94.3 9.5L96.7 8.7L99 8.1L101.2 7.7L103.2 7.5L105.1 7.5L106.9 7.8L108.5 8.3L109.8 9.1L111 10.1L111.8 11.4L112.5 12.9L112.8 14.8L112.8 16.8L113.2 13.3L113.2 11.2L112.9 9.4L112.3 7.8L111.4 6.5L110.3 5.5L108.9 4.7L107.3 4.2L105.6 3.9L103.7 3.9L101.6 4.1L99.4 4.5L97.1 5.1L94.8 5.9L92.4 6.9L89.9 8L87.5 9.3L85 10.8L82.6 12.4L80.2 14.2L77.8 15.6L75.4 16.9L72.8 18L70.3 19L67.7 19.7L65.2 20.3L62.7 20.7L60.4 20.9L58.1 21L56 20.8L54 20.4L52.2 19.8L50.7 18.9L49.4 17.9L48.3 16.6L47.6 15L47.2 13.3L47.2 11.2ZM113.2 13.3L112.8 15L112.1 16.6L111.1 17.9L109.8 18.9L108.2 19.8L106.4 20.4L104.5 20.8L102.3 21L100.1 20.9L97.7 20.7L95.2 20.3L92.7 19.7L90.1 19L87.6 18L85.1 16.9L82.6 15.6L80.2 14.2L79.8 17.8L82.2 19.2L84.6 20.5L87.2 21.6L89.7 22.5L92.3 23.3L94.8 23.9L97.3 24.3L99.6 24.5L101.9 24.5L104 24.4L106 24L107.8 23.3L109.3 22.5L110.6 21.4L111.7 20.1L112.4 18.6L112.8 16.8ZM79.8 17.8L83.8 16.8L87.9 15.9L91.9 15.2L96 14.5L100.2 13.9L104.3 13.3L108.5 12.9L112.7 12.6L116.8 12.5L121 12.6L125.2 12.8L129.4 13.2L133.5 13.9L137.7 14.7L141.8 15.7L145.9 17L149.9 18.5L154 20.3L154 19.7L150 17.7L146 16L141.9 14.5L137.8 13.2L133.7 12.2L129.6 11.4L125.5 10.7L121.3 10.3L117.2 10L113 9.9L108.9 9.9L104.7 10.1L100.6 10.4L96.5 10.9L92.4 11.6L88.3 12.4L84.2 13.3L80.2 14.2ZM79.7 16.1L79.1 18L78.3 19.9L77.3 21.6L76.3 23.3L75.3 24.9L74.2 26.4L73.1 27.9L72 29.4L70.9 30.8L70.1 32.2L69.3 33.6L68.6 35L68.1 36.5L67.7 38.1L67.4 39.7L67.3 41.4L67.4 43.2L67.7 45.1L68.3 44.9L68.2 43L68.3 41.1L68.6 39.4L69.1 37.7L69.7 36.1L70.5 34.6L71.4 33.1L72.3 31.6L73.4 30.2L74.2 28.8L75.1 27.4L76 26L76.9 24.5L77.7 22.9L78.5 21.3L79.2 19.6L79.8 17.8L80.3 15.9ZM79.7 16.1L80.4 18L81.1 19.9L81.9 21.6L82.8 23.3L83.7 24.9L84.6 26.5L85.6 28L86.5 29.5L87.4 30.9L88.4 32.4L89.4 33.8L90.2 35.3L90.9 36.9L91.5 38.5L91.8 40.2L92 42.1L92 44L91.7 46.1L92.3 45.9L92.7 43.8L93 41.8L93 39.9L92.9 38.2L92.5 36.5L92 34.9L91.4 33.3L90.7 31.8L89.9 30.3L88.8 28.9L87.6 27.4L86.5 26L85.3 24.5L84.2 22.9L83.1 21.3L82 19.6L81.1 17.8L80.3 15.9Z";

/** Alttan sırayla gelen satır; sira büyüdükçe daha geç gelir. */
function Satir({
  sira,
  className = "",
  children,
}: {
  sira: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`davetiye-satir ${className}`}
      style={{ "--sira": sira } as CSSProperties}
    >
      {children}
    </div>
  );
}

export default function Davetiye({
  id,
  ref,
  onGeri,
}: {
  id: string;
  ref: Ref<HTMLElement>;
  onGeri: () => void;
}) {
  const zaman = [TARIH, SAAT].filter(Boolean).join(" · ");

  return (
    <section
      id={id}
      ref={ref}
      tabIndex={-1}
      aria-label="Nişan davetiyesi"
      data-kisa={!zaman && !MEKAN}
      className="davetiye"
    >
      <Satir sira={0}>
        <svg viewBox="0 0 160 48" aria-hidden="true" className="davetiye-fiyonk">
          <path d={FIYONK} />
        </svg>
      </Satir>

      <Satir sira={1} className="davetiye-ust">
        {UST_YAZI}
      </Satir>

      <Satir sira={2}>
        <h2 className="davetiye-isim">
          {ISIMLER[0]} <span>ve</span> {ISIMLER[1]}
        </h2>
      </Satir>

      <Satir sira={3}>
        <p className="davetiye-mesaj">{MESAJ}</p>
      </Satir>

      <Satir sira={4} className="davetiye-aile">
        <h3>{AILE_BASLIGI}</h3>
        <ul>
          {AILELER.map((aile) => (
            <li key={aile}>{aile}</li>
          ))}
        </ul>
      </Satir>

      {(zaman || MEKAN) && (
        <Satir sira={5} className="davetiye-bilgi">
          {zaman && <p>{zaman}</p>}
          {MEKAN && <p>{MEKAN}</p>}
        </Satir>
      )}

      <Satir sira={6} className="davetiye-yemek">
        <svg viewBox="0 0 44 28" aria-hidden="true">
          <path d="M22.2 4.6C28 4.4 31.6 8.5 31.4 14 31.2 19.6 27.4 23.5 21.8 23.4 16.2 23.2 12.6 19.3 12.7 13.8 12.8 8.4 16.6 4.8 22.2 4.6ZM22.1 8.9C25.2 8.8 27.2 11.1 27.1 14.1 27 17.1 25 19.2 21.9 19.1 18.9 19 17 16.9 17.1 13.9 17.1 11 19.1 9 22.1 8.9ZM3 4.2C2.8 6.6 2.9 8.4 3.3 10 3.8 12 7.6 12 8.1 9.9 8.4 8.3 8.4 6.5 8.2 4.1M5.6 4C5.7 10 5.5 17 5.7 24.2M37.6 24.1C37.8 17.5 37.5 10.6 37.7 3.9 40.9 5.8 41.6 11.2 40.5 14.9L37.7 15.2" />
        </svg>
        <p>{YEMEK}</p>
      </Satir>

      <Satir sira={7}>
        <button type="button" onClick={onGeri} className="davetiye-geri">
          Geri dön
        </button>
      </Satir>
    </section>
  );
}
