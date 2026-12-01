import GirisKapi from "@/components/girişkapı";
import Karsilama from "@/components/karşılama";

export default function Home() {
  return (
    <main className="bg-[#d6b19a]">
      {/* Karsilama, kapı açılınca kapının içinde görünür */}
      <GirisKapi>
        <Karsilama />
      </GirisKapi>
    </main>
  );
}
