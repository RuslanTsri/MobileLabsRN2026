import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { PRODUCTS, Product } from '../../data/products';

export default function CatalogScreen() {
    const { logout } = useAuth();

    const renderItem = ({ item }: { item: Product }) => (
        <Link href={{ pathname: "/details/[id]", params: { id: item.id } }} asChild>
            <TouchableOpacity style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={styles.info}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.price}>${item.price}</Text>
                </View>
            </TouchableOpacity>
        </Link>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={PRODUCTS}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
            />

            <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
                <Text style={styles.logoutText}>Вийти з акаунту</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f3f4f6' },
    list: { padding: 16 },
    card: { backgroundColor: '#fff', borderRadius: 16, marginBottom: 16, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
    image: { width: '100%', height: 200 },
    info: { padding: 15 },
    name: { fontSize: 18, fontWeight: 'bold', color: '#111827' },
    price: { fontSize: 16, color: '#3b82f6', fontWeight: 'bold', marginTop: 5 },
    logoutBtn: { margin: 16, padding: 16, backgroundColor: '#ef4444', borderRadius: 12, alignItems: 'center' },
    logoutText: { color: '#fff', fontWeight: 'bold' }
});