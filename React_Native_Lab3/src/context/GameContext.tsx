import React, { createContext, useState, useContext, ReactNode } from 'react';

export interface Challenge {
    id: string;
    title: string;
    description: string;
    target: number;
    current: number;
    completed: boolean;
}

interface GameContextType {
    score: number;
    addScore: (points: number) => void;
    challenges: Challenge[];
    updateChallenge: (id: string, amount?: number) => void;
    isDarkMode: boolean;
    toggleTheme: () => void;
    toastMessage: string | null; // Додаємо стан для шторки
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [score, setScore] = useState(0);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    const [challenges, setChallenges] = useState<Challenge[]>([
        { id: 'tap10', title: 'Зробити 10 кліків', description: 'Натиснути на об\'єкт 10 разів', target: 10, current: 0, completed: false },
        { id: 'double5', title: 'Подвійний клік 5 разів', description: 'Використати подвійний клік', target: 5, current: 0, completed: false },
        { id: 'hold3', title: 'Утримувати 3 секунди', description: 'Затиснути об\'єкт на 3 сек', target: 1, current: 0, completed: false },
        { id: 'drag', title: 'Перетягнути об\'єкт', description: 'Змістити об\'єкт по екрану', target: 1, current: 0, completed: false },
        { id: 'swipeRight', title: 'Свайп вправо', description: 'Швидкий свайп вправо', target: 1, current: 0, completed: false },
        { id: 'swipeLeft', title: 'Свайп вліво', description: 'Швидкий свайп вліво', target: 1, current: 0, completed: false },
        { id: 'pinch', title: 'Змінити розмір', description: 'Pinch-жест (щипок)', target: 1, current: 0, completed: false },
        { id: 'score100', title: 'Отримати 100 очок', description: 'Набрати загалом 100 очок', target: 100, current: 0, completed: false },
        { id: 'custom', title: 'Майстер-клікер (Власне)', description: 'Отримати 250 очок', target: 250, current: 0, completed: false },
    ]);

    const toggleTheme = () => setIsDarkMode(!isDarkMode);

    const showToast = (message: string) => {
        setToastMessage(message);
        setTimeout(() => {
            setToastMessage(null);
        }, 3000);
    };

    const updateChallenge = (id: string, amount: number = 1) => {
        setChallenges(prev => {
            let newlyCompletedTitle: string | null = null;

            const newState = prev.map(ch => {
                if (ch.id === id && !ch.completed) {
                    const newCurrent = (id === 'score100' || id === 'custom') ? amount : ch.current + amount;
                    const isCompleted = newCurrent >= ch.target;

                    if (isCompleted) {
                        newlyCompletedTitle = ch.title;
                    }

                    return {
                        ...ch,
                        current: isCompleted ? ch.target : newCurrent,
                        completed: isCompleted
                    };
                }
                return ch;
            });

            if (newlyCompletedTitle) {
                setTimeout(() => showToast(newlyCompletedTitle!), 0);
            }

            return newState;
        });
    };

    const addScore = (points: number) => {
        setScore(prev => {
            const newScore = prev + points;
            updateChallenge('score100', newScore);
            updateChallenge('custom', newScore);
            return newScore;
        });
    };

    return (
        <GameContext.Provider value={{ score, addScore, challenges, updateChallenge, isDarkMode, toggleTheme, toastMessage }}>
            {children}
        </GameContext.Provider>
    );
};

export const useGame = () => {
    const context = useContext(GameContext);
    if (!context) throw new Error('useGame must be used within a GameProvider');
    return context;
};