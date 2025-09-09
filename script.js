// Game state management for The Decision
let gameState = {
  playerName: '',
  totalPoints: 0,
  unlockedChapters: 1,
  currentChapter: null,
  currentStage: 0,
  moralityScore: 50, // 0-100 scale, 50 is neutral
  completedChapters: [],
  completedStages: 0,
  isFirstTime: true,
  userId: null,
  lastPlayTime: null,
  stats: {
    goodChoices: 0,
    badChoices: 0,
    neutralChoices: 0,
    chaptersCompleted: 0,
    totalStages: 300
  },
  achievements: [],
  decisionHistory: [],
  personalityProfile: {
    truthfulness: 0,
    empathy: 0,
    justice: 0,
    pragmatism: 0,
    integrity: 0,
    diplomacy: 0,
    wisdom: 0
  },
  settings: {
    soundEnabled: true,
    musicEnabled: true,
    soundVolume: 0.7,
    musicVolume: 0.3,
    difficulty: 'normal'
  }
};

// Global leaderboard storage for all players
function getGlobalLeaderboard() {
  const allPlayers = localStorage.getItem('globalLeaderboard');
  return allPlayers ? JSON.parse(allPlayers) : [];
}

function updateGlobalLeaderboard() {
  if (!gameState.playerName) return;
  
  let leaderboard = getGlobalLeaderboard();
  
  // Find if player already exists
  const existingPlayerIndex = leaderboard.findIndex(player => player.name === gameState.playerName);
  
  const playerData = {
    name: gameState.playerName,
    totalPoints: gameState.totalPoints,
    completedStages: gameState.completedStages,
    unlockedChapters: gameState.unlockedChapters,
    moralityScore: gameState.moralityScore,
    lastPlayTime: new Date().toISOString(),
    stats: { ...gameState.stats },
    achievements: [...gameState.achievements],
    personalityProfile: { ...gameState.personalityProfile }
  };
  
  if (existingPlayerIndex >= 0) {
    // Update existing player
    leaderboard[existingPlayerIndex] = playerData;
  } else {
    // Add new player
    leaderboard.push(playerData);
  }
  
  // Sort by total points (descending)
  leaderboard.sort((a, b) => b.totalPoints - a.totalPoints);
  
  // Save back to localStorage
  localStorage.setItem('globalLeaderboard', JSON.stringify(leaderboard));
}

// Audio context and sound effects
class AudioManager {
  constructor() {
    this.audioContext = null;
    this.backgroundMusic = null;
    this.soundEffects = {};
    this.initialized = false;
  }

  async initialize() {
    if (this.initialized) return;

    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      await this.createSoundEffects();
      this.initialized = true;
      console.log('Audio system initialized');
    } catch (error) {
      console.log('Audio initialization failed:', error);
    }
  }

  async createSoundEffects() {
    // Create procedural sound effects using Web Audio API
    this.soundEffects = {
      choice: this.createTone(220, 0.1, 'sine'),
      goodChoice: this.createTone(440, 0.2, 'sine'),
      badChoice: this.createTone(160, 0.2, 'sawtooth'),
      achievement: this.createChord([440, 554, 659], 0.5),
      chapterComplete: this.createChord([330, 415, 523], 0.8),
      buttonHover: this.createTone(880, 0.05, 'sine'),
      buttonClick: this.createTone(660, 0.1, 'sine'),
      coinSound: this.createChord([523, 659, 784], 0.3),
      newChapter: this.createTone(523, 0.3, 'triangle')
    };
  }

  createTone(frequency, duration, type = 'sine') {
    return () => {
      if (!this.audioContext || !gameState.settings.soundEnabled) return;

      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
      oscillator.type = type;

      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(gameState.settings.soundVolume * 0.1, this.audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);

      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration);
    };
  }

  createChord(frequencies, duration) {
    return () => {
      if (!this.audioContext || !gameState.settings.soundEnabled) return;

      frequencies.forEach((freq, index) => {
        setTimeout(() => {
          const oscillator = this.audioContext.createOscillator();
          const gainNode = this.audioContext.createGain();

          oscillator.connect(gainNode);
          gainNode.connect(this.audioContext.destination);

          oscillator.frequency.setValueAtTime(freq, this.audioContext.currentTime);
          oscillator.type = 'sine';

          gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
          gainNode.gain.linearRampToValueAtTime(gameState.settings.soundVolume * 0.05, this.audioContext.currentTime + 0.01);
          gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);

          oscillator.start(this.audioContext.currentTime);
          oscillator.stop(this.audioContext.currentTime + duration);
        }, index * 100);
      });
    };
  }

  playSound(soundName) {
    if (this.soundEffects[soundName] && gameState.settings.soundEnabled) {
      this.soundEffects[soundName]();
    }
  }

  async startBackgroundMusic() {
    if (!this.audioContext || !gameState.settings.musicEnabled) return;

    // Create ambient background music using oscillators
    this.createAmbientMusic();
  }

  createAmbientMusic() {
    if (!this.audioContext || this.backgroundMusic) return;

    const frequencies = [110, 146.83, 220, 293.66]; // A2, D3, A3, D4
    const oscillators = [];
    const gainNodes = [];

    frequencies.forEach((freq, index) => {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      const filterNode = this.audioContext.createBiquadFilter();

      oscillator.connect(filterNode);
      filterNode.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.setValueAtTime(freq, this.audioContext.currentTime);
      oscillator.type = 'sine';

      filterNode.type = 'lowpass';
      filterNode.frequency.setValueAtTime(800, this.audioContext.currentTime);

      const baseVolume = gameState.settings.musicVolume * 0.02;
      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(baseVolume, this.audioContext.currentTime + 2);

      // Add subtle modulation
      const lfo = this.audioContext.createOscillator();
      const lfoGain = this.audioContext.createGain();
      lfo.connect(lfoGain);
      lfoGain.connect(gainNode.gain);

      lfo.frequency.setValueAtTime(0.1 + index * 0.05, this.audioContext.currentTime);
      lfo.type = 'sine';
      lfoGain.gain.setValueAtTime(baseVolume * 0.3, this.audioContext.currentTime);

      oscillator.start();
      lfo.start();

      oscillators.push(oscillator);
      gainNodes.push(gainNode);
    });

    this.backgroundMusic = { oscillators, gainNodes };
  }

  stopBackgroundMusic() {
    if (this.backgroundMusic) {
      this.backgroundMusic.oscillators.forEach(osc => {
        try { osc.stop(); } catch (e) {}
      });
      this.backgroundMusic = null;
    }
  }

  updateMusicVolume() {
    if (this.backgroundMusic) {
      this.backgroundMusic.gainNodes.forEach(gainNode => {
        gainNode.gain.setValueAtTime(gameState.settings.musicVolume * 0.02, this.audioContext.currentTime);
      });
    }
  }
}

