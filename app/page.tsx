"use client";

/**
 * CAPA DE PRESENTACIÓN — app/page.tsx (Game Orchestrator)
 *
 * Este archivo conecta el motor del juego (useDungeonEngine) con las
 * pantallas visuales. No contiene ninguna regla de negocio: solo despacha
 * acciones y selecciona qué pantalla mostrar según la fase actual.
 */

import { AnimatePresence } from "framer-motion";
import { useDungeonEngine } from "@/hooks/useDungeonEngine";
import { MenuScreen } from "@/components/dungeon/MenuScreen";
import { ModeSelectScreen } from "@/components/dungeon/ModeSelectScreen";
import { CombatScreen } from "@/components/dungeon/CombatScreen";
import { EndScreen } from "@/components/dungeon/EndScreen";

export default function DungeonGame() {
  const {
    state,
    selectGameMode,
    startGame,
    openQuestion,
    submitAnswer,
    nextTurn,
    clearShake,
    restartGame,
  } = useDungeonEngine();

  const { phase, player } = state;

  return (
    <main className="relative min-h-screen bg-dungeon-bg overflow-hidden font-sans">
      {/* Atmospheric background layers */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Deep gradient base */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,_#1a103d_0%,_#05040a_100%)]" />
        
        {/* Animated Embers / Dust */}
        <div className="absolute inset-0 opacity-20">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-dungeon-gold rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `ember ${5 + Math.random() * 10}s linear infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        {/* Dynamic Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
        
        {/* Subtle noise texture */}
        <div
          className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Floating Ambient Glows */}
        <div className="absolute top-[-10%] left-[20%] w-[50%] h-[40%] bg-purple-900/10 blur-[150px] rounded-full animate-pulse" style={{ animationDuration: '10s' }} />
        <div className="absolute bottom-[-10%] right-[10%] w-[40%] h-[30%] bg-amber-900/10 blur-[120px] rounded-full animate-pulse" style={{ animationDuration: '8s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {phase === "mode_select" && (
            <ModeSelectScreen
              key="mode-select"
              onModeSelect={selectGameMode}
              onBack={() => restartGame()}
            />
          )}

          {phase === "menu" && (
            <MenuScreen
              key="menu"
              onStart={startGame}
            />
          )}

          {(phase === "combat" ||
            phase === "question" ||
            phase === "result_correct" ||
            phase === "result_wrong") && (
            <CombatScreen
              key="combat"
              state={state}
              onOpenQuestion={openQuestion}
              onSubmitAnswer={submitAnswer}
              onNextTurn={nextTurn}
              onClearShake={clearShake}
            />
          )}

          {phase === "dungeon_clear" && (
            <EndScreen
              key="dungeon-clear"
              type="dungeon_clear"
              gold={player.gold}
              enemiesDefeated={state.enemiesDefeated}
              gameMode={state.selectedGameMode}
              onRestart={restartGame}
            />
          )}

          {phase === "defeat" && (
            <EndScreen
              key="defeat"
              type="defeat"
              gold={player.gold}
              enemiesDefeated={state.enemiesDefeated}
              gameMode={state.selectedGameMode}
              onRestart={restartGame}
            />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
