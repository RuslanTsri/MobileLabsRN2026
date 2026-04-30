import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Modal } from 'react-native';
import { doc, getDoc, setDoc, deleteDoc } from 'firebase/firestore';
import { EmailAuthProvider, reauthenticateWithCredential, deleteUser } from 'firebase/auth';
import { db } from '../../firebaseConfig';
import { useAuth } from '../../context/AuthContext';

export default function ProfileScreen() {
    const { user, logout } = useAuth();
    const [profile, setProfile] = useState({ name: '', age: '', city: '' });
    const [passwordForDelete, setPasswordForDelete] = useState('');
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            if (!user) return;
            const docRef = doc(db, 'users', user.uid);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) setProfile(docSnap.data() as any);
        };
        fetchProfile();
    }, [user]);

    const saveProfile = async () => {
        if (!user) return;
        try {
            await setDoc(doc(db, 'users', user.uid), profile);
            Alert.alert('Успіх', 'Дані збережено!');
        } catch (e: any) {
            Alert.alert('Помилка', e.message);
        }
    };

    const handleDeleteAccount = async () => {
        if (!user || !user.email) return;
        try {
            const credential = EmailAuthProvider.credential(user.email, passwordForDelete);
            await reauthenticateWithCredential(user, credential);

            await deleteDoc(doc(db, 'users', user.uid));

            await deleteUser(user);
            Alert.alert('Видалено', 'Акаунт успішно видалено');
        } catch (e: any) {
            Alert.alert('Помилка видалення', e.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Ваш Профіль</Text>

            <TextInput style={styles.input} placeholder="Ім'я" value={profile.name} onChangeText={(t) => setProfile({...profile, name: t})} />
            <TextInput style={styles.input} placeholder="Вік" value={profile.age} keyboardType="numeric" onChangeText={(t) => setProfile({...profile, age: t})} />
            <TextInput style={styles.input} placeholder="Місто" value={profile.city} onChangeText={(t) => setProfile({...profile, city: t})} />

            <TouchableOpacity style={styles.btnSave} onPress={saveProfile}><Text style={styles.btnText}>Зберегти дані</Text></TouchableOpacity>
            <TouchableOpacity style={styles.btnLogout} onPress={logout}><Text style={styles.btnText}>Вийти</Text></TouchableOpacity>
            <TouchableOpacity style={styles.btnDelete} onPress={() => setModalVisible(true)}><Text style={styles.btnText}>Видалити акаунт</Text></TouchableOpacity>

            <Modal visible={modalVisible} transparent animationType="slide">
                <View style={styles.modalBg}>
                    <View style={styles.modalCard}>
                        <Text style={{fontSize: 18, fontWeight: 'bold', marginBottom: 10}}>Підтвердіть видалення</Text>
                        <Text style={{marginBottom: 10}}>Введіть ваш пароль для підтвердження:</Text>
                        <TextInput style={styles.input} secureTextEntry placeholder="Пароль" value={passwordForDelete} onChangeText={setPasswordForDelete} />
                        <TouchableOpacity style={styles.btnDelete} onPress={handleDeleteAccount}><Text style={styles.btnText}>Остаточно видалити</Text></TouchableOpacity>
                        <TouchableOpacity style={[styles.btnLogout, {marginTop: 10}]} onPress={() => setModalVisible(false)}><Text style={styles.btnText}>Скасувати</Text></TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 15, borderRadius: 10, marginBottom: 15 },
    btnSave: { backgroundColor: '#3b82f6', padding: 15, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
    btnLogout: { backgroundColor: '#6b7280', padding: 15, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
    btnDelete: { backgroundColor: '#ef4444', padding: 15, borderRadius: 10, alignItems: 'center' },
    btnText: { color: '#fff', fontWeight: 'bold' },
    modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
    modalCard: { backgroundColor: '#fff', padding: 20, borderRadius: 10 }
});