const audioManager = new AudioManager();

// Initialize game on page load
document.addEventListener('DOMContentLoaded', function() {
  try {
    console.log('Initializing game...');
    console.log('Document ready state:', document.readyState);
    console.log('Body element:', document.body);

    // Force white background immediately
    document.body.style.background = 'white';
    document.body.style.color = '#333';
    document.body.style.fontFamily = 'Arial, sans-serif';
    document.body.style.padding = '20px';
    document.body.style.minHeight = '100vh';

    // Load game data safely first
    try {
      loadGameData();
      console.log('Game data loaded successfully');
    } catch (dataError) {
      console.log('Error loading game data, using defaults:', dataError);
      resetGameStateToDefaults();
    }

    // Hide all screens first
    document.querySelectorAll('.screen').forEach(screen => {
      screen.classList.add('hidden');
      screen.style.display = 'none';
    });

    // Update last play time
    gameState.lastPlayTime = new Date().toISOString();
    saveGameData();

    // Determine and show the appropriate screen immediately
    if (gameState.playerName && gameState.playerName.trim() !== '') {
      // Welcome back existing player
      const welcomeBackName = document.getElementById('welcome-back-player-name');
      if (welcomeBackName) {
        welcomeBackName.textContent = gameState.playerName;
      }
      showScreen('welcome-back-screen');
    } else {
      // Show welcome screen for new players only
      showScreen('welcome-screen');
    }

    // Initialize audio on first user interaction
    document.addEventListener('click', initializeAudio, { once: true });
    document.addEventListener('keydown', initializeAudio, { once: true });

    console.log('Game initialization completed');
    
    // Hide loading overlay after initialization
    setTimeout(() => {
      const loadingOverlay = document.getElementById('loading-overlay');
      if (loadingOverlay) {
        loadingOverlay.classList.add('fade-out');
        setTimeout(() => {
          loadingOverlay.style.display = 'none';
        }, 500);
        console.log('Loading overlay hidden');
      }
    }, 800);
  } catch (error) {
    console.error('Critical error during game initialization:', error);

    // Emergency fallback - ensure welcome screen is shown
    setTimeout(() => {
      // Hide loading overlay
      const loadingOverlay = document.getElementById('loading-overlay');
      if (loadingOverlay) {
        loadingOverlay.style.display = 'none';
        console.log('Emergency: Loading overlay hidden');
      }
      
      document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.add('hidden');
      });
      const welcomeScreen = document.getElementById('welcome-screen');
      if (welcomeScreen) {
        welcomeScreen.classList.remove('hidden');
        console.log('Emergency fallback: welcome screen shown');
      }
    }, 100);
  }
});

async function initializeAudio() {
  await audioManager.initialize();
  if (gameState.settings.musicEnabled) {
    audioManager.startBackgroundMusic();
  }
}

