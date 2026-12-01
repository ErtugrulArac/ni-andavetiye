import GirisKapi from "@/components/girişkapı";

export default function Home() {
  return (
    <main className="bg-[#d6b19a]">
      {/* buradaki yazılar kapı açılınca kapının içinde görünür */}
      <GirisKapi>
        <p className="text-[0.7rem] tracking-[0.35em] text-[#5c4330]/80 uppercase">
          Nişan Davetiyesi
        </p>
        <h1 className="text-4xl leading-tight font-light tracking-tight text-[#5c4330] sm:text-5xl">
          Hoş geldiniz
        </h1>
        <p className="text-base leading-7 text-[#5c4330]/85">
          Davetiye içeriği buraya gelecek.
        </p>
      </GirisKapi>
    </main>
  );
}
