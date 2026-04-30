import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import Footer from '../components/Footer';

const ProfileScreen: React.FC = () => {
    return (
        <View style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.content}
            >
                <ScrollView contentContainerStyle={{flexGrow: 1, justifyContent: 'center'}}>
                    <Text style={styles.title}>Реєстрація</Text>

                    <TextInput style={styles.input} placeholder="Електронна пошта" keyboardType="email-address" autoCapitalize="none" />
                    <TextInput style={styles.input} placeholder="Пароль" secureTextEntry />
                    <TextInput style={styles.input} placeholder="Пароль (ще раз)" secureTextEntry />
                    <TextInput style={styles.input} placeholder="Прізвище" />
                    <TextInput style={styles.input} placeholder="Ім'я" />

                    <TouchableOpacity style={styles.button}>
                        <Text style={styles.buttonText}>Зареєструватися</Text>
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>
            <Footer />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    content: { flex: 1, padding: 20 },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#333' },
    input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 15, fontSize: 16, backgroundColor: '#f9f9f9' },
    button: { backgroundColor: '#1976d2', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});

export default ProfileScreen;