// Screen management functions
function showScreen(screenId) {
  try {
    console.log('Attempting to show screen:', screenId);

    // Hide loading overlay if still visible
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay && loadingOverlay.style.display !== 'none') {
      loadingOverlay.classList.add('fade-out');
      setTimeout(() => {
        loadingOverlay.style.display = 'none';
      }, 300);
      console.log('Loading overlay hidden by showScreen');
    }

    // Get the target screen first to make sure it exists
    const targetScreen = document.getElementById(screenId);
    if (!targetScreen) {
      console.error('Screen element not found in DOM:', screenId);
      return false;
    }

    // Get all screens
    const allScreens = document.querySelectorAll('.screen');
    console.log('Found', allScreens.length, 'screens total');

    // Hide all screens first
    allScreens.forEach(screen => {
      screen.classList.add('hidden');
      screen.style.display = 'none';
    });

    // Show the requested screen with immediate styling
    targetScreen.classList.remove('hidden');
    targetScreen.style.display = 'flex';
    targetScreen.style.background = 'white';
    targetScreen.style.color = '#333';
    targetScreen.style.minHeight = '100vh';
    targetScreen.style.visibility = 'visible';
    targetScreen.style.opacity = '1';
    targetScreen.style.position = 'relative';
    targetScreen.style.zIndex = '1';

    // Force layout recalculation
    targetScreen.offsetHeight;

    console.log('Successfully displayed screen:', screenId);
    return true;

  } catch (error) {
    console.error('Critical error in showScreen:', error);
    // Emergency fallback - force show welcome screen
    const emergencyScreen = document.getElementById('welcome-screen');
    if (emergencyScreen && screenId !== 'welcome-screen') {
      emergencyScreen.style.display = 'flex';
      emergencyScreen.style.background = 'white';
      emergencyScreen.style.color = '#333';
      emergencyScreen.classList.remove('hidden');
    }
    return false;
  }
}

function showUsernameInput() {
  showScreen('username-screen');
}

function startGameFromWelcome() {
  const nameInput = document.getElementById('username-input');
  const playerName = nameInput.value.trim();

  if (!playerName) {
    alert('Please enter your name to continue!');
    return;
  }

  gameState.playerName = playerName;
  gameState.isFirstTime = true;

  // Only give starter points for truly new players (no saved data)
  const savedData = localStorage.getItem('moralityGameSave');
  if (!savedData || gameState.totalPoints === 0) {
    gameState.totalPoints = 10;
  }

  saveGameData();

  // Show user welcome screen with player name
  const welcomePlayerName = document.getElementById('welcome-player-name');
  if (welcomePlayerName) {
    welcomePlayerName.textContent = playerName;
  }

  showScreen('user-welcome-screen');
}

function startGame() {
  const nameInput = document.getElementById('username-input');
  const playerName = nameInput.value.trim();

  if (!playerName) {
    alert('Please enter your name to continue!');
    return;
  }

  gameState.playerName = playerName;

  // Only give starter points for truly new players (no saved data)
  const savedData = localStorage.getItem('moralityGameSave');
  if (!savedData || gameState.totalPoints === 0) {
    gameState.totalPoints = 10;
  }

  saveGameData();
  updatePlayerInfo();
  showScreen('main-menu');
}

function updatePlayerInfo() {
  const playerNameEl = document.getElementById('player-name');
  const totalPointsEl = document.getElementById('total-points');
  const unlockedChaptersEl = document.getElementById('unlocked-chapters');
  const completedStagesEl = document.getElementById('completed-stages');

  if (playerNameEl) playerNameEl.textContent = gameState.playerName;
  if (totalPointsEl) totalPointsEl.textContent = gameState.totalPoints;
  if (unlockedChaptersEl) unlockedChaptersEl.textContent = gameState.unlockedChapters;
  if (completedStagesEl) completedStagesEl.textContent = gameState.completedStages;
}

function goToMenu() {
  updatePlayerInfo();
  showScreen('main-menu');
}

function goToChapters() {
  console.log('goToChapters() called');
  renderChapters();
  showScreen('chapters-screen');
}

function renderChapters() {
  console.log('renderChapters() called');
  const chaptersGrid = document.getElementById('chapters-grid');
  if (!chaptersGrid) {
    console.error('chapters-grid element not found');
    return;
  }

  chaptersGrid.innerHTML = '';

  // Check if gameData exists
  if (typeof gameData === 'undefined' || !gameData.chapters) {
    console.error('gameData not loaded or chapters not found');
    chaptersGrid.innerHTML = '<p>Error: Game data not loaded. Please refresh the page.</p>';
    return;
  }

  gameData.chapters.forEach((chapter, index) => {
    const chapterCard = document.createElement('div');
    chapterCard.className = 'chapter-card';

    const chapterNumber = index + 1;
    const isUnlocked = chapterNumber <= gameState.unlockedChapters;

    if (!isUnlocked) {
      chapterCard.classList.add('locked');
    }

    chapterCard.innerHTML = `
      <h4>${chapter.title}</h4>
      <p>Stages: ${chapter.stages ? chapter.stages.length : 30}</p>
      <p>${isUnlocked ? 'Available' : 'Locked'}</p>
    `;

    if (isUnlocked) {
      chapterCard.addEventListener('click', () => {
        console.log('Chapter clicked:', chapterNumber);
        startChapter(chapterNumber);
      });
    }

    chaptersGrid.appendChild(chapterCard);
  });

  console.log('Chapters rendered successfully');
}

