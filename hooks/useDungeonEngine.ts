/**
 * CAPA DE LÓGICA / DOMINIO (Domain / Business Layer) — hooks/useDungeonEngine.ts
 *
 * Por qué esta separación es vital:
 * Este hook encapsula todas las reglas de negocio del juego: combate por turnos,
 * validación de respuestas, gestión de HP y estados de victoria/derrota.
 * Al aislarlo de la UI, podemos cambiar la interfaz completa (React → Vue, React Native,
 * CLI, etc.) sin reescribir una sola regla del juego.
 * Principio: Single Responsibility + Separation of Concerns (Domain-Driven Design).
 */

"use client";

import { useCallback, useReducer, useEffect, useState } from "react";
import {
  ENEMIES,
  PLAYER_INITIAL_STATE,
  QUESTIONS,
  GAME_MODES,
  type Enemy,
  type Question,
  type GameMode,
} from "@/lib/mockData";

// ─── Types ────────────────────────────────────────────────────────────────────

export type GamePhase =
  | "mode_select"
  | "combat"
  | "question"
  | "result_correct"
  | "result_wrong"
  | "victory"
  | "defeat"
  | "dungeon_clear";

export interface PlayerState {
  name: string;
  hp: number;
  maxHp: number;
  attackMin: number;
  attackMax: number;
  gold: number;
  level: number;
}

export interface CombatLog {
  id: number;
  message: string;
  type: "damage_player" | "damage_enemy" | "info" | "reward";
}

export interface DungeonState {
  phase: GamePhase;
  player: PlayerState;
  currentEnemy: Enemy | null;
  currentQuestion: Question | null;
  enemyIndex: number;
  lastDamage: number | null;
  lastHeal: number | null;
  combatLog: CombatLog[];
  selectedAnswerIndex: number | null;
  isCorrect: boolean | null;
  shakeTarget: "player" | "enemy" | null;
  selectedGameMode: GameMode | null;
  enemiesDefeated: number;
  timeRemaining?: number;
}

// ─── Action Types ─────────────────────────────────────────────────────────────

type Action =
  | { type: "SELECT_MODE"; payload: { mode: GameMode } }
  | { type: "START_GAME" }
  | { type: "OPEN_QUESTION" }
  | { type: "SUBMIT_ANSWER"; payload: { index: number } }
  | { type: "NEXT_TURN" }
  | { type: "CLEAR_SHAKE" }
  | { type: "RESTART_GAME" }
  | { type: "TICK_TIME"; payload: { secondsRemaining: number } };

// ─── Helpers ──────────────────────────────────────────────────────────────────

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function getEnemyPool(mode: GameMode): Enemy[] {
  const config = GAME_MODES.find((m) => m.id === mode);
  if (!config) return ENEMIES;

  switch (config.enemyPool) {
    case "easy":
      return ENEMIES.filter((e) => e.difficulty === "easy");
    case "medium":
      return ENEMIES.filter((e) => e.difficulty === "medium");
    case "hard":
      return ENEMIES.filter((e) => e.difficulty === "hard");
    case "bosses":
      return ENEMIES.filter((e) => e.isBoss);
    default:
      return ENEMIES;
  }
}

function getQuestionsForEnemy(enemy: Enemy): Question[] {
  const pool = QUESTIONS.filter((q) => q.difficulty === enemy.difficulty);
  return shuffleArray(pool);
}

function pickQuestion(pool: Question[]): Question {
  return pool[randomInt(0, pool.length - 1)];
}

function addLog(
  logs: CombatLog[],
  message: string,
  type: CombatLog["type"]
): CombatLog[] {
  return [
    ...logs.slice(-6), // keep last 6 entries to avoid overflow
    { id: Date.now() + Math.random(), message, type },
  ];
}

// ─── Initial State ────────────────────────────────────────────────────────────

const buildInitialState = (): DungeonState => ({
  phase: "mode_select",
  player: { ...PLAYER_INITIAL_STATE },
  currentEnemy: null,
  currentQuestion: null,
  enemyIndex: 0,
  lastDamage: null,
  lastHeal: null,
  combatLog: [],
  selectedAnswerIndex: null,
  isCorrect: null,
  shakeTarget: null,
  selectedGameMode: null,
  enemiesDefeated: 0,
  timeRemaining: undefined,
});

