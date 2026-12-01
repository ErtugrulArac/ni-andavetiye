import GirisKapi from "@/components/girişkapı";
import Karsilama from "@/components/karşılama";

export default function Home() {
  return (
    <main className="bg-[#f0ece4]">
      {/* Karsilama, kapı açılınca kapının içinde görünür */}
      <GirisKapi>
        <Karsilama />
      </GirisKapi>
    </main>
  );
}