function startChapter(chapterNumber) {
  console.log('startChapter() called with:', chapterNumber);

  // Check if chapter is unlocked
  if (chapterNumber > gameState.unlockedChapters) {
    alert('This chapter is locked! Complete previous chapters to unlock it.');
    return;
  }

  // Check if gameData exists
  if (typeof gameData === 'undefined' || !gameData.chapters) {
    console.error('gameData not loaded');
    alert('Error: Game data not loaded. Please refresh the page.');
    return;
  }

  // Set current chapter
  gameState.currentChapter = chapterNumber;

  const chapter = gameData.chapters[chapterNumber - 1];
  if (!chapter) {
    console.error('Chapter not found:', chapterNumber);
    alert('Error: Chapter not found.');
    return;
  }

  console.log('Opening levels for chapter:', chapter.title);

  // Save state
  saveGameData();

  // Show level selection screen
  showLevelsScreen(chapterNumber);
}

function showLevelsScreen(chapterNumber) {
  console.log('showLevelsScreen() called with:', chapterNumber);

  const chapter = gameData.chapters[chapterNumber - 1];
  if (!chapter) {
    console.error('Chapter not found:', chapterNumber);
    return;
  }

  // Update chapter title
  const chapterTitle = document.getElementById('chapter-title');
  if (chapterTitle) {
    chapterTitle.textContent = `${chapter.title} - Select Level`;
  }

  // Render levels grid
  renderLevels(chapterNumber);

  // Show levels screen
  showScreen('levels-screen');
}

function renderLevels(chapterNumber) {
  console.log('renderLevels() called with:', chapterNumber);
  const levelsGrid = document.getElementById('levels-grid');
  if (!levelsGrid) {
    console.error('levels-grid element not found');
    return;
  }

  levelsGrid.innerHTML = '';

  const chapter = gameData.chapters[chapterNumber - 1];
  if (!chapter || !chapter.stages) {
    console.error('Chapter or stages not found');
    return;
  }

  // Create level cards for all 30 stages
  for (let i = 0; i < 30; i++) {
    const levelCard = document.createElement('div');
    levelCard.className = 'level-card';

    const levelNumber = i + 1;
    const isCompleted = gameState.completedStages > ((chapterNumber - 1) * 30 + i);
    const isUnlocked = i === 0 || isCompleted || gameState.completedStages >= ((chapterNumber - 1) * 30 + i);

    if (!isUnlocked) {
      levelCard.classList.add('locked');
    } else if (isCompleted) {
      levelCard.classList.add('completed');
    }

    levelCard.innerHTML = `
      <div class="level-number">${levelNumber}</div>
      <div class="level-status">${isCompleted ? 'Completed' : isUnlocked ? 'Available' : 'Locked'}</div>
    `;

    if (isUnlocked) {
      levelCard.addEventListener('click', () => {
        console.log('Level clicked:', levelNumber);
        startLevel(chapterNumber, i);
      });
    }

    levelsGrid.appendChild(levelCard);
  }

  console.log('Levels rendered successfully');
}

function startLevel(chapterNumber, stageIndex) {
  console.log('startLevel() called with:', chapterNumber, stageIndex);

  // Set current chapter and stage
  gameState.currentChapter = chapterNumber;
  gameState.currentStage = stageIndex;

  // Save state
  saveGameData();

  // Start the specific stage
  loadCurrentStage();
}

function loadCurrentStage() {
  console.log('loadCurrentStage() called');

  if (!gameState.currentChapter || typeof gameData === 'undefined') {
    console.error('No current chapter or gameData not loaded');
    goToChapters();
    return;
  }

  const chapter = gameData.chapters[gameState.currentChapter - 1];
  if (!chapter || !chapter.stages) {
    console.error('Chapter or stages not found');
    goToChapters();
    return;
  }

  const stage = chapter.stages[gameState.currentStage];
  if (!stage) {
    console.error('Stage not found');
    // Chapter completed
    completeChapter();
    return;
  }

  console.log('Loading stage:', gameState.currentStage + 1);

  // Update stage display - Updated for new data structure
  const stageCharacterName = document.getElementById('stage-character-name');
  const currentStageEl = document.getElementById('current-stage');
  const totalStagesEl = document.getElementById('total-stages');
  const stageMessage = document.getElementById('stage-message');
  const choicesContainer = document.getElementById('choices-container');

  if (stageCharacterName) stageCharacterName.textContent = stage.title || 'Moral Dilemma';
  if (currentStageEl) currentStageEl.textContent = gameState.currentStage + 1;
  if (totalStagesEl) totalStagesEl.textContent = chapter.stages.length;
  if (stageMessage) stageMessage.textContent = stage.scenario || 'A moral dilemma awaits...';

  // Clear and populate choices - Updated for new structure
  if (choicesContainer) {
    choicesContainer.innerHTML = '';

    const choices = stage.choices || [];
    choices.forEach((choice, index) => {
      const choiceBtn = document.createElement('button');
      choiceBtn.className = 'choice-btn';
      choiceBtn.textContent = choice; // Direct string choices now
      choiceBtn.addEventListener('click', () => makeChoice(index));
      choicesContainer.appendChild(choiceBtn);
    });
  }

  // Update morality bar
  updateMoralityBar();

  // Show stage screen
  showScreen('stage-screen');
}

