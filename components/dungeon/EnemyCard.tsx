/**
 * CAPA DE PRESENTACIÓN (UI Layer) — components/dungeon/EnemyCard.tsx
 *
 * Por qué esta separación es vital:
 * Encapsula la representación visual del enemigo. El Glassmorphism,
 * los efectos de aura y las animaciones de shake son responsabilidad
 * exclusiva de este componente, dejando el hook limpio de CSS.
 * Principio: Encapsulación visual (Visual Encapsulation).
 */

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Skull, Swords, Flame } from "lucide-react";
import { HealthBar } from "./HealthBar";
import type { Enemy } from "@/lib/mockData";

interface EnemyCardProps {
  enemy: Enemy;
  shake: boolean;
  damageNumber: number | null;
}

export function EnemyCard({ enemy, shake, damageNumber }: EnemyCardProps) {
  const isBoss = enemy.isBoss;

  return (
    <motion.div
      className={`relative rounded-[2rem] border transition-colors duration-500 ${isBoss
        ? "border-red-500/40 shadow-[0_0_50px_rgba(220,38,38,0.4)]"
        : "border-white/5 shadow-2xl"
        } glass-panel p-8 flex flex-col items-center gap-6 overflow-hidden group/card`}
      animate={shake ? {
        x: [-15, 15, -12, 12, -8, 8, -4, 4, 0],
        rotate: [-2, 2, -1, 1, 0],
        filter: ["brightness(1) contrast(1)", "brightness(2) contrast(1.5)", "brightness(1) contrast(1)"]
      } : { x: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Dynamic Aura Gradient */}
      <div
        className={`absolute inset-0 opacity-10 blur-[80px] pointer-events-none group-hover/card:opacity-20 transition-opacity duration-1000`}
        style={{
          background: `radial-gradient(circle at center, ${enemy.aura}, transparent 70%)`
        }}
      />

      {/* Internal Rim Light */}
      <div className="absolute inset-0 rounded-[2rem] pointer-events-none border border-white/10" />

      {/* Header Info */}
      <div className="relative z-10 text-center w-full">
        <motion.div
          className="flex items-center justify-center gap-2 text-[10px] text-dungeon-muted uppercase tracking-[0.3em] mb-2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Skull size={10} className={isBoss ? "text-red-500" : ""} />
          <span className="font-bold">{isBoss ? "Jefe de Mazmorra" : enemy.title}</span>
          <Skull size={10} className={isBoss ? "text-red-500" : ""} />
        </motion.div>

        <h2
          className={`text-3xl font-black tracking-tight drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] ${isBoss ? "text-red-400" : "text-dungeon-text"
            }`}
        >
          {enemy.name}
        </h2>
      </div>

      {/* Sprite Container */}
      <div className="relative z-10 w-48 h-48 flex items-center justify-center group/sprite">
        {/* Sprite Glow base */}
        <motion.div
          className="absolute inset-0 rounded-full blur-3xl opacity-30"
          style={{ backgroundColor: enemy.aura }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        <motion.div
          className="text-9xl select-none filter drop-shadow-2xl relative z-10"
          animate={{
            y: [0, -12, 0],
            scale: isBoss ? [1, 1.08, 1] : [1, 1.04, 1],
            rotate: [0, 2, -2, 0]
          }}
          transition={{
            duration: isBoss ? 3 : 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {enemy.sprite}
        </motion.div>

        {/* Damage Particle Effects (Simplified with DamageNumber) */}
        <AnimatePresence>
          {damageNumber !== null && (
            <motion.div
              key={`dmg-${damageNumber}-${Date.now()}`}
              className="absolute inset-0 flex items-center justify-center z-50"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [1, 1.5, 2], opacity: [1, 1, 0], y: -80 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <span className="text-5xl font-black text-red-500 drop-shadow-[0_0_20px_#ff0000] italic">
                -{damageNumber}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* HP Bar and Stats */}
      <div className="relative z-10 w-full space-y-4">
        <HealthBar
          hp={enemy.hp}
          maxHp={enemy.maxHp}
          label="Vitalidad"
          color={isBoss ? "var(--dungeon-danger)" : enemy.aura}
        />

        <div className="flex items-center justify-between text-[9px] text-dungeon-muted uppercase tracking-[0.2em] px-1 font-bold">
          <div className="flex items-center gap-2">
            <Swords size={12} className={isBoss ? "text-red-500" : "text-dungeon-gold"} />
            <span>Poder: {enemy.attackMin}–{enemy.attackMax}</span>
          </div>
          <div className="flex items-center gap-2">
            <Flame size={12} className={isBoss ? "text-red-500" : "text-orange-400"} />
            <span>Nivel ??</span>
          </div>
        </div>
      </div>

      {/* Decorative Corner accents */}
      <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-white/5 rounded-tl-lg" />
      <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-white/5 rounded-tr-lg" />
      <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-white/5 rounded-bl-lg" />
    </motion.div>
  );
}
