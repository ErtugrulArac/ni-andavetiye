import {
  Fiyonk,
  Isimler,
  Satir,
  type KisimProps,
} from "@/components/sahne";
import ParlakButon from "@/components/ui/parlak-buton";

/* ---- davetiye bilgileri: buradan değiştirin (isimler sahne.tsx'te) ---- */
const UST_YAZI = "Nişana Davet";
const MESAJ =
  "Birlikte attığımız bu ilk adımda, mutluluğumuzu sizlerle paylaşmak isteriz.";
const AILE_BASLIGI = "Ailelerimiz";
const AILELER = ["Araç Ailesi", "Özer Ailesi"];
const BUTON_YAZISI = "Tarihi Gör";

/** 2. kısım: davet yazısı ve aileler */
export default function Davetiye({
  durum,
  ref,
  onIleri,
}: KisimProps & { onIleri: () => void }) {
  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-label="Nişan davetiyesi"
      data-durum={durum}
      className="davetiye"
    >
      <Satir sira={0}>
        <Fiyonk />
      </Satir>

      <Satir sira={1} className="davetiye-ust">
        {UST_YAZI}
      </Satir>

      <Satir sira={2}>
        <h2 className="davetiye-isim isimler">
          <Isimler baglac="ve" />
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

      <Satir sira={5} className="davetiye-buton">
        <ParlakButon onClick={onIleri}>{BUTON_YAZISI}</ParlakButon>
      </Satir>
    </section>
  );
}
