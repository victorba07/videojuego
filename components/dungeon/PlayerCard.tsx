/**
 * CAPA DE PRESENTACIÓN (UI Layer) — components/dungeon/PlayerCard.tsx
 *
 * Por qué esta separación es vital:
 * Muestra el estado del héroe. Separa la representación del jugador
 * de la lógica de combate, permitiendo rediseños sin riesgo de romper
 * las mecánicas del juego.
 * Principio: Componente Presentacional (Dumb Component).
 */

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Shield, Coins, Star } from "lucide-react";
import { HealthBar } from "./HealthBar";
import type { PlayerState } from "@/hooks/useDungeonEngine";

interface PlayerCardProps {
  player: PlayerState;
  shake: boolean;
  damageNumber: number | null;
}

export function PlayerCard({ player, shake, damageNumber }: PlayerCardProps) {
  return (
    <motion.div
      className="relative rounded-[2rem] border border-white/5 glass-panel p-8 flex flex-col items-center gap-6 overflow-hidden shadow-2xl group/card"
      animate={shake ? {
        x: [-15, 15, -12, 12, -8, 8, -4, 4, 0],
        rotate: [2, -2, 1, -1, 0],
        filter: ["brightness(1) contrast(1)", "brightness(2) contrast(1.5)", "brightness(1) contrast(1)"]
      } : { x: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Player Aura Glow */}
      <div className="absolute inset-0 opacity-10 blur-[80px] pointer-events-none bg-blue-500 group-hover/card:opacity-20 transition-opacity duration-1000" />

      {/* Internal Rim Light */}
      <div className="absolute inset-0 rounded-[2rem] pointer-events-none border border-white/10" />

      {/* Header Info */}
      <div className="relative z-10 text-center w-full">
        <motion.div
          className="flex items-center justify-center gap-2 text-[10px] text-dungeon-muted uppercase tracking-[0.3em] mb-2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Star size={10} className="text-dungeon-gold" />
          <span className="font-bold">Héroe de Nivel {player.level}</span>
          <Star size={10} className="text-dungeon-gold" />
        </motion.div>

        <h2 className="text-3xl font-black tracking-tight text-dungeon-text drop-shadow-[0_0_20px_rgba(59,130,246,0.3)]">
          {player.name}
        </h2>
      </div>

      {/* Sprite Container */}
      <div className="relative z-10 w-48 h-48 flex items-center justify-center group/sprite">
        {/* Aura Glow */}
        <motion.div
          className="absolute inset-0 rounded-full blur-3xl bg-blue-600/20 opacity-30"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        <motion.div
          className="text-9xl select-none filter drop-shadow-2xl relative z-10"
          animate={{
            y: [0, -10, 0],
            rotate: [0, -2, 2, 0]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          ⚔️
        </motion.div>

        {/* Damage Numbers (Red for player) */}
        <AnimatePresence>
          {damageNumber !== null && (
            <motion.div
              key={`dmg-player-${Date.now()}`}
              className="absolute inset-0 flex items-center justify-center z-50"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [1, 1.5, 2], opacity: [1, 1, 0], y: -80 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <span className="text-5xl font-black text-orange-500 drop-shadow-[0_0_20px_#f97316] italic">
                -{damageNumber}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* HP Bar and Stats */}
      <div className="relative z-10 w-full space-y-4">
        <HealthBar
          hp={player.hp}
          maxHp={player.maxHp}
          label="Vitalidad"
          color="#3b82f6"
        />

        <div className="flex items-center justify-between text-[9px] text-dungeon-muted uppercase tracking-[0.2em] px-1 font-bold">
          <div className="flex items-center gap-2">
            <Shield size={12} className="text-blue-400" />
            <span>Defensa: Activa</span>
          </div>
          <div className="flex items-center gap-2">
            <Coins size={12} className="text-dungeon-gold" />
            <span className="text-dungeon-gold shadow-gold">{player.gold} Oro</span>
          </div>
        </div>
      </div>

      {/* Decorative Corner accents */}
      <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-white/5 rounded-tl-lg" />
      <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-white/5 rounded-tr-lg" />
      <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-white/5 rounded-bl-lg" />
      <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-white/5 rounded-br-lg" />
    </motion.div>
  );
}
