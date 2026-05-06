/**
 * CAPA DE PRESENTACIÓN (UI Layer) — components/dungeon/QuestionPanel.tsx
 *
 * Por qué esta separación es vital:
 * Este panel renderiza la pregunta y las opciones de respuesta. No sabe
 * si la respuesta es correcta — esa validación ocurre en useDungeonEngine.
 * Solo emite el índice seleccionado hacia arriba (prop drilling mínimo).
 * Principio: Flujo de datos unidireccional (Unidirectional Data Flow).
 */

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, BookOpen } from "lucide-react";
import type { Question } from "@/lib/mockData";

interface QuestionPanelProps {
  question: Question;
  selectedIndex: number | null;
  isCorrect: boolean | null;
  onAnswer: (index: number) => void;
  onContinue: () => void;
}

const difficultyLabel: Record<string, string> = {
  easy: "Fácil",
  medium: "Medio",
  hard: "Difícil",
};

const difficultyColor: Record<string, string> = {
  easy: "text-emerald-400 border-emerald-500/40",
  medium: "text-amber-400 border-amber-500/40",
  hard: "text-red-400 border-red-500/40",
};

const optionLetters = ["A", "B", "C", "D"];

export function QuestionPanel({
  question,
  selectedIndex,
  isCorrect,
  onAnswer,
  onContinue,
}: QuestionPanelProps) {
  const hasAnswered = selectedIndex !== null;

  return (
    <motion.div
      className="w-full max-w-2xl rounded-3xl border border-white/5 glass-panel p-1 sm:p-2 flex flex-col gap-1 overflow-hidden"
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -40, scale: 0.9, filter: 'blur(10px)' }}
      transition={{ duration: 0.5, type: "spring", damping: 20 }}
    >
      <div className="p-6 sm:p-8 flex flex-col gap-6 relative">
        {/* Decorative corner dots */}
        <div className="absolute top-4 left-4 w-1 h-1 bg-dungeon-gold/40 rounded-full" />
        <div className="absolute top-4 right-4 w-1 h-1 bg-dungeon-gold/40 rounded-full" />
        <div className="absolute bottom-4 left-4 w-1 h-1 bg-dungeon-gold/40 rounded-full" />
        <div className="absolute bottom-4 right-4 w-1 h-1 bg-dungeon-gold/40 rounded-full" />

        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-[10px] text-dungeon-muted uppercase tracking-[0.3em] font-bold">
            <BookOpen size={14} className="text-dungeon-gold" />
            <span className="opacity-70">{question.category}</span>
          </div>
          <motion.span
            className={`text-[9px] font-black border-2 rounded-lg px-3 py-1 uppercase tracking-widest ${difficultyColor[question.difficulty]}`}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {difficultyLabel[question.difficulty]}
          </motion.span>
        </div>

        {/* Question Area */}
        <div className="space-y-4">
          <motion.div
            className="h-px w-full bg-gradient-to-r from-transparent via-dungeon-gold/20 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
          />
          <h3 className="text-xl sm:text-2xl font-black text-dungeon-text leading-tight tracking-tight text-pretty">
            {question.text}
          </h3>
          <motion.div
            className="h-px w-full bg-gradient-to-r from-transparent via-dungeon-gold/20 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
          />
        </div>

        {/* Answer options */}
        <div className="grid grid-cols-1 gap-3 mt-2">
          {question.options.map((option, idx) => {
            const isSelected = selectedIndex === idx;
            const isRight = hasAnswered && idx === question.correctIndex;
            const isWrong = hasAnswered && isSelected && !isCorrect;

            let borderClass = "border-white/5 hover:border-dungeon-gold/30";
            let bgClass = "bg-[#05040a]/40";
            let textClass = "text-dungeon-muted group-hover:text-dungeon-text";

            if (isRight) {
              borderClass = "border-emerald-500/60 shadow-[0_0_20px_rgba(16,185,129,0.2)]";
              bgClass = "bg-emerald-950/20";
              textClass = "text-emerald-400 font-bold";
            } else if (isWrong) {
              borderClass = "border-red-500/60 shadow-[0_0_20px_rgba(239,68,68,0.2)]";
              bgClass = "bg-red-950/20";
              textClass = "text-red-400 font-bold";
            } else if (isSelected) {
              borderClass = "border-dungeon-gold/60";
              bgClass = "bg-dungeon-gold/10";
              textClass = "text-dungeon-text font-bold";
            }

            return (
              <motion.button
                key={idx}
                onClick={() => !hasAnswered && onAnswer(idx)}
                disabled={hasAnswered}
                className={`relative rounded-2xl border ${borderClass} ${bgClass} px-6 py-5 text-left flex items-center gap-4 transition-all duration-300 cursor-pointer disabled:cursor-default group overflow-hidden`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * idx }}
                whileHover={!hasAnswered ? { x: 5, backgroundColor: "rgba(255,255,255,0.05)" } : {}}
              >
                {/* Metallic shine */}
                {!hasAnswered && (
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-gradient-to-r from-transparent via-white to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%]" />
                )}

                <span
                  className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black border-2 transition-all duration-300 ${isRight
                    ? "bg-emerald-500 border-emerald-400 text-white shadow-[0_0_15px_rgba(16,185,129,0.6)]"
                    : isWrong
                      ? "bg-red-500 border-red-400 text-white shadow-[0_0_15px_rgba(239,68,68,0.6)]"
                      : isSelected
                        ? "bg-dungeon-gold border-white text-black shadow-[0_0_15px_rgba(251,191,36,0.6)]"
                        : "bg-white/5 border-white/10 text-dungeon-muted group-hover:border-dungeon-gold/40 group-hover:text-dungeon-gold"
                    }`}
                >
                  {optionLetters[idx]}
                </span>

                <span className={`text-base tracking-tight transition-colors ${textClass}`}>
                  {option}
                </span>

                {isRight && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto"
                  >
                    <CheckCircle2 size={24} className="text-emerald-400 drop-shadow-glow" />
                  </motion.div>
                )}
                {isWrong && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto"
                  >
                    <XCircle size={24} className="text-red-400 drop-shadow-glow" />
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Continue button */}
        <AnimatePresence>
          {hasAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-4 pt-4 border-t border-white/5"
            >
              <button
                onClick={onContinue}
                className={`group relative w-full rounded-2xl p-5 text-lg font-black uppercase tracking-[0.2em] transition-all active:scale-95 overflow-hidden ${isCorrect
                  ? "bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-[0_0_30px_rgba(16,185,129,0.3)]"
                  : "bg-gradient-to-r from-red-600 to-orange-700 text-white shadow-[0_0_30px_rgba(239,68,68,0.3)]"
                  }`}
              >
                {/* Shine effect */}
                <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity bg-gradient-to-r from-transparent via-white to-transparent -translate-x-[150%] group-hover:translate-x-[150%] duration-1000" />

                <div className="relative z-10 flex items-center justify-center gap-3">
                  <span>{isCorrect ? "¡Reclamar Poder!" : "Soportar la Falla"}</span>
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </div>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
