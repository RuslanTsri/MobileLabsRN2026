import { useLocalSearchParams } from 'expo-router';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { PRODUCTS } from '../../../data/products';

export default function DetailsScreen() {
    const { id } = useLocalSearchParams();
    const product = PRODUCTS.find((p) => p.id === id);

    if (!product) {
        return <View style={styles.center}><Text>Товар не знайдено</Text></View>;
    }

    return (
        <ScrollView style={styles.container}>
            <Image source={{ uri: product.image }} style={styles.image} />
            <View style={styles.content}>
                <Text style={styles.name}>{product.name}</Text>
                <Text style={styles.price}>${product.price}</Text>
                <View style={styles.divider} />
                <Text style={styles.descriptionTitle}>Опис товару</Text>
                <Text style={styles.description}>{product.description}</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    image: { width: '100%', height: 350 },
    content: { padding: 20 },
    name: { fontSize: 24, fontWeight: 'bold', color: '#111827' },
    price: { fontSize: 22, color: '#3b82f6', fontWeight: 'bold', marginVertical: 10 },
    divider: { height: 1, backgroundColor: '#e5e7eb', marginVertical: 15 },
    descriptionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
    description: { fontSize: 16, color: '#4b5563', lineHeight: 24 },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});