function makeChoice(choiceIndex) {
  console.log('makeChoice() called with index:', choiceIndex);

  if (!gameState.currentChapter || typeof gameData === 'undefined') {
    console.error('No current chapter or gameData not loaded');
    return;
  }

  const chapter = gameData.chapters[gameState.currentChapter - 1];
  if (!chapter || !chapter.stages) {
    console.error('Chapter or stages not found');
    return;
  }

  const stage = chapter.stages[gameState.currentStage];
  if (!stage || !stage.choices) {
    console.error('Stage or choices not found');
    return;
  }

  const choice = stage.choices[choiceIndex];
  if (!choice) {
    console.error('Choice not found');
    return;
  }

  // Calculate points and morality impact based on choice index
  // Choice 0: Usually moral/good (+3 points, +20 morality)
  // Choice 1: Balanced (+1 point, +5 morality)
  // Choice 2: Pragmatic (-1 point, -10 morality)
  // Choice 3: Problematic (-2 points, -15 morality)
  let points = 0;
  let moralityChange = 0;
  let feedback = '';

  switch (choiceIndex) {
    case 0:
      points = 3;
      moralityChange = 20;
      feedback = 'Your moral choice has positive consequences.';
      gameState.stats.goodChoices++;
      break;
    case 1:
      points = 1;
      moralityChange = 5;
      feedback = 'Your balanced approach finds middle ground.';
      gameState.stats.neutralChoices++;
      break;
    case 2:
      points = -1;
      moralityChange = -10;
      feedback = 'Your pragmatic choice has mixed results.';
      gameState.stats.neutralChoices++;
      break;
    case 3:
      points = -2;
      moralityChange = -15;
      feedback = 'Your choice has concerning consequences.';
      gameState.stats.badChoices++;
      break;
  }

  // Update game state
  gameState.totalPoints += points;
  gameState.moralityScore = Math.max(0, Math.min(100, gameState.moralityScore + moralityChange));
  gameState.completedStages++;

  // Save decision history
  gameState.decisionHistory.push({
    chapter: gameState.currentChapter,
    stage: gameState.currentStage + 1,
    choice: choice,
    choiceIndex: choiceIndex,
    points: points,
    moralityChange: moralityChange,
    timestamp: new Date().toISOString()
  });

  // Play sound effect
  if (points > 0) {
    audioManager.playSound('goodChoice');
  } else if (points < 0) {
    audioManager.playSound('badChoice');
  } else {
    audioManager.playSound('choice');
  }

  // Check for chapter completion
  if (gameState.currentStage >= 29) { // 30 stages per chapter (0-29)
    if (!gameState.completedChapters.includes(gameState.currentChapter)) {
      gameState.completedChapters.push(gameState.currentChapter);
      gameState.stats.chaptersCompleted = gameState.completedChapters.length;
      
      // Unlock next chapter
      if (gameState.currentChapter < 10) {
        gameState.unlockedChapters = Math.max(gameState.unlockedChapters, gameState.currentChapter + 1);
      }
    }
  }

  // Save game data and update leaderboard
  saveGameData();
  updateGlobalLeaderboard();

  // Show results
  showStageResult(points, feedback);
}

function showStageResult(points, feedback) {
  // Update stage result screen
  const earnedPointsEl = document.getElementById('earned-points');
  const moralityFeedbackEl = document.getElementById('morality-feedback');

  if (earnedPointsEl) earnedPointsEl.textContent = points;
  if (moralityFeedbackEl) moralityFeedbackEl.textContent = feedback;

  // Update morality bar
  updateMoralityBar();

  // Show result screen
  showScreen('after-stage-screen');
}

function updateMoralityBar() {
  const barFill = document.getElementById('bar-fill');
  if (barFill) {
    barFill.style.width = gameState.moralityScore + '%';
  }
}

function continueToNextStage() {
  // Check if chapter is complete
  if (gameState.currentStage >= 29) { // 30 stages per chapter (0-29)
    completeChapter();
    return;
  }

  // Move to next stage
  gameState.currentStage++;
  saveGameData();
  loadCurrentStage();
}

function replayCurrentStage() {
  loadCurrentStage();
}

function completeChapter() {
  const chapterPointsEl = document.getElementById('chapter-points');
  const unlockMessageEl = document.getElementById('unlock-message');

  // Calculate chapter bonus points
  const chapterBonus = 50;
  gameState.totalPoints += chapterBonus;

  if (chapterPointsEl) chapterPointsEl.textContent = chapterBonus;

  let unlockMessage = 'Chapter completed successfully!';
  if (gameState.currentChapter < 10) {
    unlockMessage += ` Chapter ${gameState.currentChapter + 1} is now unlocked!`;
  } else {
    unlockMessage += ' Congratulations! You have completed all chapters!';
  }

  if (unlockMessageEl) unlockMessageEl.textContent = unlockMessage;

  // Play completion sound
  audioManager.playSound('chapterComplete');

  // Save and update leaderboard
  saveGameData();
  updateGlobalLeaderboard();

  showScreen('chapter-complete-screen');
}

