import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useGame, Challenge } from '../context/GameContext';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const ChallengesScreen: React.FC = () => {
    const { challenges, isDarkMode } = useGame();

    const getChallengeIcon = (id: string) => {
        switch (id) {
            case 'tap10': return { icon: 'gesture-tap', color: '#f97316', bg: '#ffedd5' };
            case 'double5': return { icon: 'gesture-double-tap', color: '#3b82f6', bg: '#dbeafe' };
            case 'hold3': return { icon: 'gesture-tap-hold', color: '#a855f7', bg: '#f3e8ff' };
            case 'drag': return { icon: 'cursor-move', color: '#22c55e', bg: '#dcfce7' };
            case 'swipeRight': return { icon: 'gesture-swipe-right', color: '#f97316', bg: '#ffedd5' };
            case 'swipeLeft': return { icon: 'gesture-swipe-left', color: '#3b82f6', bg: '#dbeafe' };
            case 'pinch': return { icon: 'gesture-pinch', color: '#ec4899', bg: '#fce7f3' };
            default: return { icon: 'star', color: '#eab308', bg: '#fef9c3' };
        }
    };

    const renderChallenge = ({ item }: { item: Challenge }) => {
        const styleInfo = getChallengeIcon(item.id);
        const progressPercentage = Math.min((item.current / item.target) * 100, 100);

        return (
            <View style={[
                styles.card,
                isDarkMode && styles.cardDark,
                item.completed && (isDarkMode ? styles.cardCompletedDark : styles.cardCompleted)
            ]}>
                {/* Іконка зліва */}
                <View style={[styles.iconWrapper, { backgroundColor: styleInfo.bg }]}>
                    <MaterialCommunityIcons name={styleInfo.icon as any} size={28} color={styleInfo.color} />
                </View>

                {/* Текст та Прогрес-бар */}
                <View style={styles.textContainer}>
                    <Text style={[styles.title, isDarkMode && styles.textDark]}>{item.title}</Text>
                    <Text style={[styles.description, isDarkMode && styles.descDark]}>{item.description}</Text>

                    {/* Прогрес-бар */}
                    {!item.completed && (
                        <View style={styles.progressRow}>
                            <View style={styles.progressBarBg}>
                                <View style={[styles.progressBarFill, { width: `${progressPercentage}%`, backgroundColor: styleInfo.color }]} />
                            </View>
                            <Text style={styles.progressText}>{item.current}/{item.target}</Text>
                        </View>
                    )}
                </View>

                {/* Статус */}
                <View style={styles.statusIcon}>
                    {item.completed ? (
                        <Ionicons name="checkmark-circle" size={32} color="#10b981" />
                    ) : (
                        <View style={styles.emptyCircle} />
                    )}
                </View>
            </View>
        );
    };

    return (
        <View style={[styles.container, isDarkMode && styles.containerDark]}>
            <FlatList
                data={challenges}
                keyExtractor={(item) => item.id}
                renderItem={renderChallenge}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 30 }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f4f7f9', paddingTop: 20 },
    containerDark: { backgroundColor: '#111827' },
    card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', marginHorizontal: 20, marginBottom: 16, padding: 18, borderRadius: 24, elevation: 4, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } },
    cardDark: { backgroundColor: '#1f2937' },
    cardCompleted: { backgroundColor: '#f0fdf4', borderColor: '#bbf7d0', borderWidth: 1 },
    cardCompletedDark: { backgroundColor: '#064e3b', borderColor: '#047857', borderWidth: 1 },
    iconWrapper: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center', marginRight: 16 },
    textContainer: { flex: 1, marginRight: 12 },
    title: { fontSize: 16, fontWeight: '800', color: '#1f2937', marginBottom: 4 },
    textDark: { color: '#f3f4f6' },
    description: { fontSize: 13, color: '#6b7280', marginBottom: 12 },
    descDark: { color: '#9ca3af' },
    progressRow: { flexDirection: 'row', alignItems: 'center' },
    progressBarBg: { flex: 1, height: 8, backgroundColor: '#e5e7eb', borderRadius: 4, marginRight: 10, overflow: 'hidden' },
    progressBarFill: { height: '100%', borderRadius: 4 },
    progressText: { fontSize: 12, color: '#9ca3af', fontWeight: 'bold' },
    statusIcon: { justifyContent: 'center', alignItems: 'center' },
    emptyCircle: { width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: '#d1d5db' }
});

export default ChallengesScreen;