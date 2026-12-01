"use client";

import { useEffect } from "react";
import { cihazKimligi } from "@/lib/kimlik";

const OTURUM_ANAHTARI = "ziyaret-kaydedildi";
let gonderildi = false;

/** Ziyareti sekme başına bir kez kaydeder; hata olursa davetiyeyi etkilemez. */
export default function Ziyaret() {
  useEffect(() => {
    if (gonderildi) return;
    gonderildi = true;
    try {
      if (sessionStorage.getItem(OTURUM_ANAHTARI)) return;
    } catch {}

    fetch("/api/ziyaret", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kimlik: cihazKimligi("ziyaret-kimlik") }),
      keepalive: true,
    })
      .then((cevap) => {
        if (cevap.ok) sessionStorage.setItem(OTURUM_ANAHTARI, "1");
      })
      .catch(() => {});
  }, []);

  return null;
}
