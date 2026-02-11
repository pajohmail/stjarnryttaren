/**
 * ✨ Magiska effekter för Stjärnryttarens Magiska Uppdrag
 * Animationer, partiklar och visuella belöningar
 */

// Emoji-partiklar för olika effekter
const STAR_PARTICLES = ['⭐', '🌟', '✨', '💫'];
const CELEBRATION_PARTICLES = ['🎉', '🎊', '🌈', '💖', '✨', '🦄', '⭐'];
const CONFETTI_COLORS = ['#ff69b4', '#9b59b6', '#ffd700', '#ff6b6b', '#4d96ff', '#6bcb77'];

/**
 * Skapar partikelexplosion vid en punkt
 */
export function createParticleExplosion(
    x: number,
    y: number,
    particles: string[] = STAR_PARTICLES,
    count: number = 12
): void {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('span');
        particle.className = 'particle';
        particle.textContent = particles[Math.floor(Math.random() * particles.length)];

        // Slumpmässig riktning
        const angle = (Math.PI * 2 * i) / count;
        const velocity = 50 + Math.random() * 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity - 50; // Lite uppåt

        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);

        document.body.appendChild(particle);

        // Ta bort efter animation
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

/**
 * Visar stjärn-belöning när en bana klaras
 */
export function showStarReward(levelNumber: number, message: string, onContinue: () => void): void {
    const overlay = document.getElementById('star-reward');
    const textElement = overlay?.querySelector('.reward-text');
    const continueButton = overlay?.querySelector('.reward-continue');

    if (!overlay || !textElement || !continueButton) return;

    textElement.textContent = message;
    overlay.classList.remove('hidden');

    // Partikeleffekt
    setTimeout(() => {
        const rect = overlay.querySelector('.reward-star')?.getBoundingClientRect();
        if (rect) {
            createParticleExplosion(
                rect.left + rect.width / 2,
                rect.top + rect.height / 2,
                STAR_PARTICLES,
                20
            );
        }
    }, 500);

    // Continue-knapp
    const handleContinue = () => {
        overlay.classList.add('hidden');
        continueButton.removeEventListener('click', handleContinue);
        onContinue();
    };

    continueButton.addEventListener('click', handleContinue);
}

/**
 * Markerar en stjärna som insamlad i progress-baren
 */
export function collectStar(levelNumber: number): void {
    const star = document.querySelector(`.star[data-level="${levelNumber}"]`);

    if (star && !star.classList.contains('collected')) {
        star.classList.add('collected');
        star.textContent = '🌟';

        // Explosion vid stjärnan
        const rect = star.getBoundingClientRect();
        createParticleExplosion(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
            STAR_PARTICLES,
            8
        );
    }
}

/**
 * Återställer alla stjärnor
 */
export function resetStars(): void {
    document.querySelectorAll('.star').forEach(star => {
        star.classList.remove('collected');
        star.textContent = '⭐';
    });
}

/**
 * Skapar konfetti-regn för vinstskärmen
 */
export function createConfetti(container: HTMLElement, count: number = 50): void {
    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.backgroundColor = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
        confetti.style.animationDuration = `${2 + Math.random() * 2}s`;
        confetti.style.animationDelay = `${Math.random() * 2}s`;

        // Olika former
        if (Math.random() > 0.5) {
            confetti.style.borderRadius = '50%';
        }

        container.appendChild(confetti);
    }
}

/**
 * Regnbågseffekt över skärmen
 */
export function showRainbowEffect(): Promise<void> {
    return new Promise((resolve) => {
        const rainbow = document.createElement('div');
        rainbow.className = 'rainbow-sweep';
        rainbow.style.cssText = `
            position: fixed;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(
                90deg,
                rgba(255, 107, 107, 0.3),
                rgba(255, 165, 0, 0.3),
                rgba(255, 217, 61, 0.3),
                rgba(107, 203, 119, 0.3),
                rgba(77, 150, 255, 0.3),
                rgba(155, 89, 182, 0.3),
                rgba(255, 105, 180, 0.3)
            );
            z-index: 1000;
            pointer-events: none;
            animation: rainbowSweep 1.5s ease-out forwards;
        `;

        // Lägg till animation keyframes
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rainbowSweep {
                0% { left: -100%; opacity: 1; }
                100% { left: 100%; opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        document.body.appendChild(rainbow);

        setTimeout(() => {
            rainbow.remove();
            style.remove();
            resolve();
        }, 1500);
    });
}

/**
 * Pulseffekt på ett element
 */
export function pulseElement(element: HTMLElement): void {
    element.style.animation = 'none';
    element.offsetHeight; // Trigger reflow
    element.style.animation = 'correctPulse 0.5s ease';
}

/**
 * Skakeffekt på ett element (för fel svar)
 */
export function shakeElement(element: HTMLElement): void {
    element.style.animation = 'none';
    element.offsetHeight; // Trigger reflow
    element.style.animation = 'shake 0.5s ease';
}

/**
 * Typewriter-effekt för text
 */
export function typewriterEffect(
    element: HTMLElement,
    text: string,
    speed: number = 30
): Promise<void> {
    return new Promise((resolve) => {
        element.innerHTML = '';
        let index = 0;
        let isTag = false;
        let tagBuffer = '';

        const type = () => {
            if (index < text.length) {
                const char = text[index];

                // Hantera HTML-taggar
                if (char === '<') {
                    isTag = true;
                    tagBuffer = '<';
                } else if (char === '>') {
                    isTag = false;
                    tagBuffer += '>';
                    element.innerHTML += tagBuffer;
                    tagBuffer = '';
                } else if (isTag) {
                    tagBuffer += char;
                } else {
                    element.innerHTML += char;
                }

                index++;
                setTimeout(type, isTag ? 0 : speed);
            } else {
                resolve();
            }
        };

        type();
    });
}

/**
 * Fade-in effekt
 */
export function fadeIn(element: HTMLElement, duration: number = 500): Promise<void> {
    return new Promise((resolve) => {
        element.style.opacity = '0';
        element.style.transition = `opacity ${duration}ms ease`;

        requestAnimationFrame(() => {
            element.style.opacity = '1';
        });

        setTimeout(resolve, duration);
    });
}

/**
 * Fade-out effekt
 */
export function fadeOut(element: HTMLElement, duration: number = 500): Promise<void> {
    return new Promise((resolve) => {
        element.style.transition = `opacity ${duration}ms ease`;
        element.style.opacity = '0';

        setTimeout(resolve, duration);
    });
}

/**
 * Celebrationseffekt med flera partiklar
 */
export function celebrate(): void {
    // Flera explosioner på olika ställen
    const positions = [
        { x: window.innerWidth * 0.2, y: window.innerHeight * 0.3 },
        { x: window.innerWidth * 0.8, y: window.innerHeight * 0.3 },
        { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 },
        { x: window.innerWidth * 0.3, y: window.innerHeight * 0.7 },
        { x: window.innerWidth * 0.7, y: window.innerHeight * 0.7 },
    ];

    positions.forEach((pos, index) => {
        setTimeout(() => {
            createParticleExplosion(pos.x, pos.y, CELEBRATION_PARTICLES, 15);
        }, index * 200);
    });
}

/**
 * Uppdaterar level-indikatorn med animation
 */
export function updateLevelIndicator(level: number): void {
    const indicator = document.getElementById('current-level-text');
    if (indicator) {
        indicator.style.transform = 'scale(1.2)';
        indicator.textContent = `Bana ${level}`;
        setTimeout(() => {
            indicator.style.transform = 'scale(1)';
        }, 300);
    }
}
