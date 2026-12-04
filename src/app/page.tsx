import GirisKapi from "@/components/girişkapı";
import Karsilama from "@/components/karşılama";
import MasaustuUyari from "@/components/masaustu";

export default function Home() {
  return (
    <>
      {/* masaüstünde davetiye yerine bu uyarı görünür */}
      <MasaustuUyari />
      <main className="davetiye-ana bg-[#f0ece4]">
        {/* Karsilama, kapı açılınca kapının içinde görünür */}
        <GirisKapi>
          <Karsilama />
        </GirisKapi>
      </main>
    </>
  );
}
