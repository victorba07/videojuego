/**
 * CAPA DE PRESENTACIÓN (UI Layer) — components/dungeon/CombatScreen.tsx
 *
 * Por qué esta separación es vital:
 * Orquesta la vista de combate: ensambla EnemyCard, PlayerCard, QuestionPanel
 * y CombatLog. Solo pasa props y callbacks; toda la lógica vive en el hook.
 * Principio: Container Pattern — componente contenedor que coordina vistas.
 */

"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Swords, Clock, Flame } from "lucide-react";
import { EnemyCard } from "./EnemyCard";
import { PlayerCard } from "./PlayerCard";
import { QuestionPanel } from "./QuestionPanel";
import { CombatLog } from "./CombatLog";
import { GAME_MODES } from "@/lib/mockData";
import type { DungeonState } from "@/hooks/useDungeonEngine";

interface CombatScreenProps {
  state: DungeonState;
  onOpenQuestion: () => void;
  onSubmitAnswer: (index: number) => void;
  onNextTurn: () => void;
  onClearShake: () => void;
}

export function CombatScreen({
  state,
  onOpenQuestion,
  onSubmitAnswer,
  onNextTurn,
  onClearShake,
}: CombatScreenProps) {
  const {
    player,
    currentEnemy,
    currentQuestion,
    selectedAnswerIndex,
    isCorrect,
    shakeTarget,
    lastDamage,
    combatLog,
    phase,
    selectedGameMode,
    enemiesDefeated,
    timeRemaining,
  } = state;

  // Clear shake after animation
  useEffect(() => {
    if (shakeTarget) {
      const t = setTimeout(onClearShake, 500);
      return () => clearTimeout(t);
    }
  }, [shakeTarget, onClearShake]);

  if (!currentEnemy) return null;

  const isQuestionPhase = phase === "question";
  const isResultPhase = phase === "result_correct" || phase === "result_wrong";
  const showQuestion = isQuestionPhase || isResultPhase;

  const enemyShake = shakeTarget === "enemy";
  const playerShake = shakeTarget === "player";
  const enemyDmg = isCorrect && lastDamage !== null ? lastDamage : null;
  const playerDmg = isCorrect === false && lastDamage !== null ? lastDamage : null;

  const modeConfig = GAME_MODES.find((m) => m.id === selectedGameMode);
  const maxEnemies = modeConfig?.maxEnemies;
  const modeEmoji: Record<string, string> = {
    classic: "⚔️",
    survival: "🛡️",
    time_attack: "⏱️",
    bosses: "👑",
  };

  const formatTime = (seconds: number | undefined) => {
    if (seconds === undefined) return "∞";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <motion.div
      className="flex flex-col items-center gap-8 w-full max-w-5xl mx-auto px-4 py-8 min-h-screen relative z-10"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header with stats */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 items-center gap-4">
        {/* Enemy counter */}
        <motion.div
          className="flex items-center gap-3 text-[10px] text-dungeon-muted uppercase tracking-[0.2em] glass-panel rounded-xl px-4 py-2 justify-center md:justify-start"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Swords size={12} className="text-dungeon-gold" />
          <span className="font-bold">
            Piso {enemiesDefeated + 1}
            {maxEnemies ? ` / ${maxEnemies}` : ""}
          </span>
          <span className="opacity-40">|</span>
          <span className="opacity-60">Mazmorra</span>
        </motion.div>

        {/* Game mode badge */}
        <motion.div
          className="flex items-center gap-3 text-[10px] text-dungeon-text uppercase tracking-[0.2em] glass-panel rounded-full px-6 py-2 border-dungeon-gold/20 justify-self-center shadow-[0_0_20px_rgba(251,191,36,0.1)]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-base leading-none">{modeEmoji[selectedGameMode || 'classic']}</span>
          <span className="font-black text-dungeon-gold">{(selectedGameMode || 'classic').replace("_", " ")}</span>
        </motion.div>

        {/* Time attack timer / Score */}
        <div className="flex justify-center md:justify-end">
          {selectedGameMode === "time_attack" && timeRemaining !== undefined ? (
            <motion.div
              className={`flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] glass-panel rounded-xl px-4 py-2 font-black border-2 border-transparent transition-colors ${timeRemaining <= 30
                ? "border-red-500/40 bg-red-500/20 text-red-400 animate-pulse"
                : "text-dungeon-gold"
                }`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Clock size={14} />
              <span>Tiempo: {formatTime(timeRemaining)}</span>
            </motion.div>
          ) : (
            <motion.div
              className="flex items-center gap-3 text-[10px] text-dungeon-muted uppercase tracking-[0.2em] glass-panel rounded-xl px-4 py-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Flame size={12} className="text-orange-500" />
              <span className="font-bold">Score: {enemiesDefeated * 100}</span>
            </motion.div>
          )}
        </div>
      </div>

      {/* Arena Layout */}
      <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 py-4">
        {/* Enemy Side */}
        <div className="w-full max-w-sm flex-1">
          <EnemyCard
            enemy={currentEnemy}
            shake={enemyShake}
            damageNumber={enemyDmg}
          />
        </div>

        {/* Versus Indicator */}
        <motion.div
          className="hidden lg:flex flex-col items-center gap-2"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-dungeon-gold/30 to-transparent" />
          <div className="text-2xl font-black text-dungeon-gold/50 italic select-none">VS</div>
          <div className="w-px h-16 bg-gradient-to-t from-transparent via-dungeon-gold/30 to-transparent" />
        </motion.div>

        {/* Player Side */}
        <div className="w-full max-w-sm flex-1">
          <PlayerCard
            player={player}
            shake={playerShake}
            damageNumber={playerDmg}
          />
        </div>
      </div>

      {/* Action / Question Zone */}
      <div className="w-full max-w-3xl min-h-[120px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {!showQuestion ? (
            <motion.button
              key="attack-btn"
              onClick={onOpenQuestion}
              className="group relative flex items-center gap-4 rounded-2xl bg-gradient-to-br from-dungeon-gold to-orange-600 px-12 py-5 text-xl font-black uppercase tracking-[0.2em] text-[#05040a] shadow-[0_0_40px_rgba(251,191,36,0.3)] transition-all active:scale-95"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2, filter: 'blur(10px)' }}
              whileHover={{ scale: 1.05, boxShadow: "0 0 60px rgba(251,191,36,0.5)" }}
            >
              {/* Metallic sweep */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-300 bg-gradient-to-r from-transparent via-white to-transparent -translate-x-[150%] group-hover:translate-x-[150%] skew-x-[-20deg]" />
              <Swords size={24} className="group-hover:rotate-12 transition-transform duration-300" />
              <span>Atacar</span>
            </motion.button>
          ) : (
            <motion.div key="question" className="w-full">
              <QuestionPanel
                question={currentQuestion!}
                selectedIndex={selectedAnswerIndex}
                isCorrect={isCorrect}
                onAnswer={onSubmitAnswer}
                onContinue={onNextTurn}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Log */}
      <motion.div
        className="w-full max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <CombatLog entries={combatLog} />
      </motion.div>
    </motion.div>
  );
}
