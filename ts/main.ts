/**
 * 🌟 Stjärnryttarens Magiska Uppdrag 🌟
 * Main entry point
 *
 * Ett interaktivt textäventyr för unga läsare
 * Byggt med kärlek för att inspirera läslust ❤️
 */

import { initEngine } from './engine.js';

// Declare twemoji as global (loaded via CDN)
declare const twemoji: {
    parse(node: HTMLElement | string, options?: object): string;
};

// Parse emojis in an element using Twemoji
function parseEmojis(element?: HTMLElement): void {
    if (typeof twemoji !== 'undefined') {
        twemoji.parse(element || document.body, {
            folder: 'svg',
            ext: '.svg'
        });
    }
}

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('Stjärnryttarens Magiska Uppdrag startar...');
    console.log('Laddar magisk motor...');

    // Initialize the game engine
    initEngine();

    // Parse all emojis on page
    parseEmojis();

    console.log('Redo för äventyr!');

    // Add some magic to the console for curious kids who find it
    console.log(`
    ╔═══════════════════════════════════════════╗
    ║                                           ║
    ║   🦄 Välkommen, nyfikna äventyrare! 🦄    ║
    ║                                           ║
    ║   Du hittade den hemliga konsolen!        ║
    ║   Här bor spelets magi.                   ║
    ║                                           ║
    ║   ⭐ Ha det så roligt! ⭐                 ║
    ║                                           ║
    ╚═══════════════════════════════════════════╝
    `);
});

// Handle page visibility for saving
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('💾 Sparar automatiskt...');
        // Game auto-saves on every action, but this is a backup
    }
});

// Prevent accidental navigation away
window.addEventListener('beforeunload', (e) => {
    // Only warn if there's an active game (could add check here)
    // For now, we don't warn since we auto-save
});

// Service worker for offline play (optional enhancement)
if ('serviceWorker' in navigator) {
    // Could register a service worker here for offline capability
    // navigator.serviceWorker.register('/sw.js');
}
