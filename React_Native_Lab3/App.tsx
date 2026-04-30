import 'react-native-gesture-handler';
import React from 'react';
import { StyleSheet, View, Text, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { SlideInUp, SlideOutUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

import { GameProvider, useGame } from './src/context/GameContext';
import MainScreen from './src/screens/MainScreen';
import ChallengesScreen from './src/screens/ChallengesScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const Drawer = createDrawerNavigator();


const ToastNotification = () => {
    const { toastMessage } = useGame();

    if (!toastMessage) return null;

    return (
        <Animated.View
            entering={SlideInUp}
            exiting={SlideOutUp}
            style={styles.toastContainer}
        >
            <View style={styles.toastContent}>
                <View style={styles.iconCircle}>
                    <Ionicons name="trophy" size={24} color="#f59e0b" />
                </View>
                <View style={styles.textWrap}>
                    <Text style={styles.toastTitle}>Досягнення відкрито!</Text>
                    <Text style={styles.toastMessage}>{toastMessage}</Text>
                </View>
            </View>
        </Animated.View>
    );
};

const RootNavigator = () => {
    const { isDarkMode } = useGame();

    return (
        <Drawer.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: isDarkMode ? '#1f2937' : '#ffffff' },
                headerTintColor: isDarkMode ? '#ffffff' : '#000000',
                drawerStyle: { backgroundColor: isDarkMode ? '#1f2937' : '#ffffff' },
                drawerActiveTintColor: '#3b82f6',
                drawerInactiveTintColor: isDarkMode ? '#9ca3af' : '#4b5563',
            }}
        >
            <Drawer.Screen name="Клікер" component={MainScreen} />
            <Drawer.Screen name="Завдання" component={ChallengesScreen} />
            <Drawer.Screen name="Налаштування" component={SettingsScreen} />
        </Drawer.Navigator>
    );
};

export default function App() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <GameProvider>
                <NavigationContainer>
                    <RootNavigator />
                    <ToastNotification />
                </NavigationContainer>
            </GameProvider>
        </GestureHandlerRootView>
    );
}

// Стилі для шторки
const styles = StyleSheet.create({
    toastContainer: {
        position: 'absolute',
        top: Platform.OS === 'ios' ? 60 : 40,
        left: 20,
        right: 20,
        zIndex: 9999,
    },
    toastContent: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1f2937',
        padding: 16,
        borderRadius: 20,
        elevation: 10,
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 15,
        shadowOffset: { width: 0, height: 8 },
        borderWidth: 1,
        borderColor: '#374151'
    },
    iconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#fef3c7',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },
    textWrap: {
        flex: 1,
    },
    toastTitle: {
        color: '#fcd34d',
        fontWeight: 'bold',
        fontSize: 14,
        marginBottom: 3,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    toastMessage: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '600'
    }
});