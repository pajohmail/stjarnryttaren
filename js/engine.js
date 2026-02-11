/**
 * 🎮 Spelmotor för Stjärnryttarens Magiska Uppdrag
 * Hanterar state, navigation och rendering
 */
import { getScene, personalizeText } from './story.js';
import { parseGlossaryText, initGlossaryPopup } from './glossary.js';
import { saveGame, loadGame, createNewSave, clearSave } from './storage.js';
import { showStarReward, collectStar, resetStars, createConfetti, showRainbowEffect, updateLevelIndicator, typewriterEffect, celebrate } from './effects.js';
// Parse emojis in an element using Twemoji
function parseEmojis(element) {
    if (typeof twemoji !== 'undefined') {
        twemoji.parse(element || document.body, {
            folder: 'svg',
            ext: '.svg'
        });
    }
}
// Game state
let gameState = null;
// DOM Elements
let welcomeScreen;
let gameScreen;
let victoryScreen;
let storyEmoji;
let storyText;
let choicesContainer;
let playerNameDisplay;
let victoryText;
let menuOverlay;
/**
 * Initierar spelmotorn
 */
export function initEngine() {
    // Cache DOM elements
    welcomeScreen = document.getElementById('welcome-screen');
    gameScreen = document.getElementById('game-screen');
    victoryScreen = document.getElementById('victory-screen');
    storyEmoji = document.getElementById('story-emoji');
    storyText = document.getElementById('story-text');
    choicesContainer = document.getElementById('choices-container');
    playerNameDisplay = document.getElementById('player-name-display');
    victoryText = document.getElementById('victory-text');
    menuOverlay = document.getElementById('menu-overlay');
    // Init glossary popup
    initGlossaryPopup();
    // Setup event listeners
    setupWelcomeScreen();
    setupMenuButtons();
    // Check for saved game
    const savedGame = loadGame();
    if (savedGame) {
        // Could show "Continue?" dialog here
        console.log('Found saved game for:', savedGame.playerName);
    }
}
/**
 * Sätter upp välkomstskärmen
 */
function setupWelcomeScreen() {
    const nameInput = document.getElementById('player-name');
    const startButton = document.getElementById('start-button');
    if (!nameInput || !startButton)
        return;
    // Enable button when name is entered
    nameInput.addEventListener('input', () => {
        const name = nameInput.value.trim();
        startButton.toggleAttribute('disabled', name.length < 1);
    });
    // Start game on button click
    startButton.addEventListener('click', () => {
        const name = nameInput.value.trim();
        if (name) {
            startNewGame(name);
        }
    });
    // Allow Enter key to start
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const name = nameInput.value.trim();
            if (name) {
                startNewGame(name);
            }
        }
    });
}
/**
 * Sätter upp menyknappar
 */
function setupMenuButtons() {
    const menuButton = document.getElementById('menu-button');
    const resumeButton = document.getElementById('resume-button');
    const restartButton = document.getElementById('restart-button');
    const playAgainButton = document.getElementById('play-again');
    menuButton?.addEventListener('click', showMenu);
    resumeButton?.addEventListener('click', hideMenu);
    restartButton?.addEventListener('click', restartGame);
    playAgainButton?.addEventListener('click', restartGame);
}
/**
 * Visar menyn
 */
function showMenu() {
    if (menuOverlay && gameState) {
        const menuStars = document.getElementById('menu-stars');
        if (menuStars) {
            menuStars.textContent = gameState.starsCollected.length.toString();
        }
        menuOverlay.classList.remove('hidden');
    }
}
/**
 * Döljer menyn
 */
function hideMenu() {
    menuOverlay?.classList.add('hidden');
}
/**
 * Startar nytt spel
 */
function startNewGame(playerName) {
    // Create new save
    gameState = createNewSave(playerName);
    saveGame(gameState);
    // Reset stars display
    resetStars();
    // Switch to game screen
    switchScreen('game');
    // Show player name
    if (playerNameDisplay) {
        playerNameDisplay.textContent = playerName;
    }
    // Load first scene
    loadScene('level1_start');
}
/**
 * Startar om spelet
 */
function restartGame() {
    if (gameState) {
        const name = gameState.playerName;
        clearSave();
        hideMenu();
        // Create fresh state
        gameState = createNewSave(name);
        saveGame(gameState);
        // Reset UI
        resetStars();
        switchScreen('game');
        // Reload first scene
        loadScene('level1_start');
    }
}
/**
 * Byter aktiv skärm
 */
function switchScreen(screen) {
    welcomeScreen?.classList.remove('active');
    gameScreen?.classList.remove('active');
    victoryScreen?.classList.remove('active');
    switch (screen) {
        case 'welcome':
            welcomeScreen?.classList.add('active');
            break;
        case 'game':
            gameScreen?.classList.add('active');
            break;
        case 'victory':
            victoryScreen?.classList.add('active');
            // Create confetti
            const confettiContainer = document.getElementById('confetti');
            if (confettiContainer) {
                confettiContainer.innerHTML = '';
                createConfetti(confettiContainer, 60);
            }
            celebrate();
            break;
    }
}
/**
 * Laddar och visar en scen
 */
