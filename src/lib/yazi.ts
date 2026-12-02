import { Patrick_Hand } from "next/font/google";
import localFont from "next/font/local";

/** Sitenin el yazısı fontu */
export const elYazisi = Patrick_Hand({
  weight: "400",
  subsets: ["latin", "latin-ext"],
});

/**
 * İsimlerin fontu (Gilda Display, SIL Open Font License,
 * bkz. src/fonts/GildaDisplay-OFL.txt). Projede durduğu için Google'a bağlı değil.
 */
export const isimYazisi = localFont({
  src: "../fonts/GildaDisplay-Regular.ttf",
  weight: "400",
  display: "swap",
  variable: "--font-isim",
});
