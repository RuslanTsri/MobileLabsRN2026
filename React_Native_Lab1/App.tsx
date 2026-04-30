import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import AppNavigator from './src/navigation/AppNavigator';

const App: React.FC = () => {
    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>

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

                <AppNavigator />

            </SafeAreaView>
        </SafeAreaProvider>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#fff' },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 0,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee'
    },
    logo: {
        width: 160,
        height: 40,

    },
    textContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
    headerSubtitle: { fontSize: 14, color: '#666' },
});

export default App;