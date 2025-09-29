export const GAME_DATA = {
  // Cooldown diario para abrir una fortuna (milisegundos)
  DAILY_COOLDOWN_MS: 24 * 60 * 60 * 1000,

  // Recompensas diarias (día -> recompensa)
  dailyRewards: [
    { day: 1, type: 'fortuneCoin', value: 10 },
    { day: 2, type: 'fortuneCoin', value: 15 },
    { day: 3, type: 'stardust', value: 1 },
    { day: 4, type: 'fortuneCoin', value: 25 },
    { day: 5, type: 'stardust', value: 2 },
    { day: 6, type: 'fortuneCoin', value: 40 },
    { day: 7, type: 'fortuneCoin', value: 100 },
  ],

  // Misiones disponibles para seleccionar diariamente (plantillas)
  allMissions: [
    {
      id: 'open_5',
      text: 'Abre 5 orbes',
      event: 'cookieOpened',
      goal: 5,
      reward: 20,
    },
    {
      id: 'collect_new',
      text: 'Colecciona una fortuna nueva',
      event: 'newFortuneCollected',
      goal: 1,
      reward: 10,
    },
    {
      id: 'find_rare',
      text: 'Encuentra una fortuna rara',
      event: 'fortuneFound',
      condition: 'rare',
      goal: 1,
      reward: 30,
    },
    {
      id: 'earn_coins_100',
      text: 'Gana 100 monedas',
      event: 'coinsEarned',
      goal: 100,
      reward: 50,
    },
  ],

  // Colecciones de fortunas (basadas en fortunes.json)
  fortuneCollections: [
    {
      id: 'starter_pack',
      name: 'Primeras Fortunas',
      fortunes: [1, 2, 3],
      reward: { type: 'fortuneCoin', value: 50 },
    },
    {
      id: 'rare_findings',
      name: 'Hallazgos Raros',
      fortunes: [401, 402],
      reward: { type: 'stardust', value: 5 },
    },
    {
      id: 'legendary_duo',
      name: 'Pareja Legendaria',
      fortunes: [521, 522],
      reward: { type: 'fortuneCoin', value: 500 },
    },
  ],

  // Logros
  achievements: [
    {
      id: 'open_10',
      name: 'Curioso',
      condition: { stat: 'totalCookiesOpened', op: '>=', value: 10 },
      reward: 20,
    },
    {
      id: 'open_100',
      name: 'Coleccionista en práctica',
      condition: { stat: 'totalCookiesOpened', op: '>=', value: 100 },
      reward: 200,
    },
    {
      id: 'collector_10',
      name: 'Recolector',
      condition: { stat: 'collectedFortuneIds', op: '>=', value: 10 },
      reward: 100,
    },
  ],

  // Árbol de talentos: ramas con icono y talentos en posiciones (x,y) para el layout
  talentTree: {
    core: {
      name: 'Núcleo',
      icon: '🌳',
      talents: [
        {
          id: 'starter_bonus',
          name: 'Bono Inicial',
          description: 'Aumenta las monedas iniciales al abrir una fortuna.',
          cost: 5,
          x: 2,
          y: 1,
          unlockCondition: [],
          effect: { type: 'startingBonus', coin: 5, stardust: 0 },
        },
        {
          id: 'coin_boost',
          name: 'Mayor Recompensa',
          description: 'Incrementa ligeramente la recompensa en monedas por fortuna.',
          cost: 15,
          x: 2,
          y: 2,
          unlockCondition: ['starter_bonus'],
          effect: { type: 'coinBonus', value: 0.15 },
        },
      ],
    },
    growth: {
      name: 'Crecimiento',
      icon: '🌱',
      talents: [
        {
          id: 'stardust_plus',
          name: 'Polvo extra',
          description: 'Aumenta la cantidad de polvo estelar obtenido.',
          cost: 20,
          x: 4,
          y: 1,
          unlockCondition: [],
          effect: { type: 'stardustBonus', value: 1 },
        },
        {
          id: 'streak_master',
          name: 'Maestro de rachas',
          description: 'Pequeño bonus por mantener rachas altas.',
          cost: 30,
          x: 4,
          y: 2,
          unlockCondition: ['stardust_plus'],
          effect: { type: 'coinBonus', value: 0.25 },
        },
      ],
    },
    luck: {
      name: 'Suerte',
      icon: '🍀',
      talents: [
        {
          id: 'rare_chance',
          name: 'Ojo de la Fortuna',
          description: 'Aumenta ligeramente la probabilidad de hallar fortunas raras.',
          cost: 25,
          x: 6,
          y: 1,
          unlockCondition: [],
          effect: { type: 'globalRareChance', value: 0.02 },
        },
      ],
    },
  },

  // Mejoras cósmicas
  cosmicUpgrades: [
    {
      id: 'essence_bonus_1',
      name: 'Bono de Esencia I',
      description: 'Aumenta la cantidad de Esencia Cósmica ganada al ascender.',
      cost: 2,
      x: 2,
      y: 1,
      unlockCondition: [],
      effect: { type: 'cosmicEssenceBonus', value: 0.05 },
    },
    {
      id: 'starting_pack_upgrade',
      name: 'Pack Inicial Mejorado',
      description: 'Incrementa las monedas y el polvo al comenzar tras ascender.',
      cost: 4,
      x: 4,
      y: 1,
      unlockCondition: ['essence_bonus_1'],
      effect: { type: 'startingBonus', coin: 20, stardust: 5 },
    },
    {
      id: 'global_coin_boost',
      name: 'Economía Cósmica',
      description: 'Aumenta ligeramente todas las monedas ganadas.',
      cost: 6,
      x: 6,
      y: 1,
      unlockCondition: ['starting_pack_upgrade'],
      effect: { type: 'globalCoinBonus', value: 0.1 },
    },
  ],

  // Tienda: skins y temas
  shopItems: [
    {
      id: 'skin_nebula',
      name: 'Orbe Nebuloso',
      price: 200,
      className: 'skin-nebula',
      description: 'Un diseño brillante con tonos nebulares.',
    },
    {
      id: 'skin_gold',
      name: 'Orbe Dorado',
      price: 500,
      className: 'skin-gold',
      description: 'Elegante orbe con acabado dorado.',
    },
  ],
  shopThemes: [
    {
      id: 'theme_night',
      name: 'Noche Estelar',
      price: 100,
      className: 'theme-night',
      description: 'Fondo oscuro con estrellas parpadeantes.',
    },
    {
      id: 'theme_sunset',
      name: 'Atardecer',
      price: 100,
      className: 'theme-sunset',
      description: 'Paleta cálida y relajante.',
    },
  ],
};
