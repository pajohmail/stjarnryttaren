/**
 * 🍪 Cookie-hantering för Stjärnryttarens Magiska Uppdrag
 * Sparar spelarens framsteg på ett säkert sätt
 */

export interface SaveData {
    playerName: string;
    currentLevel: number;
    starsCollected: number[];
    currentScene: string;
    choices: Record<string, string>;
    lastPlayed: string;
}

const COOKIE_NAME = 'stjarnryttare_save';
const COOKIE_DAYS = 365; // Spara i ett år

/**
 * Kodar data till base64 för säker lagring
 */
function encodeData(data: SaveData): string {
    try {
        const json = JSON.stringify(data);
        return btoa(encodeURIComponent(json));
    } catch {
        console.error('Kunde inte koda spardata');
        return '';
    }
}

/**
 * Avkodar base64-data tillbaka till objekt
 */
function decodeData(encoded: string): SaveData | null {
    try {
        const json = decodeURIComponent(atob(encoded));
        return JSON.parse(json) as SaveData;
    } catch {
        console.error('Kunde inte avkoda spardata');
        return null;
    }
}

/**
 * Sätter en cookie med given data
 */
function setCookie(name: string, value: string, days: number): void {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = `expires=${date.toUTCString()}`;
    document.cookie = `${name}=${value};${expires};path=/;SameSite=Strict`;
}

/**
 * Hämtar en cookie med givet namn
 */
function getCookie(name: string): string | null {
    const cookieName = `${name}=`;
    const cookies = document.cookie.split(';');

    for (const cookie of cookies) {
        const trimmed = cookie.trim();
        if (trimmed.startsWith(cookieName)) {
            return trimmed.substring(cookieName.length);
        }
    }
    return null;
}

/**
 * Tar bort en cookie
 */
function deleteCookie(name: string): void {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
}

/**
 * Sparar spelets tillstånd
 */
export function saveGame(data: SaveData): boolean {
    try {
        const encoded = encodeData({
            ...data,
            lastPlayed: new Date().toISOString()
        });

        if (encoded) {
            setCookie(COOKIE_NAME, encoded, COOKIE_DAYS);
            console.log('🌟 Spel sparat!');
            return true;
        }
        return false;
    } catch (error) {
        console.error('Kunde inte spara spelet:', error);
        return false;
    }
}

/**
 * Laddar spelets tillstånd
 */
export function loadGame(): SaveData | null {
    try {
        const encoded = getCookie(COOKIE_NAME);

        if (!encoded) {
            console.log('Inget sparat spel hittades');
            return null;
        }

        const data = decodeData(encoded);

        if (data) {
            console.log('🌟 Spel laddat för:', data.playerName);
            return data;
        }

        return null;
    } catch (error) {
        console.error('Kunde inte ladda spelet:', error);
        return null;
    }
}

/**
 * Kontrollerar om det finns ett sparat spel
 */
export function hasSavedGame(): boolean {
    return getCookie(COOKIE_NAME) !== null;
}

/**
 * Raderar det sparade spelet
 */
export function clearSave(): void {
    deleteCookie(COOKIE_NAME);
    console.log('🗑️ Spardata raderat');
}

/**
 * Skapar ett nytt tomt speltillstånd
 */
export function createNewSave(playerName: string): SaveData {
    return {
        playerName,
        currentLevel: 1,
        starsCollected: [],
        currentScene: 'level1_start',
        choices: {},
        lastPlayed: new Date().toISOString()
    };
}
