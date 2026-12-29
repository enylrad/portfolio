// English copy and language metadata for dperez.dev/luya.
// Spanish copy lives directly in luya/index.html (primary source).

export const meta = {
  es: {
    title: 'Trivial: La Última y Apago (LuYa) · David Pérez Salort',
    description:
      'Trivia de videojuegos 100 % offline construida con Kotlin Multiplatform y Compose Multiplatform para Android e iOS. Disponible en Google Play.',
  },
  en: {
    title: 'Trivial: La Última y Apago (LuYa) · David Pérez Salort',
    description:
      '100% offline video game trivia built with Kotlin Multiplatform and Compose Multiplatform for Android and iOS. Available on Google Play.',
  },
};

export const en = {
  skip: 'Skip to content',
  langLabel: 'Cambiar a español',
  'nav.backLabel': 'Back to dperez.dev',
  'nav.label': 'LuYa navigation',
  'nav.features': 'Features',
  'nav.screenshots': 'Screenshots',
  'nav.architecture': 'Architecture',
  'nav.roadmap': 'Roadmap',

  'hero.iconAlt': 'Trivial: La Última y Apago app icon',
  'hero.badge': 'v3.5.1 · On Google Play · Coming soon to iPhone and iPad',
  'hero.desc':
    '100% offline video game trivia built with Kotlin Multiplatform and Compose Multiplatform for Android and iOS. A ground-up rewrite of my original 2016 Android app.',
  'hero.tagOffline': '100% Offline-first',
  'hero.ctaPlay': 'Get it on Google Play',
  'hero.ctaRoadmap': 'See what I am working on',
  'hero.trailerCta': 'Watch the trailer',
  'hero.trailerTitle': 'Trivial: La Última y Apago trailer',

  'stats.questions': 'ES/EN questions',
  'stats.styles': 'Visual styles',
  'stats.players': 'Players',

  'features.kicker': 'Features',
  'features.title': 'Built to play anywhere, without relying on an internet connection.',
  'features.lead':
    'Two distinct game modes, customizable retro visuals, and original synthesized audio crafted for the game.',
  'features.classic.title': 'Classic Trivial Mode',
  'features.classic.desc':
    '30-tile pixel art hexagonal circuit with 6 genre cartridges (RPG, Action, Shooters, Strategy, Sports, and Retro/Indie), animated 1–6 die, and a Final Boss question in 5-life Solo mode. Difficulty follows the stakes: cartridges and the Final Boss ask more of you than regular tiles. 3 right answers in a row bring the BONUS: pick a station you still need and play for its cartridge.',
  'features.challenge.title': '60s Arcade Challenge',
  'features.challenge.desc':
    '60-second countdown with +6s on right answers, -8s and -150 pts on misses, streak tiers up to 2000 pts, urgent <15s pulse, and crisp tactile feedback.',
  'features.styles.title': '6 visual styles + Light/Dark',
  'features.styles.desc':
    'Switch anytime between 8-Bit, Arcade, Chaos, Retro LCD, Neon, and Modern, paired with System, Light, or Dark themes.',
  'features.audio.title': 'Original audio & haptics',
  'features.audio.desc':
    '12 retro SFX and 10 original looping synth tracks with 500ms crossfades between the board and categories, plus Android HD haptics and iOS Taptic Engine.',
  'features.catalog.title': 'Bilingual offline bank + OTA sync',
  'features.catalog.desc':
    'Over 900 questions in Spanish and in English stored in Room KMP with ask-history tracking: 300 come with the app and the rest arrive via Firestore REST API with zero extra SDKs.',
  'features.playGames.title': 'Google Play Games Services v2',
  'features.playGames.desc':
    '4 global leaderboards, 10 synced achievements with automatic backfill on sign-in, 12 profile stats, and per-category mastery tracking.',
  'features.multiplayer.title': 'Local multiplayer, no internet',
  'features.multiplayer.desc':
    'Matches for 2–4 players sharing one phone or, on Android, with a phone each over Bluetooth and Wi-Fi, fully offline and with automatic reconnection. Steals for whoever needs the cartridge, a head start cartridge, and rematches without leaving the room.',
  'features.adaptive.title': 'Landscape, tablets and foldables',
  'features.adaptive.desc':
    'Every screen lays itself out for the space it has, around a foldable’s hinge too: the pieces travel to their new place without losing the match, and the buttons sit on the side of your dominant hand.',

  'shots.kicker': 'Screenshots',
  'shots.title': 'One game, multiple visual identities.',
  'shots.lead':
    'Tap any screenshot, portrait or landscape, to inspect it up close. Filter between 8-Bit Light and Neon Dark styles.',
  'shots.filterLabel': 'Filter screenshots by theme',
  'shots.filterAll': 'All (12)',
  'shots.filterLight': 'Light · 8-Bit',
  'shots.filterDark': 'Dark · Neon',
  'shots.homeLight': 'Home · 8-Bit Light',
  'shots.boardLight': 'Classic Board · 8-Bit Light',
  'shots.multiplayerLight': 'Multiplayer · 8-Bit Light',
  'shots.settingsLight': 'Settings & Audio · 8-Bit Light',
  'shots.homeDark': 'Home · Neon Dark',
  'shots.challengeDark': '60s Challenge · Neon Dark',
  'shots.roomDark': 'Local room · Neon Dark',
  'shots.statsDark': 'Stats & Achievements · Neon Dark',
  'shots.homeLandscapeLight': 'Home in landscape · 8-Bit Light',
  'shots.multiplayerLandscapeLight': 'Multiplayer in landscape · 8-Bit Light',
  'shots.questionLandscapeDark': 'Question in landscape · Neon Dark',
  'shots.challengeLandscapeDark': '60s Challenge in landscape · Neon Dark',
  'shots.lightboxLabel': 'Expanded screenshot view',
  'shots.close': 'Close expanded view',

  'arch.kicker': 'Architecture & engineering',
  'arch.title': 'Private repository, public engineering decisions.',
  'arch.lead':
    'Even though LuYa’s repository is private, the architecture applies the same production standards: strict layer boundaries, tested cross-platform logic, and automation.',
  'arch.treeLabel': 'KMP module structure',
  'arch.p1':
    'Pure Kotlin game engine (core:game) with zero UI or platform dependencies, covered by deterministic unit tests.',
  'arch.p2':
    'Custom domain-agnostic design system (core:designsystem) without Material 3, enabling hot switching across 6 visual styles.',
  'arch.p3':
    'Automated EN/ES localization key-parity tests (LocalizationTest) alongside ktlint and Android Lint.',
  'arch.p4':
    'Private /admin web console on Firebase Hosting with Google sign-in to author, validate, batch-import bilingual questions, and publish OTA updates.',
  'arch.p5':
    'The rooms between nearby phones started as a module of the game and are now an open-source KMP library of my own, published on Maven Central:',

  'roadmap.kicker': 'What I am working on',
  'roadmap.title': 'Active roadmap.',
  'roadmap.lead':
    'LuYa is actively evolving. Here is what is currently in progress and planned next.',
  'roadmap.statusActive': 'In progress',
  'roadmap.statusNext': 'Up next',
  'roadmap.statusPlanned': 'Planned',
  'roadmap.v36.title': 'Question quality',
  'roadmap.v36.p1':
    'Per-question success rate in /admin to spot the ones that do not match their difficulty.',
  'roadmap.v36.p2': 'Reporting badly made questions without interrupting the match.',
  'roadmap.v37.title': 'Community submissions & cloud restore',
  'roadmap.v37.desc':
    'Moderated question submissions from players, plus progress and achievement restore on reinstall via Google Play Games Services.',
  'roadmap.monetization.title': 'Non-intrusive ads & one-time ad-free upgrade',
  'roadmap.monetization.desc':
    'Respectful monetization paired with a single one-time in-app purchase to remove ads permanently.',
  'roadmap.ios.title': 'Arrival on iPhone and iPad, and Game Center',
  'roadmap.ios.desc':
    'On its way to the App Store, with its leaderboards and achievements in Game Center behind the same KMP GameServicesClient interface that Google Play Games already uses.',
  'roadmap.backPortfolio': 'Back to dperez.dev',

  'footer.website': 'Game website',
  'footer.privacy': 'Privacy Policy',
  'footer.contact': 'Contact',
  'footer.portfolio': 'Portfolio',

  'theme.toLight': 'Switch to light theme',
  'theme.toDark': 'Switch to dark theme',
};

// Dynamic strings used only by JS (not present in HTML).
export const esExtra = {
  'hero.trailerTitle': 'Tráiler de Trivial: La Última y Apago',
  'theme.toLight': 'Cambiar a tema claro',
  'theme.toDark': 'Cambiar a tema oscuro',
};
