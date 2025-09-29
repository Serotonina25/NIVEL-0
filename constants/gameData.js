// Datos mínimos del juego para que las funciones del store tengan referencia.
// Esto evita errores cuando GAME_DATA se consulta en runtime o en tests.
// Expande estas estructuras con tus datos reales (misiones, talentos, colecciones, etc.)
export const GAME_DATA = {
  // Cooldown diario para abrir una fortuna (milisegundos)
  DAILY_COOLDOWN_MS: 24 * 60 * 60 * 1000,

  // Estructuras que el store consulta; las dejamos vacías pero bien tipadas
  cosmicUpgrades: [],

  // El árbol de talentos puede tener varias ramas; cada rama tiene `talents: [{ id, cost, unlockCondition, effect, ... }]`
  talentTree: {},

  // Todas las misiones disponibles para selección diaria
  allMissions: [],

  // Colecciones de fortunas (cada una: { id, name, fortunes: [...], reward: { type, value } })
  fortuneCollections: [],

  // Logros: { id, name, condition: { stat, op, value }, reward }
  achievements: [],

  // Recompensas diarias (usado por checkDailyReward)
  dailyRewards: [
    { day: 1, type: 'fortuneCoin', value: 10 },
    { day: 2, type: 'fortuneCoin', value: 15 },
    { day: 3, type: 'stardust', value: 1 },
    { day: 4, type: 'fortuneCoin', value: 25 },
    { day: 5, type: 'stardust', value: 2 },
    { day: 6, type: 'fortuneCoin', value: 40 },
    { day: 7, type: 'fortuneCoin', value: 100 },
  ],

  // Items de tienda y temas (mínimos)
  shopItems: [],
  shopThemes: [],

  // Utilidades/valores por defecto que puedan servir más adelante
  // (añade aquí cualquier dato extra que uses en componentes)
};