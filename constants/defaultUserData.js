// Estado inicial mínimo del usuario usado por los tests y la app.
// Contiene los campos que userStore espera por defecto.
// Puedes expandirlo más adelante con valores más ricos si quieres.
export const defaultUserData = {
  fortuneCoin: 0,
  stardust: 0,
  dailyStreak: 0,
  lastOpenedDate: null,
  collectedFortuneIds: [],
  unlockedTalents: [],
  unlockedCosmicUpgrades: [],
  unlockedAchievements: [],
  totalCookiesOpened: 0,
  maxStreak: 0,
  hasFoundRare: false,
  hasFoundLegendary: false,
  activeBackground: 'none',
  purchasedItems: [],
  completedCollections: [],
  ascensionLevel: 0,
  cosmicEssence: 0,
  equippedSkin: null,
  equippedTheme: null,
  displayName: 'Invitado',
  // Estructura para misiones diarias (inicialmente vacía)
  dailyMissions: {
    date: null,
    missions: [],
    progress: {},
    claimed: {},
  },
  // Login / recompensa diaria
  lastLoginDate: null,
  loginStreak: 0,
};