/**
 * CAPA DE PRESENTACIÓN (UI Layer) — components/dungeon/ModeSelectScreen.tsx
 *
 * Pantalla de selección de modos de juego con animaciones y diseño mejorado.
 */

"use client";

import { motion } from "framer-motion";
import { GAME_MODES } from "@/lib/mockData";
import type { GameMode } from "@/lib/mockData";

interface ModeSelectScreenProps {
  onModeSelect: (mode: GameMode) => void;
  onBack?: () => void;
}

export function ModeSelectScreen({ onModeSelect, onBack }: ModeSelectScreenProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring" as const, damping: 15 },
    },
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen gap-12 px-6 py-12 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(20px)' }}
      transition={{ duration: 0.8 }}
    >
      {/* Decorative Orbs */}
      <div className="absolute top-[10%] left-[10%] w-[400px] h-[400px] bg-dungeon-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Header Section */}
      <div className="space-y-4 text-center relative z-10">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center justify-center gap-4 mb-2"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-dungeon-gold/50" />
          <span className="text-[10px] tracking-[0.5em] uppercase text-dungeon-gold font-black">La Senda del Héroe</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-dungeon-gold/50" />
        </motion.div>

        <motion.h2
          className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          style={{
            background: "linear-gradient(to bottom, #fff 0%, #fbbf24 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 0 30px rgba(251,191,36,0.3))"
          }}
        >
          Elige tu Destino
        </motion.h2>
      </div>

      {/* Mode Cards Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {GAME_MODES.map((mode) => (
          <motion.button
            key={mode.id}
            onClick={() => onModeSelect(mode.id)}
            className="group relative"
            variants={itemVariants}
            whileHover={{ y: -10 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Card Body */}
            <div className="glass-panel h-full rounded-[2.5rem] border border-white/5 p-8 flex flex-col gap-6 text-left transition-all duration-500 group-hover:border-dungeon-gold/40 group-hover:bg-white/5 relative overflow-hidden shadow-2xl">

              {/* Corner Accents */}
              <div className="absolute top-6 left-6 w-2 h-2 border-t-2 border-l-2 border-dungeon-gold/20 rounded-tl transition-colors group-hover:border-dungeon-gold/50" />
              <div className="absolute top-6 right-6 w-2 h-2 border-t-2 border-r-2 border-dungeon-gold/20 rounded-tr transition-colors group-hover:border-dungeon-gold/50" />

              <div className="flex items-start justify-between">
                <motion.div
                  className="text-6xl filter drop-shadow-[0_0_20px_rgba(0,0,0,0.5)] transform transition-transform group-hover:scale-110 duration-500"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  {mode.icon}
                </motion.div>

                <div className="text-[10px] font-black text-dungeon-gold/40 uppercase tracking-widest border border-dungeon-gold/20 rounded-full px-3 py-1 group-hover:border-dungeon-gold/50 transition-colors">
                  x{mode.rewardMultiplier} Botín
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-3xl font-black text-white group-hover:text-dungeon-gold transition-colors duration-300 tracking-tight">
                  {mode.name}
                </h3>
                <p className="text-sm text-dungeon-muted leading-relaxed group-hover:text-dungeon-text transition-colors duration-300 line-clamp-2">
                  {mode.description}
                </p>
              </div>

              {/* Stats Footer */}
              <div className="mt-auto pt-6 border-t border-white/5 flex flex-wrap gap-4">
                {mode.maxEnemies && (
                  <div className="flex items-center gap-2 text-[10px] font-bold text-purple-400 uppercase tracking-widest">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
                    <span>{mode.maxEnemies} Enemigos</span>
                  </div>
                )}
                {mode.timeLimit && (
                  <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                    <span>{mode.timeLimit} Segundos</span>
                  </div>
                )}
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 bg-gradient-to-br from-dungeon-gold via-transparent to-purple-500 pointer-events-none" />
            </div>
          </motion.button>
        ))}
      </motion.div>

      {/* Back button */}
      {onBack && (
        <motion.button
          onClick={onBack}
          className="relative z-10 group flex items-center gap-3 px-8 py-3 rounded-full border border-white/5 glass-panel text-[10px] font-black uppercase tracking-[0.3em] text-dungeon-muted hover:text-dungeon-gold transition-all hover:border-dungeon-gold/30 active:scale-95 shadow-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          <span>Retirada / Volver</span>
        </motion.button>
      )}
    </motion.div>
  );
}
