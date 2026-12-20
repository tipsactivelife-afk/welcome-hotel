"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

export type SiteSettings = { phone: string; phone_tel: string; whatsapp_number: string; whatsapp_message: string; hero_headline: string };
export const DEFAULT_SETTINGS: SiteSettings = {
  phone: "+91 99911 77672", phone_tel: "+919991177672", whatsapp_number: "919991177672",
  whatsapp_message: "Namaste! I would like to enquire about a stay at Welcomhotel by ITC Hotels, Prayagraj.",
  hero_headline: "Where Timeless Grandeur Meets the Soul of Prayagraj",
};
const KEY = "wh_settings";

export function useSettings() {
  const [s, setS] = useState<SiteSettings>(DEFAULT_SETTINGS);
  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL, anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (url && anon) {
      createClient(url, anon).from("site_settings").select("*").eq("id", 1).single()
        .then(({ data }) => data && setS({ ...DEFAULT_SETTINGS, ...data }));
    } else {
      try { const raw = localStorage.getItem(KEY); if (raw) setS({ ...DEFAULT_SETTINGS, ...JSON.parse(raw) }); } catch {}
    }
  }, []);
  return s;
}
export const waLink = (s: SiteSettings, extra = "") =>
  `https://wa.me/${s.whatsapp_number}?text=${encodeURIComponent(s.whatsapp_message + (extra ? ` ${extra}` : ""))}`;
