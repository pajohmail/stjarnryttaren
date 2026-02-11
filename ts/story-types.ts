/**
 * 📚 Typer för Stjärnryttarens Magiska Uppdrag
 */

export interface Choice {
    id: string;
    emoji: string;
    text: string;
    nextScene: string;
    isCorrect?: boolean; // För quiz-frågor
}

export interface Scene {
    id: string;
    level: number;
    emoji: string;
    text: string;
    choices?: Choice[];
    isQuiz?: boolean;
    quizHint?: string;
    isStar?: boolean;
    starMessage?: string;
    isEnding?: boolean;
    nextScene?: string;
}
