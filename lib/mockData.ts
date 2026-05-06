/**
 * CAPA DE DATOS (Data Layer) — lib/mockData.ts
 *
 * Por qué esta separación es vital:
 * Esta capa es la única fuente de verdad para los datos del juego.
 * Al aislarla, podemos sustituir este mock por una API REST, GraphQL
 * o una base de datos sin tocar la lógica de negocio ni la UI.
 * Principio: Independencia de la fuente de datos (Data Source Independence).
 */

export type Difficulty = "easy" | "medium" | "hard";
export type GameMode = "classic" | "survival" | "time_attack" | "bosses";

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  difficulty: Difficulty;
  category: string;
}

export interface Enemy {
  id: string;
  name: string;
  title: string;
  hp: number;
  maxHp: number;
  attackMin: number;
  attackMax: number;
  reward: number;
  sprite: string; // emoji used as a visual representation
  difficulty: Difficulty;
  aura: string; // CSS color for glow effect
  isBoss?: boolean; // Boss enemies have special animations
}

export interface GameModeConfig {
  id: GameMode;
  name: string;
  description: string;
  icon: string;
  maxEnemies?: number; // undefined = infinite
  timeLimit?: number; // seconds, undefined = no limit
  enemyPool: "all" | "easy" | "medium" | "hard" | "bosses";
  startingHp: number;
  rewardMultiplier: number;
}

export const QUESTIONS: Question[] = [
  // Easy
  {
    id: "q1",
    text: "¿Cuántos lados tiene un hexágono?",
    options: ["4", "5", "6", "8"],
    correctIndex: 2,
    difficulty: "easy",
    category: "Matemáticas",
  },
  {
    id: "q2",
    text: "¿Cuál es el planeta más cercano al Sol?",
    options: ["Venus", "Tierra", "Marte", "Mercurio"],
    correctIndex: 3,
    difficulty: "easy",
    category: "Ciencia",
  },
  {
    id: "q3",
    text: "¿En qué continente se encuentra Egipto?",
    options: ["Asia", "Europa", "África", "Oceanía"],
    correctIndex: 2,
    difficulty: "easy",
    category: "Geografía",
  },
  {
    id: "q4",
    text: "¿Cuántos colores tiene el arcoíris?",
    options: ["5", "6", "7", "8"],
    correctIndex: 2,
    difficulty: "easy",
    category: "Ciencia",
  },
  {
    id: "q5",
    text: "¿Qué animal es el más rápido en tierra?",
    options: ["León", "Guepardo", "Leopardo", "Caballo"],
    correctIndex: 1,
    difficulty: "easy",
    category: "Naturaleza",
  },
  // Medium
  {
    id: "q6",
    text: "¿Cuál es el elemento químico con símbolo 'Au'?",
    options: ["Plata", "Aluminio", "Oro", "Argón"],
    correctIndex: 2,
    difficulty: "medium",
    category: "Química",
  },
  {
    id: "q7",
    text: "¿En qué año comenzó la Segunda Guerra Mundial?",
    options: ["1935", "1939", "1941", "1945"],
    correctIndex: 1,
    difficulty: "medium",
    category: "Historia",
  },
  {
    id: "q8",
    text: "¿Quién escribió 'Don Quijote de la Mancha'?",
    options: ["Lope de Vega", "Francisco de Quevedo", "Miguel de Cervantes", "Góngora"],
    correctIndex: 2,
    difficulty: "medium",
    category: "Literatura",
  },
  {
    id: "q9",
    text: "¿Cuál es la capital de Australia?",
    options: ["Sídney", "Melbourne", "Brisbane", "Canberra"],
    correctIndex: 3,
    difficulty: "medium",
    category: "Geografía",
  },
  {
    id: "q10",
    text: "¿Cuántos huesos tiene el cuerpo humano adulto?",
    options: ["196", "206", "216", "226"],
    correctIndex: 1,
    difficulty: "medium",
    category: "Biología",
  },
  // Hard
  {
    id: "q11",
    text: "¿Cuál es la constante de Planck aproximada? (J·s)",
    options: ["6.63 × 10⁻³⁴", "9.11 × 10⁻³¹", "1.38 × 10⁻²³", "3.00 × 10⁸"],
    correctIndex: 0,
    difficulty: "hard",
    category: "Física",
  },
  {
    id: "q12",
    text: "¿En qué año se publicó el Teorema de Incompletitud de Gödel?",
    options: ["1921", "1931", "1941", "1951"],
    correctIndex: 1,
    difficulty: "hard",
    category: "Matemáticas",
  },
  {
    id: "q13",
    text: "¿Cuál es el nombre del proceso por el que las estrellas fusionan hidrógeno en helio?",
    options: ["Fusión nuclear", "Fisión nuclear", "Nucleosíntesis estelar", "Reacción p-p"],
    correctIndex: 2,
    difficulty: "hard",
    category: "Astrofísica",
  },
  {
    id: "q14",
    text: "¿Qué filósofo acuñó el concepto del 'superhombre' (Übermensch)?",
    options: ["Kant", "Hegel", "Nietzsche", "Schopenhauer"],
    correctIndex: 2,
    difficulty: "hard",
    category: "Filosofía",
  },
  {
    id: "q15",
    text: "¿Cuál es la notación Big-O de un algoritmo de ordenamiento por mezcla (Merge Sort)?",
    options: ["O(n)", "O(n²)", "O(n log n)", "O(log n)"],
    correctIndex: 2,
    difficulty: "hard",
    category: "Computación",
  },
];