// Leaderboard functions - Fixed to show all players
function showLeaderboard() {
  const leaderboardList = document.getElementById('leaderboard-list');
  const userRankDisplay = document.getElementById('user-rank-display');

  if (!leaderboardList) {
    console.error('Leaderboard elements not found');
    return;
  }

  // Get all players from global leaderboard
  const allPlayers = getGlobalLeaderboard();
  
  if (allPlayers.length === 0) {
    leaderboardList.innerHTML = '<div class="loading-message">No players yet. Be the first!</div>';
    if (userRankDisplay) userRankDisplay.textContent = 'Not ranked yet';
    showScreen('leaderboard-screen');
    return;
  }

  // Clear loading message
  leaderboardList.innerHTML = '';

  // Create leaderboard entries for all players
  allPlayers.forEach((player, index) => {
    const leaderboardItem = document.createElement('div');
    leaderboardItem.className = 'leaderboard-item';
    
    // Highlight current player
    if (player.name === gameState.playerName) {
      leaderboardItem.style.backgroundColor = '#e6fffa';
      leaderboardItem.style.borderColor = '#38b2ac';
      leaderboardItem.style.borderWidth = '3px';
    }

    leaderboardItem.innerHTML = `
      <div class="leaderboard-rank">#${index + 1}</div>
      <div class="leaderboard-name">${player.name}</div>
      <div class="leaderboard-score">${player.totalPoints} pts</div>
    `;

    leaderboardList.appendChild(leaderboardItem);
  });

  // Update user rank display
  const userRank = allPlayers.findIndex(player => player.name === gameState.playerName) + 1;
  if (userRankDisplay) {
    if (userRank > 0) {
      userRankDisplay.textContent = `#${userRank} with ${gameState.totalPoints} points`;
    } else {
      userRankDisplay.textContent = 'Not ranked yet';
    }
  }

  showScreen('leaderboard-screen');
}

// Stats functions
function showStats() {
  // Update stats display
  const statElements = {
    'stat-total-points': gameState.totalPoints,
    'stat-chapters-completed': gameState.stats.chaptersCompleted,
    'stat-good-choices': gameState.stats.goodChoices,
    'stat-bad-choices': gameState.stats.badChoices,
    'stat-neutral-choices': gameState.stats.neutralChoices
  };

  Object.entries(statElements).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  });

  showScreen('stats-screen');
}

// Settings functions
function showSettings() {
  // Update settings display
  const soundToggle = document.getElementById('sound-toggle');
  const musicToggle = document.getElementById('music-toggle');
  const soundVolume = document.getElementById('sound-volume');
  const musicVolume = document.getElementById('music-volume');
  const difficultySelect = document.getElementById('difficulty-select');

  if (soundToggle) soundToggle.checked = gameState.settings.soundEnabled;
  if (musicToggle) musicToggle.checked = gameState.settings.musicEnabled;
  if (soundVolume) soundVolume.value = gameState.settings.soundVolume;
  if (musicVolume) musicVolume.value = gameState.settings.musicVolume;
  if (difficultySelect) difficultySelect.value = gameState.settings.difficulty;

  // Add event listeners
  if (soundToggle) {
    soundToggle.addEventListener('change', () => {
      gameState.settings.soundEnabled = soundToggle.checked;
      saveGameData();
    });
  }

  if (musicToggle) {
    musicToggle.addEventListener('change', () => {
      gameState.settings.musicEnabled = musicToggle.checked;
      if (musicToggle.checked) {
        audioManager.startBackgroundMusic();
      } else {
        audioManager.stopBackgroundMusic();
      }
      saveGameData();
    });
  }

  if (soundVolume) {
    soundVolume.addEventListener('change', () => {
      gameState.settings.soundVolume = parseFloat(soundVolume.value);
      saveGameData();
    });
  }

  if (musicVolume) {
    musicVolume.addEventListener('change', () => {
      gameState.settings.musicVolume = parseFloat(musicVolume.value);
      audioManager.updateMusicVolume();
      saveGameData();
    });
  }

  if (difficultySelect) {
    difficultySelect.addEventListener('change', () => {
      gameState.settings.difficulty = difficultySelect.value;
      saveGameData();
    });
  }

  showScreen('settings-screen');
}

function resetProgress() {
  if (confirm('Are you sure you want to reset all progress? This cannot be undone!')) {
    // Reset game state
    gameState = {
      playerName: gameState.playerName, // Keep player name
      totalPoints: 10, // Reset to starting points
      unlockedChapters: 1,
      currentChapter: null,
      currentStage: 0,
      moralityScore: 50,
      completedChapters: [],
      completedStages: 0,
      isFirstTime: false,
      userId: gameState.userId,
      lastPlayTime: new Date().toISOString(),
      stats: {
        goodChoices: 0,
        badChoices: 0,
        neutralChoices: 0,
        chaptersCompleted: 0,
        totalStages: 300
      },
      achievements: [],
      decisionHistory: [],
      personalityProfile: {
        truthfulness: 0,
        empathy: 0,
        justice: 0,
        pragmatism: 0,
        integrity: 0,
        diplomacy: 0,
        wisdom: 0
      },
      settings: gameState.settings // Keep settings
    };

    saveGameData();
    updateGlobalLeaderboard();
    alert('Progress has been reset!');
    goToMenu();
  }
}

// Credits screen
function showCredits() {
  showScreen('credits-screen');
}

