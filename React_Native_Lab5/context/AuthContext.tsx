import React, { createContext, useState, useContext, ReactNode } from 'react';
import { useRouter } from 'expo-router'; // Імпортуємо роутер

interface AuthContextType {
    isAuthenticated: boolean;
    login: (email?: string, password?: string) => void;
    register: (email?: string, password?: string, name?: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const router = useRouter(); // Ініціалізуємо роутер

    const login = (email?: string, password?: string) => {
        console.log("Спроба входу:", email); // Лог для перевірки
        if (email && password) {
            setIsAuthenticated(true);
            // Після зміни стану відправляємо користувача в основну групу
            router.replace('/(app)');
        } else {
            alert("Введіть email та пароль");
        }
    };

    const register = (email?: string, password?: string, name?: string) => {
        console.log("Спроба реєстрації:", name);
        if (email && password && name) {
            setIsAuthenticated(true);
            router.replace('/(app)');
        } else {
            alert("Заповніть всі поля");
        }
    };

    const logout = () => {
        setIsAuthenticated(false);
        router.replace('/login');
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) throw new Error('useAuth must be used within an AuthProvider');
    return context;
};