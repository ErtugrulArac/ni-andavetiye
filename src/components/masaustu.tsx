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