// Admin panel functions - Fixed to show all players
function loadAllPlayersData() {
  const allPlayersData = document.getElementById('all-players-data');
  if (!allPlayersData) return;

  const allPlayers = getGlobalLeaderboard();
  
  if (allPlayers.length === 0) {
    allPlayersData.innerHTML = '<p>No player data found. Players will appear here as they play the game.</p>';
    return;
  }

  // Create comprehensive statistics summary
  const totalPlayers = allPlayers.length;
  const totalPoints = allPlayers.reduce((sum, player) => sum + player.totalPoints, 0);
  const totalStagesCompleted = allPlayers.reduce((sum, player) => sum + player.completedStages, 0);
  const averageProgress = totalStagesCompleted / totalPlayers;
  const topPlayer = allPlayers[0]; // Already sorted by points

  let html = `
    <div class="admin-stats-summary">
      <h3>Game Analytics Overview</h3>
      <p><strong>Total Players:</strong> ${totalPlayers}</p>
      <p><strong>Total Points Earned:</strong> ${totalPoints.toLocaleString()}</p>
      <p><strong>Total Stages Completed:</strong> ${totalStagesCompleted.toLocaleString()}</p>
      <p><strong>Average Progress:</strong> ${averageProgress.toFixed(1)} stages per player</p>
      <p><strong>Top Player:</strong> ${topPlayer.name} (${topPlayer.totalPoints} points)</p>
      <p><strong>Data Last Updated:</strong> ${new Date().toLocaleString()}</p>
    </div>
    
    <div class="admin-players-list">
      <h3>Detailed Player Analytics (${totalPlayers} Players)</h3>
  `;

  // Create detailed player cards
  allPlayers.forEach((player, index) => {
    const rank = index + 1;
    const progressPercentage = (player.completedStages / 300) * 100;
    const lastPlayDate = new Date(player.lastPlayTime).toLocaleDateString();
    
    html += `
      <div class="admin-player-card">
        <div class="admin-player-rank">${rank}</div>
        <div class="admin-player-info">
          <h4>${player.name}</h4>
          <div class="admin-player-details">
            <span><strong>Points:</strong> ${player.totalPoints}</span>
            <span><strong>Stages:</strong> ${player.completedStages}/300</span>
            <span><strong>Chapters:</strong> ${player.unlockedChapters}/10 unlocked</span>
            <span><strong>Morality:</strong> ${player.moralityScore}/100</span>
            <span><strong>Last Played:</strong> ${lastPlayDate}</span>
            <span><strong>Good Choices:</strong> ${player.stats?.goodChoices || 0}</span>
            <span><strong>Bad Choices:</strong> ${player.stats?.badChoices || 0}</span>
            <span><strong>Neutral Choices:</strong> ${player.stats?.neutralChoices || 0}</span>
          </div>
          <div class="admin-progress-bar">
            <div class="admin-progress-fill" style="width: ${progressPercentage}%"></div>
          </div>
          <button class="admin-details-btn" onclick="showPlayerDetails('${player.name}')">
            View Full Details
          </button>
        </div>
      </div>
    `;
  });

  html += '</div>';
  allPlayersData.innerHTML = html;
}

function showPlayerDetails(playerName) {
  const allPlayers = getGlobalLeaderboard();
  const player = allPlayers.find(p => p.name === playerName);
  
  if (!player) {
    alert('Player not found!');
    return;
  }

  const details = `
Player: ${player.name}
Rank: #${allPlayers.findIndex(p => p.name === playerName) + 1}
Total Points: ${player.totalPoints}
Stages Completed: ${player.completedStages}/300 (${((player.completedStages/300)*100).toFixed(1)}%)
Chapters Unlocked: ${player.unlockedChapters}/10
Morality Score: ${player.moralityScore}/100
Last Played: ${new Date(player.lastPlayTime).toLocaleString()}

Statistics:
- Good Choices: ${player.stats?.goodChoices || 0}
- Bad Choices: ${player.stats?.badChoices || 0}
- Neutral Choices: ${player.stats?.neutralChoices || 0}
- Chapters Completed: ${player.stats?.chaptersCompleted || 0}

Achievements: ${player.achievements?.length || 0} earned
  `;

  alert(details);
}

