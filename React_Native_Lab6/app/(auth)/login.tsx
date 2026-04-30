import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Link } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebaseConfig';
import { useAuth } from '../../context/AuthContext';

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { resetPassword } = useAuth();

    const handleLogin = async () => {
        try {
            await signInWithEmailAndPassword(auth, email, password);
        } catch (e: any) {
            Alert.alert('Помилка', e.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Вхід</Text>
            <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
            <TextInput style={styles.input} placeholder="Пароль" value={password} onChangeText={setPassword} secureTextEntry />

            <TouchableOpacity style={styles.btn} onPress={handleLogin}><Text style={styles.btnText}>Увійти</Text></TouchableOpacity>

            <TouchableOpacity onPress={() => resetPassword(email)} style={{ marginTop: 15 }}>
                <Text style={styles.link}>Забули пароль?</Text>
            </TouchableOpacity>

            <Link href="/(auth)/register" style={[styles.link, { marginTop: 15 }]}><Text>Немає акаунту? Реєстрація</Text></Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20 },
    title: { fontSize: 32, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 15, borderRadius: 10, marginBottom: 15 },
    btn: { backgroundColor: '#3b82f6', padding: 15, borderRadius: 10, alignItems: 'center' },
    btnText: { color: '#fff', fontWeight: 'bold' },
    link: { color: '#3b82f6', textAlign: 'center' }
});