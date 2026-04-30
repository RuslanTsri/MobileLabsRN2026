import React from 'react';
import { View, Text, Switch, FlatList, StyleSheet } from 'react-native';
import { useGame, Challenge } from '../context/GameContext';

const SettingsScreen: React.FC = () => {
    const { isDarkMode, toggleTheme, challenges } = useGame();

    const renderChallengeStatus = ({ item }: { item: Challenge }) => (
        <View style={[styles.card, isDarkMode && styles.cardDark]}>
            <View style={styles.textContainer}>
                <Text style={[styles.title, isDarkMode && styles.textDark]}>
                    {item.title}
                </Text>
                <Text style={[styles.subtitle, isDarkMode && styles.subtitleDark]}>
                    Прогрес: {item.current} / {item.target}
                </Text>
            </View>

            {/* Статус виконання (Бейдж) */}
            <View style={[styles.badge, item.completed ? styles.badgeCompleted : styles.badgeProgress]}>
                <Text style={styles.badgeText}>
                    {item.completed ? 'Виконано' : 'В процесі'}
                </Text>
            </View>
        </View>
    );

    return (
        <View style={[styles.container, isDarkMode && styles.containerDark]}>

            {/* Блок перемикання теми */}
            <View style={[styles.switchContainer, isDarkMode && styles.cardDark]}>
                <Text style={[styles.switchText, isDarkMode && styles.textDark]}>
                    Темна тема
                </Text>
                <Switch
                    value={isDarkMode}
                    onValueChange={toggleTheme}
                    trackColor={{ false: '#d1d5db', true: '#3b82f6' }}
                    thumbColor={isDarkMode ? '#ffffff' : '#f3f4f6'}
                />
            </View>

            <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
                Статус завдань
            </Text>

            {/* Список завдань та їх статусів */}
            <FlatList
                data={challenges}
                keyExtractor={(item) => item.id}
                renderItem={renderChallengeStatus}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 30 }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f4f7f9' },
    containerDark: { backgroundColor: '#111827' },

    switchContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 18,
        borderRadius: 20,
        marginBottom: 24,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 }
    },
    switchText: { fontSize: 18, fontWeight: '800', color: '#1f2937' },

    sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#1f2937', marginBottom: 16, marginLeft: 4 },

    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 16,
        marginBottom: 12,
        borderRadius: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.04,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 }
    },
    cardDark: { backgroundColor: '#1f2937' },

    textContainer: { flex: 1, marginRight: 10 },
    title: { fontSize: 15, fontWeight: 'bold', color: '#374151', marginBottom: 4 },
    textDark: { color: '#f3f4f6' },
    subtitle: { fontSize: 13, color: '#6b7280' },
    subtitleDark: { color: '#9ca3af' },

    badge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
    badgeCompleted: { backgroundColor: '#10b981' },
    badgeProgress: { backgroundColor: '#f97316' },
    badgeText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 0.5
    },
});

export default SettingsScreen;