function exportAllData() {
  const allPlayers = getGlobalLeaderboard();
  const exportData = {
    exportDate: new Date().toISOString(),
    totalPlayers: allPlayers.length,
    players: allPlayers
  };

  const dataStr = JSON.stringify(exportData, null, 2);
  const dataBlob = new Blob([dataStr], {type: 'application/json'});
  
  const link = document.createElement('a');
  link.href = URL.createObjectURL(dataBlob);
  link.download = `decision-game-data-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
}

function completeGameReset() {
  if (confirm('⚠️ DANGER: This will completely reset ALL player data and the global leaderboard. This action cannot be undone!\n\nAre you absolutely sure?')) {
    if (confirm('Final confirmation: Delete all player data and reset the game completely?')) {
      // Clear all data
      localStorage.removeItem('moralityGameSave');
      localStorage.removeItem('globalLeaderboard');
      
      // Reset current game state
      gameState = {
        playerName: '',
        totalPoints: 0,
        unlockedChapters: 1,
        currentChapter: null,
        currentStage: 0,
        moralityScore: 50,
        completedChapters: [],
        completedStages: 0,
        isFirstTime: true,
        userId: null,
        lastPlayTime: null,
        stats: {
          goodChoices: 0,
          badChoices: 0,
          neutralChoices: 0,
          chaptersCompleted: 0,
          totalStages: 300
        },
        achievements: [],
        decisionHistory: [],
        personalityProfile: {
          truthfulness: 0,
          empathy: 0,
          justice: 0,
          pragmatism: 0,
          integrity: 0,
          diplomacy: 0,
          wisdom: 0
        },
        settings: {
          soundEnabled: true,
          musicEnabled: true,
          soundVolume: 0.7,
          musicVolume: 0.3,
          difficulty: 'normal'
        }
      };

      alert('✅ Complete reset successful! All data has been cleared.');
      
      // Return to welcome screen
      showScreen('welcome-screen');
    }
  }
}

// Data persistence functions
function saveGameData() {
  try {
    const saveData = {
      ...gameState,
      saveVersion: '2.0',
      lastSaved: new Date().toISOString()
    };
    
    localStorage.setItem('moralityGameSave', JSON.stringify(saveData));
    console.log('Game data saved successfully');
  } catch (error) {
    console.error('Error saving game data:', error);
  }
}

function loadGameData() {
  try {
    const savedData = localStorage.getItem('moralityGameSave');
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      
      // Merge saved data with default gameState to ensure all properties exist
      gameState = {
        ...gameState,
        ...parsedData,
        lastPlayTime: new Date().toISOString()
      };
      
      console.log('Game data loaded successfully');
      console.log('Player:', gameState.playerName);
      console.log('Points:', gameState.totalPoints);
      return true;
    }
  } catch (error) {
    console.error('Error loading game data:', error);
    resetGameStateToDefaults();
  }
  return false;
}

function resetGameStateToDefaults() {
  gameState = {
    playerName: '',
    totalPoints: 0,
    unlockedChapters: 1,
    currentChapter: null,
    currentStage: 0,
    moralityScore: 50,
    completedChapters: [],
    completedStages: 0,
    isFirstTime: true,
    userId: null,
    lastPlayTime: null,
    stats: {
      goodChoices: 0,
      badChoices: 0,
      neutralChoices: 0,
      chaptersCompleted: 0,
      totalStages: 300
    },
    achievements: [],
    decisionHistory: [],
    personalityProfile: {
      truthfulness: 0,
      empathy: 0,
      justice: 0,
      pragmatism: 0,
      integrity: 0,
      diplomacy: 0,
      wisdom: 0
    },
    settings: {
      soundEnabled: true,
      musicEnabled: true,
      soundVolume: 0.7,
      musicVolume: 0.3,
      difficulty: 'normal'
    }
  };
  console.log('Game state reset to defaults');
}

// Admin panel access (type 'admin' in console to access)
function admin() {
  showScreen('admin-panel-screen');
}

// Make admin function globally available
window.admin = admin;

// Hidden admin panel functionality
let adminUnlocked = false;
const adminPassword = "MALEKISTHECODDER1392007";
let keySequence = [];
const secretSequence = ['a', 'd', 'm', 'i', 'n'];

// Check for admin key sequence
document.addEventListener('keydown', function(e) {
  keySequence.push(e.key.toLowerCase());
  keySequence = keySequence.slice(-secretSequence.length);

  if (keySequence.join('') === secretSequence.join('')) {
    checkAdminAccess();
    keySequence = [];
  }
});

function checkAdminAccess() {
  const password = prompt("Admin Access Required\n\nEnter admin password:");
  if (password === adminPassword) {
    adminUnlocked = true;
    showAdminPanel();
  } else {
    alert("Access denied!");
  }
}

function showAdminPanel() {
  if (!adminUnlocked) {
    checkAdminAccess();
    return;
  }

  // Set session time
  const sessionTimeEl = document.getElementById('admin-session-time');
  if (sessionTimeEl) {
    sessionTimeEl.textContent = new Date().toLocaleString();
  }

  loadAllPlayersData();
  showScreen('admin-panel-screen');
}

function exportAllData() {
  const allPlayers = getGlobalLeaderboard();
  const exportData = {
    exportDate: new Date().toISOString(),
    totalPlayers: allPlayers.length,
    players: allPlayers,
    gameVersion: '2.0'
  };

  const dataStr = JSON.stringify(exportData, null, 2);
  const dataBlob = new Blob([dataStr], {type: 'application/json'});
  
  const link = document.createElement('a');
  link.href = URL.createObjectURL(dataBlob);
  link.download = `decision-game-export-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  
  console.log('Game data exported successfully');
}

function completeGameReset() {
  if (confirm('DANGER: This will completely reset ALL player data and the global leaderboard for publishing.\n\nThis action cannot be undone!\n\nAre you absolutely sure?')) {
    if (confirm('Final confirmation: Delete all player data and reset the game completely?')) {
      // Clear all data
      localStorage.removeItem('moralityGameSave');
      localStorage.removeItem('globalLeaderboard');
      
      // Reset current game state
      resetGameStateToDefaults();
      
      alert('Complete reset successful! Game is ready for publishing.\n\nAll player data has been cleared.');
      
      // Return to welcome screen for new users
      showScreen('welcome-screen');
    }
  }
}

console.log('The Decision game script loaded successfully');
console.log('Hidden admin panel enabled - type "admin" to access');