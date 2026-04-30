import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useGame } from '../context/GameContext';
import { Gesture, GestureDetector, Directions } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, runOnJS } from 'react-native-reanimated';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const MainScreen: React.FC = () => {
    const { score, addScore, updateChallenge, isDarkMode } = useGame();

    const offset = useSharedValue({ x: 0, y: 0 });
    const scale = useSharedValue(1);

    const singleTap = Gesture.Tap().onStart(() => { scale.value = withSpring(0.9); }).onEnd(() => {
        scale.value = withSpring(1); runOnJS(addScore)(1); runOnJS(updateChallenge)('tap10');
    });
    const doubleTap = Gesture.Tap().numberOfTaps(2).onEnd(() => {
        runOnJS(addScore)(2); runOnJS(updateChallenge)('double5');
    });
    const longPress = Gesture.LongPress().minDuration(3000).onStart(() => { scale.value = withSpring(1.1); }).onEnd(() => {
        scale.value = withSpring(1); runOnJS(addScore)(5); runOnJS(updateChallenge)('hold3');
    });
    const pan = Gesture.Pan().onChange((event) => {
        offset.value = { x: offset.value.x + event.changeX, y: offset.value.y + event.changeY };
    }).onEnd(() => {
        runOnJS(updateChallenge)('drag'); offset.value = withSpring({ x: 0, y: 0 });
    });
    const swipeRight = Gesture.Fling().direction(Directions.RIGHT).onEnd(() => {
        runOnJS(addScore)(10); runOnJS(updateChallenge)('swipeRight');
    });
    const swipeLeft = Gesture.Fling().direction(Directions.LEFT).onEnd(() => {
        runOnJS(addScore)(10); runOnJS(updateChallenge)('swipeLeft');
    });
    const pinch = Gesture.Pinch().onChange((event) => { scale.value = event.scale; }).onEnd(() => {
        scale.value = withSpring(1); runOnJS(addScore)(3); runOnJS(updateChallenge)('pinch');
    });

    const taps = Gesture.Exclusive(doubleTap, singleTap);
    const composed = Gesture.Simultaneous(taps, longPress, pan, swipeRight, swipeLeft, pinch);

    const animatedStyles = useAnimatedStyle(() => ({
        transform: [{ translateX: offset.value.x }, { translateY: offset.value.y }, { scale: scale.value }],
    }));

    const LegendRow = ({ icon, color, text }: { icon: any, color: string, text: string }) => (
        <View style={styles.legendRow}>
            <MaterialCommunityIcons name={icon} size={22} color={color} style={{ width: 35 }} />
            <Text style={[styles.legendText, isDarkMode && styles.textDark]}>{text}</Text>
        </View>
    );

    return (
        <View style={[styles.container, isDarkMode && styles.containerDark]}>
            {/* Табло SCORE */}
            <View style={[styles.scoreCard, isDarkMode && styles.cardDark]}>
                <Text style={styles.scoreLabel}>SCORE</Text>
                <Text style={styles.scoreValue}>{score}</Text>
            </View>

            {/* Клікер з обідком */}
            <View style={styles.clickerOuter}>
                <GestureDetector gesture={composed}>
                    <Animated.View style={[styles.clickerInner, animatedStyles]}>
                        <Ionicons name="hand-left" size={44} color="white" />
                        <Text style={styles.clickerText}>TAP ME</Text>
                    </Animated.View>
                </GestureDetector>
            </View>

            {/* Легенда знизу */}
            <View style={[styles.legendCard, isDarkMode && styles.cardDark]}>
                <LegendRow icon="gesture-tap" color="#00b4d8" text="Tap: +1 point" />
                <LegendRow icon="gesture-double-tap" color="#fb8500" text="Double-tap: +2 points" />
                <LegendRow icon="gesture-tap-hold" color="#8338ec" text="Long-press (3s): +5 points" />
                <LegendRow icon="gesture-swipe" color="#ff4d6d" text="Swipe: +10 random points" />
                <LegendRow icon="gesture-pinch" color="#06d6a0" text="Pinch: +3 points" />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', backgroundColor: '#f4f7f9', paddingTop: 50 },
    containerDark: { backgroundColor: '#111827' },
    scoreCard: { backgroundColor: '#fff', paddingVertical: 20, paddingHorizontal: 60, borderRadius: 20, alignItems: 'center', elevation: 5, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 15, shadowOffset: { width: 0, height: 5 }, marginBottom: 60 },
    cardDark: { backgroundColor: '#1f2937' },
    scoreLabel: { fontSize: 13, fontWeight: 'bold', color: '#9ca3af', letterSpacing: 2, marginBottom: 5 },
    scoreValue: { fontSize: 56, fontWeight: '900', color: '#00b4d8' },
    clickerOuter: { padding: 15, borderRadius: 999, backgroundColor: '#caf0f8', elevation: 15, shadowColor: '#00b4d8', shadowOpacity: 0.3, shadowRadius: 20, shadowOffset: { width: 0, height: 10 } },
    clickerInner: { width: 160, height: 160, borderRadius: 80, backgroundColor: '#00b4d8', alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderColor: '#90e0ef' },
    clickerText: { color: '#fff', fontWeight: 'bold', fontSize: 18, marginTop: 8, letterSpacing: 1 },
    legendCard: { position: 'absolute', bottom: 30, width: '90%', backgroundColor: '#fff', padding: 20, borderRadius: 24, elevation: 8, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 15, shadowOffset: { width: 0, height: 5 } },
    legendRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
    legendText: { fontSize: 15, color: '#4b5563', fontWeight: '500' },
    textDark: { color: '#e5e7eb' }
});

export default MainScreen;