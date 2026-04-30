import 'react-native-gesture-handler'; // Обов'язково має бути найпершим рядком!
import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons'; // Векторна бібліотека іконок
import { NavigationContainer, useNavigation, DrawerActions } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import DrawerNavigator from './src/navigation/DrawerNavigator'; // Створимо його в наступному кроці

// Виносимо хедер в окремий компонент, щоб мати доступ до useNavigation
const AppHeader: React.FC = () => {
    const navigation = useNavigation<any>();

    return (
        <View style={styles.header}>
            <TouchableOpacity
                style={styles.menuButton}
                onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            >
                <Ionicons name="menu" size={32} color="#333" />
            </TouchableOpacity>

            <Image
                source={require('./assets/logo.png')}
                style={styles.logo}
                contentFit="contain"
            />

            <View style={styles.textContainer}>
                <Text style={styles.headerTitle}></Text>
                <Text style={styles.headerSubtitle}></Text>
            </View>
        </View>
    );
};

const App: React.FC = () => {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <NavigationContainer>
                    <SafeAreaView style={styles.safeArea}>
                        <AppHeader />
                        <DrawerNavigator />
                    </SafeAreaView>
                </NavigationContainer>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#fff' },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 15,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee'
    },
    menuButton: {
        marginRight: 15,
    },
    logo: { width: 140, height: 40 },
    textContainer: { flex: 1, justifyContent: 'center' },
    headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
    headerSubtitle: { fontSize: 14, color: '#666' },
});

export default App;