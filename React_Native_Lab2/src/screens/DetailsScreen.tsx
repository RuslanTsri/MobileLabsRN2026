import React, { useLayoutEffect } from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { NewsStackParamList } from '../navigation/types';

type DetailsScreenRouteProp = RouteProp<NewsStackParamList, 'Details'>;
type DetailsNavigationProp = StackNavigationProp<NewsStackParamList, 'Details'>;

const DetailsScreen: React.FC = () => {
    const route = useRoute<DetailsScreenRouteProp>();
    const navigation = useNavigation<DetailsNavigationProp>();

    const { title, date, description, imageUrl } = route.params;

    useLayoutEffect(() => {
        navigation.setOptions({ title: title });
    }, [navigation, title]);

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Image source={{ uri: imageUrl }} style={styles.image} />
            <Text style={styles.date}>{date}</Text>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    content: { padding: 20 },
    image: { width: '100%', height: 250, borderRadius: 12, marginBottom: 15 },
    date: { fontSize: 14, color: '#1976d2', marginBottom: 10, fontWeight: 'bold' },
    title: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 15 },
    description: { fontSize: 16, color: '#555', lineHeight: 24 },
});

export default DetailsScreen;