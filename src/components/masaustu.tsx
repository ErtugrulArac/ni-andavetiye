import { elYazisi, isimYazisi } from "@/lib/yazi";
import "./masaustu.css";

const SITE = "iremeren.vercel.app";

/**
 * Masaüstünde davetiyenin yerine görünür (bkz. masaustu.css).
 * Telefon ve tablette hiç görünmez.
 */
export default function MasaustuUyari() {
  return (
    <section
      aria-label="Mobil cihaz uyarısı"
      className={`masaustu-uyari ${elYazisi.className} ${isimYazisi.variable}`}
    >
      <div className="masaustu-kart">
        <div className="masaustu-icerik">
        <p className="masaustu-ust">NİŞANA DAVET</p>
        <h1 className="masaustu-isim">
          İrem Esra <span>&amp;</span> Sefa Eren
        </h1>
        {/* tarih ve mekân; değişirse tarih.tsx ve konum.tsx ile birlikte güncelleyin */}
        <dl className="masaustu-bilgi">
          <dt>Tarih</dt>
          <dd>
            <strong>12 Aralık 2026</strong> · Cumartesi · 16.00
          </dd>
          <dt>Mekân</dt>
          <dd>Hacı Baba Cağ Kebap, Üst Kat · Oltu</dd>
        </dl>
        <span className="masaustu-cizgi" aria-hidden="true" />
        <p className="masaustu-mesaj">
          Dijital davetiyemize yalnızca
          <br />
          <strong>mobil telefon veya tablet</strong> üzerinden erişilebilir.
        </p>
        <p className="masaustu-adres">
          Lütfen bu bağlantıyı telefonunuzdan açın:
          <span>{SITE}</span>
        </p>
        </div>
      </div>
    </section>
  );
}
