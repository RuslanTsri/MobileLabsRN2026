import React from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';
import Footer from '../components/Footer';

interface NewsItem {
    id: string;
    title: string;
    date: string;
    description: string;
    imageUrl: string;
}

const NEWS_DATA: NewsItem[] = [
    {
        id: '1',
        title: 'Оновлення React Native 0.74',
        date: '28 Квітня 2026',
        description: 'Вийшла нова версія фреймворку з покращеною продуктивністю та новою архітектурою.',
        imageUrl: 'https://picsum.photos/200/200?random=10',
    },
    {
        id: '2',
        title: 'Університетський Хакатон',
        date: '25 Квітня 2026',
        description: 'Студенти Житомирської політехніки посіли перше місце на всеукраїнському ІТ-хакатоні.',
        imageUrl: 'https://picsum.photos/200/200?random=11',
    },
    {
        id: '3',
        title: 'Нова бібліотека для анімацій',
        date: '20 Квітня 2026',
        description: 'Розробники представили новий інструмент для плавних 60fps анімацій у мобільних додатках.',
        imageUrl: 'https://picsum.photos/200/200?random=12',
    },
    {
        id: '4',
        title: 'Зустріч з роботодавцями',
        date: '15 Квітня 2026',
        description: 'Наступного тижня відбудеться ярмарок вакансій для студентів факультету ІК.',
        imageUrl: 'https://picsum.photos/200/200?random=13',
    },
];

const HomeScreen: React.FC = () => {

    const renderNewsItem = ({ item }: { item: NewsItem }) => (
        <View style={styles.newsCard}>
            {/* Фото зліва */}
            <Image source={{ uri: item.imageUrl }} style={styles.newsImage} />

            {/* Текстовий блок справа */}
            <View style={styles.newsContent}>
                <Text style={styles.newsTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.newsDate}>{item.date}</Text>
                <Text style={styles.newsDescription} numberOfLines={2}>{item.description}</Text>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.pageTitle}>Останні новини</Text>

                <FlatList
                    data={NEWS_DATA}
                    keyExtractor={(item) => item.id}
                    renderItem={renderNewsItem}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.listContainer}
                />
            </View>
            <Footer />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5'
    },
    content: {
        flex: 1,
        paddingTop: 15,
    },
    pageTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 15,
        paddingHorizontal: 20,
        color: '#333'
    },
    listContainer: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },

    newsCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 10,
        marginBottom: 15,
        // Тіні для iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    newsImage: {
        width: 80,
        height: 80,
        borderRadius: 8,
        backgroundColor: '#e0e0e0',
    },
    newsContent: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'center',
    },
    newsTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#222',
        marginBottom: 2,
    },
    newsDate: {
        fontSize: 12,
        color: '#1976d2',
        marginBottom: 4,
        fontWeight: '500',
    },
    newsDescription: {
        fontSize: 14,
        color: '#666',
        lineHeight: 18,
    },
});

export default HomeScreen;