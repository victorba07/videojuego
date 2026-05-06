/**
 * CAPA DE PRESENTACIÓN (UI Layer) — components/dungeon/EndScreen.tsx
 *
 * Por qué esta separación es vital:
 * Pantalla de fin de juego completamente aislada. Recibe el resultado
 * y el oro acumulado, y emite el evento de reinicio. No accede al
 * estado global ni al motor del juego directamente.
 * Principio: Prop Drilling controlado + Componente Presentacional.
 */

"use client";

import { motion } from "framer-motion";
import { Trophy, Skull, RotateCcw, Coins, Flame } from "lucide-react";
import type { GameMode } from "@/lib/mockData";

interface EndScreenProps {
  type: "victory" | "defeat" | "dungeon_clear";
  gold: number;
  onRestart: () => void;
  enemiesDefeated?: number;
  gameMode?: GameMode | null;
}

const config = {
  victory: {
    icon: "🏆",
    title: "¡Victoria!",
    subtitle: "El enemigo ha sido derrotado",
    color: "#fbbf24",
    glow: "rgba(251,191,36,0.4)",
    border: "border-dungeon-gold/60",
    bg: "bg-dungeon-gold/10",
  },
  dungeon_clear: {
    icon: "👑",
    title: "¡Misión Completada!",
    subtitle: "Eres el maestro del conocimiento",
    color: "#fbbf24",
    glow: "rgba(251,191,36,0.5)",
    border: "border-dungeon-gold/60",
    bg: "bg-dungeon-gold/10",
  },
  defeat: {
    icon: "💀",
    title: "Has Caído",
    subtitle: "La oscuridad te ha consumido",
    color: "#ef4444",
    glow: "rgba(239,68,68,0.4)",
    border: "border-red-500/60",
    bg: "bg-red-500/10",
  },
};

export function EndScreen({
  type,
  gold,
  onRestart,
  enemiesDefeated = 0,
  gameMode,
}: EndScreenProps) {
  const c = config[type];

  const modeEmoji: Record<string, string> = {
    classic: "⚔️",
    survival: "🛡️",
    time_attack: "⏱️",
    bosses: "👑",
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen gap-12 px-6 text-center relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Background Flash/Pulse based on type */}
      <motion.div
        className={`absolute inset-0 z-0 opacity-20 blur-[120px] pointer-events-none`}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{ duration: 5, repeat: Infinity }}
        style={{ backgroundColor: c.color }}
      />

      {/* Main Content Card */}
      <motion.div
        className="glass-panel p-10 md:p-16 rounded-[3rem] flex flex-col items-center gap-10 relative z-10 max-w-2xl w-full"
        initial={{ scale: 0.8, y: 50, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ type: "spring", damping: 15, delay: 0.2 }}
      >
        {/* Trophy / Icon container */}
        <div className="relative group">
          <motion.div
            className="absolute -inset-8 opacity-40 blur-3xl rounded-full"
            style={{ backgroundColor: c.color }}
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div
            className="text-9xl select-none relative z-10 filter drop-shadow-2xl"
            animate={{
              rotate: type === 'defeat' ? [0, -5, 5, 0] : [0, 10, -10, 0],
              y: [0, -10, 0]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            {c.icon}
          </motion.div>
        </div>

        {/* Text Section */}
        <div className="space-y-4">
          <motion.h1
            className="text-6xl md:text-7xl font-black tracking-tighter uppercase"
            style={{
              color: c.color,
              filter: `drop-shadow(0 0 20px ${c.glow})`,
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, type: "spring" }}
          >
            {c.title}
          </motion.h1>
          <motion.p
            className="text-dungeon-muted text-lg tracking-widest uppercase font-bold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {c.subtitle}
          </motion.p>
        </div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          {/* Enemies Counter */}
          <div className="glass-panel rounded-2xl p-6 border-purple-500/20 group/stat hover:border-purple-500/40 transition-colors">
            <div className="flex flex-col items-center">
              <Skull size={16} className="text-purple-400 mb-2 group-hover/stat:scale-110 transition-transform" />
              <span className="text-[10px] text-dungeon-muted uppercase tracking-[0.2em] mb-1">Cuerpos</span>
              <span className="text-3xl font-black text-purple-400 font-mono tracking-tighter">{enemiesDefeated}</span>
            </div>
          </div>

          {/* Gold earned */}
          <div className="glass-panel rounded-2xl p-6 border-dungeon-gold/20 group/stat hover:border-dungeon-gold/40 transition-colors">
            <div className="flex flex-col items-center">
              <Coins size={16} className="text-dungeon-gold mb-2 group-hover/stat:scale-110 transition-transform" />
              <span className="text-[10px] text-dungeon-muted uppercase tracking-[0.2em] mb-1">Botín</span>
              <span className="text-3xl font-black text-dungeon-gold font-mono tracking-tighter">{gold}</span>
            </div>
          </div>

          {/* Game Mode - Full width on mobile */}
          {gameMode && (
            <div className="sm:col-span-2 md:col-span-1 glass-panel rounded-2xl p-6 border-pink-500/20 group/stat hover:border-pink-500/40 transition-colors">
              <div className="flex flex-col items-center">
                <div className="text-2xl mb-1 group-hover/stat:scale-110 transition-transform">{modeEmoji[gameMode]}</div>
                <span className="text-[10px] text-dungeon-muted uppercase tracking-[0.2em] mb-1">Senda</span>
                <span className="text-xs font-black text-pink-400 uppercase tracking-widest">{gameMode.replace("_", " ")}</span>
              </div>
            </div>
          )}
        </motion.div>

        {/* Action Button */}
        <motion.button
          onClick={onRestart}
          className={`group relative mt-4 flex items-center gap-4 rounded-2xl px-12 py-5 text-xl font-black uppercase tracking-[0.2em] text-[#05040a] overflow-hidden transition-all active:scale-95`}
          style={{
            backgroundColor: c.color,
            boxShadow: `0 0 50px ${c.glow}`
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          whileHover={{ scale: 1.05, boxShadow: `0 0 70px ${c.glow}` }}
        >
          {/* Metallic sweep */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-300 bg-gradient-to-r from-transparent via-white to-transparent -translate-x-[150%] group-hover:translate-x-[150%] skew-x-[-20deg]" />

          <RotateCcw size={24} className="group-hover:-rotate-45 transition-transform" />
          <span>Volver al Inicio</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