// ─── Reducer (Pure Business Logic) ───────────────────────────────────────────

function dungeonReducer(state: DungeonState, action: Action): DungeonState {
  switch (action.type) {
    case "SELECT_MODE": {
      const mode = action.payload.mode;
      const config = GAME_MODES.find((m) => m.id === mode);
      if (!config) return state;

      return {
        ...buildInitialState(),
        selectedGameMode: mode,
        phase: "menu",
        player: {
          ...PLAYER_INITIAL_STATE,
          maxHp: config.startingHp,
          hp: config.startingHp,
        },
        timeRemaining: config.timeLimit,
      };
    }

    case "START_GAME": {
      if (!state.selectedGameMode) return state;

      const enemyPool = getEnemyPool(state.selectedGameMode);
      if (enemyPool.length === 0) return state;

      const randomEnemy = enemyPool[randomInt(0, enemyPool.length - 1)];
      const enemy = { ...randomEnemy, hp: randomEnemy.maxHp };

      return {
        ...state,
        phase: "combat",
        currentEnemy: enemy,
        enemyIndex: 0,
        combatLog: addLog(
          [],
          `¡Un ${enemy.name} bloquea tu camino!`,
          "info"
        ),
      };
    }

    case "OPEN_QUESTION": {
      if (!state.currentEnemy) return state;
      const pool = getQuestionsForEnemy(state.currentEnemy);
      const question = pickQuestion(pool);
      return {
        ...state,
        phase: "question",
        currentQuestion: question,
        selectedAnswerIndex: null,
        isCorrect: null,
      };
    }

    case "SUBMIT_ANSWER": {
      const { index } = action.payload;
      const question = state.currentQuestion;
      if (!question || !state.currentEnemy) return state;

      const correct = index === question.correctIndex;
      let playerHp = state.player.hp;
      let enemyHp = state.currentEnemy.hp;
      let lastDamage: number | null = null;
      let lastHeal: number | null = null;
      let logs = state.combatLog;
      let shakeTarget: "player" | "enemy" | null = null;

      if (correct) {
        // Player attacks the enemy
        const dmg = randomInt(
          state.player.attackMin,
          state.player.attackMax
        );
        enemyHp = Math.max(0, enemyHp - dmg);
        lastDamage = dmg;
        shakeTarget = "enemy";
        logs = addLog(
          logs,
          `Respuesta correcta! Causas ${dmg} de daño a ${state.currentEnemy.name}.`,
          "damage_enemy"
        );
      } else {
        // Enemy counter-attacks
        const dmg = randomInt(
          state.currentEnemy.attackMin,
          state.currentEnemy.attackMax
        );
        playerHp = Math.max(0, playerHp - dmg);
        lastDamage = dmg;
        shakeTarget = "player";
        logs = addLog(
          logs,
          `Respuesta incorrecta. ${state.currentEnemy.name} te ataca por ${dmg} de daño!`,
          "damage_player"
        );
      }

      const updatedEnemy = { ...state.currentEnemy, hp: enemyHp };
      const updatedPlayer = { ...state.player, hp: playerHp };

      // Determine next phase
      let phase: GamePhase = correct ? "result_correct" : "result_wrong";
      let gold = state.player.gold;

      if (correct && enemyHp <= 0) {
        phase = "result_correct";
        gold += Math.round(
          state.currentEnemy.reward *
            (GAME_MODES.find((m) => m.id === state.selectedGameMode)
              ?.rewardMultiplier || 1)
        );
        logs = addLog(
          logs,
          `¡Derrotaste a ${state.currentEnemy.name}! +${Math.round(
            state.currentEnemy.reward *
              (GAME_MODES.find((m) => m.id === state.selectedGameMode)
                ?.rewardMultiplier || 1)
          )} oro.`,
          "reward"
        );
      } else if (!correct && playerHp <= 0) {
        phase = "defeat";
        logs = addLog(logs, "Has caído en la oscuridad...", "info");
      }

      return {
        ...state,
        phase,
        player: { ...updatedPlayer, gold },
        currentEnemy: updatedEnemy,
        selectedAnswerIndex: index,
        isCorrect: correct,
        lastDamage,
        lastHeal,
        shakeTarget,
        combatLog: logs,
      };
    }

    case "NEXT_TURN": {
      const { player, currentEnemy, enemyIndex, selectedGameMode } = state;
      if (!selectedGameMode) return state;

      const config = GAME_MODES.find((m) => m.id === selectedGameMode);
      if (!config) return state;

      // Enemy is dead — advance to next enemy or win
      if (currentEnemy && currentEnemy.hp <= 0) {
        const enemiesDefeated = state.enemiesDefeated + 1;
        const enemyPool = getEnemyPool(selectedGameMode);

        // Check if survival mode wins
        if (
          selectedGameMode === "survival" &&
          state.timeRemaining !== undefined &&
          state.timeRemaining <= 0
        ) {
          return { ...state, phase: "dungeon_clear", enemiesDefeated };
        }

        // Check if max enemies reached
        if (config.maxEnemies && enemiesDefeated >= config.maxEnemies) {
          return {
            ...state,
            phase: "dungeon_clear",
            enemiesDefeated,
          };
        }

        // Spawn next random enemy
        const randomEnemy = enemyPool[randomInt(0, enemyPool.length - 1)];
        const nextEnemy = {
          ...randomEnemy,
          hp: randomEnemy.maxHp,
        };

        return {
          ...state,
          phase: "combat",
          currentEnemy: nextEnemy,
          enemyIndex: enemyIndex + 1,
          currentQuestion: null,
          selectedAnswerIndex: null,
          isCorrect: null,
          lastDamage: null,
          shakeTarget: null,
          enemiesDefeated,
          combatLog: addLog(
            state.combatLog,
            `¡Un ${nextEnemy.name} aparece de las sombras!`,
            "info"
          ),
        };
      }

      // Player is dead
      if (player.hp <= 0) {
        return { ...state, phase: "defeat" };
      }

      // Continue combat
      return {
        ...state,
        phase: "combat",
        currentQuestion: null,
        selectedAnswerIndex: null,
        isCorrect: null,
        lastDamage: null,
        shakeTarget: null,
      };
    }

    case "CLEAR_SHAKE": {
      return { ...state, shakeTarget: null };
    }

    case "TICK_TIME": {
      const newTime = action.payload.secondsRemaining;
      if (newTime <= 0 && state.phase === "combat") {
        // Time's up in time_attack mode
        return { ...state, timeRemaining: 0, phase: "dungeon_clear" };
      }
      return { ...state, timeRemaining: newTime };
    }

    case "RESTART_GAME": {
      return buildInitialState();
    }

    default:
      return state;
  }
}

