/**
 * CAPA DE PRESENTACIÓN (UI Layer) — components/dungeon/CombatLog.tsx
 *
 * Por qué esta separación es vital:
 * Muestra el historial de combate de forma animada. Completamente agnóstico
 * de la lógica del juego; solo recibe un array y lo renderiza.
 * Principio: Componente sin lógica de negocio (Pure View Component).
 */

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ScrollText } from "lucide-react";
import type { CombatLog as CombatLogEntry } from "@/hooks/useDungeonEngine";

interface CombatLogProps {
  entries: CombatLogEntry[];
}

const typeStyles: Record<CombatLogEntry["type"], string> = {
  damage_player: "text-orange-300",
  damage_enemy: "text-emerald-300",
  info: "text-dungeon-muted",
  reward: "text-dungeon-gold",
};

export function CombatLog({ entries }: CombatLogProps) {
  return (
    <div className="glass-panel rounded-2xl p-5 flex flex-col gap-3 max-h-48 overflow-y-auto shadow-2xl relative group">
      {/* Decorative pulse when new entries arrive */}
      <div className="flex items-center gap-2 text-dungeon-muted text-[10px] font-black uppercase tracking-[0.2em] mb-1">
        <ScrollText size={14} className="text-dungeon-gold animate-pulse" />
        <span className="opacity-70">Crónica de Batalla</span>
      </div>

      <div className="flex flex-col-reverse gap-2">
        <AnimatePresence initial={false}>
          {entries.slice().reverse().map((entry) => (
            <motion.p
              key={entry.id}
              className={`text-[11px] leading-snug font-medium tracking-tight ${typeStyles[entry.type]} border-l-2 border-current pl-3 py-0.5`}
              initial={{ opacity: 0, x: -20, filter: 'blur(5px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <span className="opacity-40 mr-2">»</span>
              {entry.message}
            </motion.p>
          ))}
        </AnimatePresence>
      </div>

      {entries.length === 0 && (
        <p className="text-xs text-dungeon-muted/50 italic py-4 text-center">El dungeon aguarda vuestras hazañas...</p>
      )}

      {/* Internal vignette for log depth */}
      <div className="absolute inset-0 pointer-events-none rounded-2xl shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]" />
    </div>
  );
}