async function loadScene(sceneId) {
    const scene = getScene(sceneId);
    if (!scene || !gameState) {
        console.error('Scene not found:', sceneId);
        return;
    }
    // Update state
    gameState.currentScene = sceneId;
    gameState.currentLevel = scene.level;
    saveGame(gameState);
    // Update level indicator
    updateLevelIndicator(scene.level);
    // Restore collected stars in UI
    gameState.starsCollected.forEach(level => collectStar(level));
    // Render scene
    await renderScene(scene);
}
/**
 * Renderar en scen
 */
async function renderScene(scene) {
    if (!storyEmoji || !storyText || !choicesContainer || !gameState)
        return;
    // Set emoji
    storyEmoji.textContent = scene.emoji;
    // Personalize and parse text
    let text = personalizeText(scene.text, gameState.playerName);
    text = parseGlossaryText(text);
    // Clear previous content
    storyText.innerHTML = '';
    choicesContainer.innerHTML = '';
    // Animate text appearance
    await typewriterEffect(storyText, text, 15);
    // Render choices or continue button
    if (scene.choices && scene.choices.length > 0) {
        renderChoices(scene.choices, scene.isQuiz || false);
    }
    else if (scene.nextScene) {
        renderContinueButton(scene);
    }
    // Parse emojis after rendering
    parseEmojis();
}
/**
 * Renderar valknappar
 */
function renderChoices(choices, isQuiz) {
    if (!choicesContainer)
        return;
    choices.forEach((choice, index) => {
        const button = document.createElement('button');
        button.className = 'choice-button' + (isQuiz ? ' quiz-option' : '');
        button.innerHTML = `
            <span class="choice-emoji">${choice.emoji}</span>
            <span class="choice-text">${choice.text}</span>
        `;
        // Fade in with delay
        button.style.opacity = '0';
        button.style.transform = 'translateX(-20px)';
        button.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            button.style.opacity = '1';
            button.style.transform = 'translateX(0)';
        }, 100 + index * 100);
        button.addEventListener('click', () => handleChoice(choice, button, isQuiz));
        choicesContainer?.appendChild(button);
    });
}
/**
 * Renderar fortsätt-knapp för scener utan val
 */
function renderContinueButton(scene) {
    if (!choicesContainer || !scene.nextScene)
        return;
    // Check if this scene gives a star
    if (scene.isStar && scene.starMessage && gameState) {
        // Add star to collection if not already there
        if (!gameState.starsCollected.includes(scene.level)) {
            gameState.starsCollected.push(scene.level);
            saveGame(gameState);
            // Show star reward
            showStarReward(scene.level, scene.starMessage, async () => {
                collectStar(scene.level);
                // Rainbow effect for level completion
                await showRainbowEffect();
                // Check for game completion
                if (scene.isEnding) {
                    showVictoryScreen();
                }
                else {
                    loadScene(scene.nextScene);
                }
            });
            return;
        }
    }
    // Regular continue button
    const button = document.createElement('button');
    button.className = 'choice-button';
    button.innerHTML = `
        <span class="choice-emoji">➡️</span>
        <span class="choice-text">Fortsätt...</span>
    `;
    button.style.opacity = '0';
    setTimeout(() => {
        button.style.opacity = '1';
    }, 300);
    button.addEventListener('click', () => {
        if (scene.isEnding) {
            showVictoryScreen();
        }
        else if (scene.nextScene) {
            loadScene(scene.nextScene);
        }
    });
    choicesContainer.appendChild(button);
}
/**
 * Hanterar val
 */
function handleChoice(choice, button, isQuiz) {
    if (!gameState)
        return;
    // Save choice
    gameState.choices[choice.id] = choice.nextScene;
    saveGame(gameState);
    if (isQuiz) {
        // Quiz feedback
        if (choice.isCorrect) {
            button.classList.add('correct');
            setTimeout(() => {
                loadScene(choice.nextScene);
            }, 800);
        }
        else {
            button.classList.add('incorrect');
            // Keep wrong answer visible but disabled
            button.disabled = true;
            // The next scene will give them another chance
            setTimeout(() => {
                loadScene(choice.nextScene);
            }, 800);
        }
    }
    else {
        // Regular choice - just proceed
        loadScene(choice.nextScene);
    }
}
/**
 * Visar vinstskärmen
 */
function showVictoryScreen() {
    if (victoryText && gameState) {
        victoryText.innerHTML = `
            <strong>${gameState.playerName}</strong>, du har klarat Stjärnryttarens Magiska Uppdrag!<br><br>
            Du har visat mod, vänlighet och visdom. De sju magiska stjärnorna lyser nu för alltid i ditt hjärta.<br><br>
            🦄 Glitterhov och alla dina vänner i Stjärnriket kommer aldrig att glömma dig! 🦄<br><br>
            <em>Tack för att du spelade!</em>
        `;
    }
    switchScreen('victory');
}
/**
 * Återupptar ett sparat spel
 */
export function resumeSavedGame() {
    const savedGame = loadGame();
    if (!savedGame)
        return false;
    gameState = savedGame;
    // Update UI
    if (playerNameDisplay) {
        playerNameDisplay.textContent = savedGame.playerName;
    }
    // Restore stars
    savedGame.starsCollected.forEach(level => collectStar(level));
    // Switch screen and load scene
    switchScreen('game');
    loadScene(savedGame.currentScene);
    return true;
}
/**
 * Hämtar aktuellt speltillstånd
 */
export function getGameState() {
    return gameState;
}
//# sourceMappingURL=engine.js.map