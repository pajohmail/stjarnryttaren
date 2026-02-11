/**
 * 📖 Ordlista för Stjärnryttarens Magiska Uppdrag
 * Hjälper unga läsare att förstå svåra ord
 */

// Ordlista med alla svåra ord och deras förklaringar
export const glossaryWords: Record<string, string> = {
    // Bana 1
    'glittrande': 'något som glänser och skimrar, som glitter',
    'enhörning': 'en magisk häst med ett horn i pannan',
    'mystiskt': 'något hemligt och spännande',
    'äventyr': 'en spännande resa eller upplevelse',
    'modig': 'att våga göra saker även om man är lite rädd',

    // Bana 2
    'regnbåge': 'den färgglada bågen på himlen efter regn',
    'stall': 'ett hus där hästar bor',
    'silvrig': 'något som ser ut som silver, gråvitt och skinande',
    'viskade': 'pratade väldigt tyst',
    'förtrollad': 'någon som har fått en trollformel på sig',

    // Bana 3
    'vis': 'någon som vet mycket och är klok',
    'gåta': 'en fråga som är svår att svara på',
    'sammetslen': 'mjuk som sammet, ett fint tyg',
    'porlade': 'ljudet av vatten som rinner sakta',
    'smaragdgröna': 'gröna som smaragder, en fin ädelsten',

    // Bana 4
    'kristallklar': 'genomskinlig och fin som kristall',
    'piruett': 'när man snurrar runt på ett ben',
    'elegant': 'fin och snygg på ett stiligt sätt',
    'förundran': 'att tycka något är väldigt häftigt',
    'axel': 'ett hopp i konståkning',

    // Bana 5
    'strategi': 'en plan för hur man ska vinna',
    'motståndare': 'den man spelar mot',
    'teknik': 'ett smart sätt att göra något på',
    'koncentration': 'att fokusera och tänka noga',
    'triumferande': 'glad för att man har vunnit',

    // Bana 6
    'skymning': 'när det börjar bli mörkt på kvällen',
    'dimmig': 'när det är svårt att se för dimma',
    'ödmjuk': 'att inte skryta, vara snäll och blygsam',
    'beslutsamhet': 'att vara säker på vad man vill göra',
    'horisont': 'linjen långt borta där himlen möter marken',

    // Bana 7
    'kröning': 'när någon blir kung eller drottning',
    'majestätisk': 'stor och fin, som en kung',
    'harmoni': 'när allt passar ihop och är lugnt',
    'triumf': 'en stor seger',
    'evigt': 'för alltid, aldrig tar slut'
};

// Mönster för att hitta ordlistord i text
// Format: {{ord|förklaring}} eller bara {{ord}}
// Använder Unicode för att matcha svenska tecken (ä, ö, å, etc.)
const GLOSSARY_PATTERN = /\{\{([a-zA-ZåäöÅÄÖéÉ]+)(?:\|([^}]+))?\}\}/g;

/**
 * Parsar text och ersätter {{ord}} med klickbara span-element
 * Om ingen förklaring ges i texten, används ordlistan
 */
export function parseGlossaryText(text: string): string {
    return text.replace(GLOSSARY_PATTERN, (_match, word: string, customMeaning?: string) => {
        // Använd custom-förklaring om den finns, annars ordlistan
        const meaning = customMeaning || glossaryWords[word.toLowerCase()] || 'Ingen förklaring tillgänglig';

        return `<span class="glossary-word" data-word="${word}" data-meaning="${escapeHtml(meaning)}">${word}</span>`;
    });
}

/**
 * Escaper HTML-tecken för säker rendering
 */
function escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Initierar ordliste-popup funktionaliteten
 */
export function initGlossaryPopup(): void {
    const popup = document.getElementById('glossary-popup');
    if (!popup) return;

    const wordTitle = popup.querySelector('.glossary-word-title');
    const meaning = popup.querySelector('.glossary-meaning');

    // Event delegation för alla ordliste-ord
    document.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;

        if (target.classList.contains('glossary-word')) {
            e.preventDefault();
            e.stopPropagation();

            const word = target.dataset.word || '';
            const definition = target.dataset.meaning || '';

            if (wordTitle) wordTitle.textContent = word;
            if (meaning) meaning.textContent = definition;

            // Positionera popup ovanför ordet
            const rect = target.getBoundingClientRect();
            const popupRect = popup.getBoundingClientRect();

            let left = rect.left + (rect.width / 2) - 125; // Centrera (popup är 250px bred)
            let top = rect.top - 10;

            // Håll popup inom skärmen
            if (left < 10) left = 10;
            if (left + 250 > window.innerWidth - 10) {
                left = window.innerWidth - 260;
            }

            // Om det inte finns plats ovanför, visa under
            if (top - 100 < 0) {
                top = rect.bottom + 10;
                popup.classList.add('below');
            } else {
                top = rect.top - 10;
                popup.classList.remove('below');
            }

            popup.style.left = `${left}px`;
            popup.style.top = `${top}px`;
            popup.style.transform = 'translateY(-100%)';

            if (popup.classList.contains('below')) {
                popup.style.transform = 'translateY(0)';
            }

            popup.classList.remove('hidden');

            // Stäng automatiskt efter 4 sekunder
            setTimeout(() => {
                popup.classList.add('hidden');
            }, 4000);
        } else if (!popup.contains(target)) {
            // Stäng popup om man klickar någon annanstans
            popup.classList.add('hidden');
        }
    });

    // Stäng popup vid scroll
    document.addEventListener('scroll', () => {
        popup.classList.add('hidden');
    }, true);
}

/**
 * Lägger till ett nytt ord i ordlistan dynamiskt
 */
export function addGlossaryWord(word: string, meaning: string): void {
    glossaryWords[word.toLowerCase()] = meaning;
}

/**
 * Hämtar förklaring för ett ord
 */
export function getWordMeaning(word: string): string | undefined {
    return glossaryWords[word.toLowerCase()];
}