// ─── Hook Public API ──────────────────────────────────────────────────────────

export function useDungeonEngine() {
  const [state, dispatch] = useReducer(dungeonReducer, buildInitialState());
  const [timeLeft, setTimeLeft] = useState<number | undefined>(undefined);

  // Time attack mode timer
  useEffect(() => {
    if (state.selectedGameMode !== "time_attack" || !state.timeRemaining) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = (prev ?? state.timeRemaining ?? 0) - 1;
        dispatch({
          type: "TICK_TIME",
          payload: { secondsRemaining: Math.max(0, newTime) },
        });
        return Math.max(0, newTime);
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [state.selectedGameMode, state.timeRemaining]);

  const selectGameMode = useCallback(
    (mode: GameMode) => dispatch({ type: "SELECT_MODE", payload: { mode } }),
    []
  );
  const startGame = useCallback(() => dispatch({ type: "START_GAME" }), []);
  const openQuestion = useCallback(() => dispatch({ type: "OPEN_QUESTION" }), []);
  const submitAnswer = useCallback(
    (index: number) => dispatch({ type: "SUBMIT_ANSWER", payload: { index } }),
    []
  );
  const nextTurn = useCallback(() => dispatch({ type: "NEXT_TURN" }), []);
  const clearShake = useCallback(() => dispatch({ type: "CLEAR_SHAKE" }), []);
  const restartGame = useCallback(() => dispatch({ type: "RESTART_GAME" }), []);

  return {
    state,
    selectGameMode,
    startGame,
    openQuestion,
    submitAnswer,
    nextTurn,
    clearShake,
    restartGame,
  };
}
