"use client";
import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { useSettings, waLink } from "@/lib/settings";

export default function ConciergeDock({ context = "" }: { context?: string }) {
  const s = useSettings();
  const ease = [0.22, 1, 0.36, 1] as const;
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 1 }}
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a href={`tel:${s.phone_tel}`} aria-label={`Call concierge ${s.phone}`}
        className="btn-gold flex h-14 items-center gap-2 rounded-full px-5 shadow-[0_8px_30px_rgba(201,166,107,.35)] transition hover:scale-105">
        <Phone size={20} /><span className="hidden text-sm md:inline">{s.phone}</span>
      </a>
      <a href={waLink(s, context)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp concierge"
        className="relative flex h-14 items-center gap-2 rounded-full border border-gold/60 bg-emerald px-5 text-ivory transition hover:scale-105">
        <span className="absolute inset-0 animate-ping rounded-full bg-emerald/40" aria-hidden />
        <MessageCircle size={20} className="relative" /><span className="relative hidden text-sm md:inline">WhatsApp Concierge</span>
      </a>
    </motion.div>
  );
}
