/**
 * 📚 Stjärnryttarens Magiska Uppdrag - KOMPLETT STORY
 * Över 200 scener av äventyr!
 */
// Importera alla banor
import { level1Scenes } from './story-level1.js';
import { level2Scenes } from './story-level2.js';
import { level3Scenes } from './story-level3.js';
import { level4Scenes } from './story-level4.js';
import { level5Scenes } from './story-level5.js';
import { level6Scenes } from './story-level6.js';
import { level7Scenes } from './story-level7.js';
// Kombinera alla scener
export const story = {
    ...level1Scenes,
    ...level2Scenes,
    ...level3Scenes,
    ...level4Scenes,
    ...level5Scenes,
    ...level6Scenes,
    ...level7Scenes
};
/**
 * Hämtar en scen baserat på dess ID
 */
export function getScene(sceneId) {
    return story[sceneId];
}
/**
 * Ersätter {NAMN} med spelarens namn i texten
 */
export function personalizeText(text, playerName) {
    return text.replace(/\{NAMN\}/g, playerName);
}
/**
 * Hämtar alla scener för en specifik bana
 */
export function getScenesForLevel(level) {
    return Object.values(story).filter(scene => scene.level === level);
}
/**
 * Räknar totalt antal scener
 */
export function getTotalScenes() {
    return Object.keys(story).length;
}
/**
 * Statistik om spelet
 */
export function getGameStats() {
    const stats = {
        totalScenes: getTotalScenes(),
        scenesPerLevel: {}
    };
    for (let level = 1; level <= 7; level++) {
        stats.scenesPerLevel[level] = getScenesForLevel(level).length;
    }
    return stats;
}
//# sourceMappingURL=story.js.map