export const ENEMIES: Enemy[] = [
  // Easy Enemies
  {
    id: "e1",
    name: "Espectro Menor",
    title: "Guardián de la Entrada",
    hp: 60,
    maxHp: 60,
    attackMin: 8,
    attackMax: 15,
    reward: 10,
    sprite: "👻",
    difficulty: "easy",
    aura: "#7c3aed",
  },
  {
    id: "e2",
    name: "Esqueleto Arcano",
    title: "Custodia del Corredor",
    hp: 80,
    maxHp: 80,
    attackMin: 12,
    attackMax: 22,
    reward: 20,
    sprite: "💀",
    difficulty: "easy",
    aura: "#6d28d9",
  },
  {
    id: "e6",
    name: "Murciélago Nocturno",
    title: "Guardián de la Noche",
    hp: 50,
    maxHp: 50,
    attackMin: 6,
    attackMax: 12,
    reward: 8,
    sprite: "🦇",
    difficulty: "easy",
    aura: "#4c1d95",
  },
  // Medium Enemies
  {
    id: "e3",
    name: "Demonio de Llamas",
    title: "Heraldo del Abismo",
    hp: 100,
    maxHp: 100,
    attackMin: 18,
    attackMax: 30,
    reward: 35,
    sprite: "🔥",
    difficulty: "medium",
    aura: "#dc2626",
  },
  {
    id: "e4",
    name: "Liche Oscuro",
    title: "Maestro de la Muerte",
    hp: 130,
    maxHp: 130,
    attackMin: 25,
    attackMax: 40,
    reward: 50,
    sprite: "🧟",
    difficulty: "medium",
    aura: "#065f46",
  },
  {
    id: "e7",
    name: "Gólem de Piedra",
    title: "Guardián del Templo",
    hp: 120,
    maxHp: 120,
    attackMin: 20,
    attackMax: 32,
    reward: 40,
    sprite: "🗿",
    difficulty: "medium",
    aura: "#7c2d12",
  },
  {
    id: "e8",
    name: "Serpiente Venenosa",
    title: "Depredador de la Cueva",
    hp: 90,
    maxHp: 90,
    attackMin: 16,
    attackMax: 28,
    reward: 30,
    sprite: "🐍",
    difficulty: "medium",
    aura: "#15803d",
  },
  // Hard Enemies
  {
    id: "e5",
    name: "Señor del Caos",
    title: "El No Muerto Eterno",
    hp: 180,
    maxHp: 180,
    attackMin: 35,
    attackMax: 55,
    reward: 100,
    sprite: "👿",
    difficulty: "hard",
    aura: "#9a3412",
  },
  {
    id: "e9",
    name: "Mago Antiguo",
    title: "Sabio de los Arcanos",
    hp: 160,
    maxHp: 160,
    attackMin: 32,
    attackMax: 50,
    reward: 85,
    sprite: "🧙",
    difficulty: "hard",
    aura: "#1e40af",
  },
  // Boss Enemies (Ultra Difíciles)
  {
    id: "boss1",
    name: "Rey Vampiro",
    title: "Soberano del Reino Nocturno",
    hp: 250,
    maxHp: 250,
    attackMin: 45,
    attackMax: 70,
    reward: 200,
    sprite: "🦇👑",
    difficulty: "hard",
    aura: "#be123c",
    isBoss: true,
  },
  {
    id: "boss2",
    name: "Dragón de Fuego",
    title: "Terror de los Cielos",
    hp: 280,
    maxHp: 280,
    attackMin: 50,
    attackMax: 80,
    reward: 250,
    sprite: "🐉",
    difficulty: "hard",
    aura: "#ea580c",
    isBoss: true,
  },
  {
    id: "boss3",
    name: "Dios del Caos",
    title: "Entidad Primordial",
    hp: 320,
    maxHp: 320,
    attackMin: 55,
    attackMax: 90,
    reward: 300,
    sprite: "👹",
    difficulty: "hard",
    aura: "#7c2d12",
    isBoss: true,
  },
];

export const GAME_MODES: GameModeConfig[] = [
  {
    id: "classic",
    name: "Modo Clásico",
    description: "Derrota a 5 enemigos para ganar. Dificultad progresiva.",
    icon: "⚔️",
    maxEnemies: 5,
    enemyPool: "all",
    startingHp: 120,
    rewardMultiplier: 1,
  },
  {
    id: "survival",
    name: "Supervivencia",
    description: "¡Enemigos infinitos! Sobrevive el máximo tiempo posible.",
    icon: "🛡️",
    enemyPool: "all",
    startingHp: 100,
    rewardMultiplier: 1.5,
  },
  {
    id: "time_attack",
    name: "Contrarreloj",
    description: "Derrota enemigos en 3 minutos. ¡Sé rápido!",
    icon: "⏱️",
    timeLimit: 180,
    enemyPool: "all",
    startingHp: 100,
    rewardMultiplier: 2,
  },
  {
    id: "bosses",
    name: "Batalla de Jefes",
    description: "Enfrenta solo a los 3 jefes legendarios.",
    icon: "👑",
    maxEnemies: 3,
    enemyPool: "bosses",
    startingHp: 150,
    rewardMultiplier: 3,
  },
];

export const PLAYER_INITIAL_STATE = {
  name: "Héroe",
  hp: 120,
  maxHp: 120,
  attackMin: 20,
  attackMax: 35,
  gold: 0,
  level: 1,
};
