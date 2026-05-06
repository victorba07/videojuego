/**
 * CAPA DE PRESENTACIÓN (UI Layer) — components/dungeon/HealthBar.tsx
 *
 * Por qué esta separación es vital:
 * Este componente es puramente visual: recibe datos y renderiza. No conoce
 * las reglas del juego. Si mañana queremos una barra circular o un diseño
 * diferente, solo cambiamos este archivo sin afectar la lógica o los datos.
 * Principio: Componente sin estado de negocio (Presentational Component Pattern).
 */

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

interface HealthBarProps {
  hp: number;
  maxHp: number;
  label: string;
  color?: string;
}

export function HealthBar({ hp, maxHp, label, color = "#ff4d4d" }: HealthBarProps) {
  const pct = Math.max(0, Math.min(100, (hp / maxHp) * 100));
  const isLow = pct <= 30;

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between text-[10px] font-black tracking-[0.2em] uppercase">
        <motion.span
          className="flex items-center gap-2 text-dungeon-muted group"
          animate={isLow ? { x: [0, -2, 2, 0] } : {}}
          transition={{ repeat: Infinity, duration: 0.5 }}
        >
          <Heart
            size={14}
            className={isLow ? "text-dungeon-danger animate-pulse fill-dungeon-danger" : "text-dungeon-gold"}
          />
          <span className="group-hover:text-dungeon-text transition-colors">{label}</span>
        </motion.span>
        <span
          className={`tabular-nums font-mono ${isLow ? "text-dungeon-danger animate-pulse" : "text-dungeon-gold"}`}
        >
          {hp}<span className="text-[8px] opacity-40 mx-0.5">/</span>{maxHp}
        </span>
      </div>

      {/* Track Container */}
      <div className="relative h-4 w-full rounded-md bg-[#05040a]/80 border border-white/5 overflow-hidden shadow-inner p-[1px]">

        {/* Fill Background (Static dark red) */}
        <div className="absolute inset-x-[1px] inset-y-[1px] rounded-[3px] bg-red-950/30" />

        {/* Ghost Health (The bar that lags) */}
        <motion.div
          className="absolute inset-y-[1px] left-[1px] rounded-[3px] bg-dungeon-gold/30 blur-[2px]"
          initial={{ width: "100%" }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.2, ease: "circOut" }}
        />

        {/* Main Health Fill */}
        <motion.div
          className="relative h-full rounded-[3px] shadow-[0_0_15px_rgba(255,77,77,0.3)]"
          style={{ backgroundColor: isLow ? 'var(--dungeon-danger)' : color }}
          initial={{ width: "100%" }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {/* Inner Gloss */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/20" />

          {/* Pulsing light */}
          <motion.div
            className="absolute inset-0 bg-white/20"
            animate={{ opacity: [0, 0.4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Shine Overlay */}
        <div className="absolute inset-x-0 top-0 h-[40%] bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
      </div>

      {/* Warning text for low hp */}
      <AnimatePresence>
        {isLow && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="text-[8px] text-dungeon-danger font-black uppercase text-right tracking-widest italic"
          >
            ! Peligro Inminente !
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
