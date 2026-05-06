/**
 * CAPA DE PRESENTACIÓN (UI Layer) — components/dungeon/MenuScreen.tsx
 *
 * Por qué esta separación es vital:
 * Pantalla de inicio completamente desacoplada. Emite un único evento
 * (onStart) y no sabe nada del estado del juego. Puede ser reemplazada
 * por una pantalla de login, selección de personaje, etc. sin tocar el motor.
 * Principio: Open/Closed Principle — abierto a extensión, cerrado a modificación.
 */

"use client";

import { motion } from "framer-motion";
import { Swords, Shield, BookOpen } from "lucide-react";
import { ENEMIES } from "@/lib/mockData";

interface MenuScreenProps {
  onStart: () => void;
}

export function MenuScreen({ onStart }: MenuScreenProps) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen gap-10 px-6 text-center relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Decorative Runes in the background */}
      <div className="absolute inset-0 pointer-events-none select-none opacity-20">
        <motion.div
          className="absolute top-[10%] left-[10%] text-6xl text-dungeon-gold/30 font-serif"
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >ᛖ</motion.div>
        <motion.div
          className="absolute bottom-[20%] right-[15%] text-7xl text-dungeon-gold/20 font-serif"
          animate={{ y: [0, 25, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
        >ᚦ</motion.div>
        <motion.div
          className="absolute top-[40%] right-[5%] text-5xl text-dungeon-gold/25 font-serif"
          animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >ᚨ</motion.div>
      </div>

      {/* Main Content Card */}
      <motion.div
        className="glass-panel p-10 md:p-16 rounded-[2.5rem] flex flex-col items-center gap-8 relative z-10 max-w-2xl w-full"
        initial={{ scale: 0.9, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", damping: 20 }}
      >
        {/* Animated icon container */}
        <div className="relative group">
          <motion.div
            className="absolute -inset-4 bg-dungeon-gold/20 rounded-full blur-2xl group-hover:bg-dungeon-gold/40 transition-colors duration-500"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div
            className="text-8xl select-none relative z-10 filter drop-shadow-2xl"
            animate={{ rotate: [0, 3, -3, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            🏰
          </motion.div>
        </div>

        {/* Title Section */}
        <div className="space-y-4">
          <motion.p
            className="text-xs tracking-[0.6em] uppercase text-dungeon-gold/70 font-semibold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Bienvenido al Abismo
          </motion.p>
          <motion.h1
            className="text-6xl md:text-8xl font-black tracking-tighter"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            style={{
              background: "linear-gradient(to bottom, #fff 20%, #fbbf24 60%, #d97706 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 30px rgba(251,191,36,0.3))",
            }}
          >
            Trivia Dungeon
          </motion.h1>
          <motion.p
            className="text-dungeon-muted text-sm tracking-widest uppercase font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            — RPG of Infinite Knowledge —
          </motion.p>
        </div>

        {/* Feature grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          {[
            { icon: <Swords size={18} />, label: "Combate Táctico", color: "text-red-400" },
            { icon: <BookOpen size={18} />, label: "Misterios", color: "text-blue-400" },
            { icon: <Shield size={18} />, label: "Peligros Reales", color: "text-amber-400" },
          ].map(({ icon, label, color }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-3 rounded-2xl border border-white/5 bg-white/5 p-4 transition-all hover:bg-white/10 group/item hover:-translate-y-1"
            >
              <span className={`${color} group-hover/item:scale-110 transition-transform`}>{icon}</span>
              <span className="text-[10px] text-dungeon-muted group-hover/item:text-dungeon-text uppercase tracking-widest transition-colors font-bold">{label}</span>
            </div>
          ))}
        </motion.div>

        {/* Play Button */}
        <motion.button
          onClick={onStart}
          className="relative mt-4 w-full md:w-auto min-w-[280px] rounded-2xl bg-gradient-to-br from-dungeon-gold to-orange-600 px-12 py-5 text-xl font-black uppercase tracking-widest text-[#05040a] overflow-hidden group shadow-[0_0_50px_rgba(251,191,36,0.3)] transition-all active:scale-95"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 60px rgba(251,191,36,0.5)" }}
        >
          {/* Metallic sweep effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-300 bg-gradient-to-r from-transparent via-white to-transparent -translate-x-[150%] group-hover:translate-x-[150%] skew-x-[-20deg]" />
          Entrar al Dungeon
        </motion.button>

        <motion.p
          className="text-[10px] text-dungeon-muted mt-2 uppercase tracking-wide opacity-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Desafía tu mente. Conquista la oscuridad.
        </motion.p>
      </motion.div>
    </motion.div>
  );
}