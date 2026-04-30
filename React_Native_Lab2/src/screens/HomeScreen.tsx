import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import Footer from '../components/Footer';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { NewsStackParamList } from '../navigation/types';

interface NewsItem {
    id: string;
    title: string;
    date: string;
    description: string;
    imageUrl: string;
}

const generateNews = (startIndex: number, count: number): NewsItem[] => {
    return Array.from({ length: count }).map((_, i) => ({
        id: (startIndex + i).toString(),
        title: `Новина №${startIndex + i} - React Native`,
        date: `20 Квітня 2026`,
        description: `Це детальний опис новини під номером ${startIndex + i}. Тут написано багато цікавого про Житомирську політехніку.`,
        imageUrl: `https://picsum.photos/200/200?random=${startIndex + i}`,
    }));
};

const HomeScreen: React.FC = () => {
    const [data, setData] = useState<NewsItem[]>(generateNews(1, 10));
    const [refreshing, setRefreshing] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);

    // Pull-to-Refresh
    const navigation = useNavigation<StackNavigationProp<NewsStackParamList>>();
    const handleRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setData(generateNews(1, 10));
            setRefreshing(false);
        }, 1500);
    };

    const handleLoadMore = () => {
        if (loadingMore) return;
        setLoadingMore(true);
        setTimeout(() => {
            setData((prev) => [...prev, ...generateNews(prev.length + 1, 5)]);
            setLoadingMore(false);
        }, 1000);
    };

    const renderNewsItem = ({ item }: { item: NewsItem }) => (
        <TouchableOpacity
            style={styles.newsCard}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('Details', item)}
        >
            <Image source={{ uri: item.imageUrl }} style={styles.newsImage} />
            <View style={styles.newsContent}>
                <Text style={styles.newsTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.newsDate}>{item.date}</Text>
                <Text style={styles.newsDescription} numberOfLines={2}>{item.description}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <FlatList
                    data={data}
                    keyExtractor={(item) => item.id}
                    renderItem={renderNewsItem}

                    style={{ flex: 1, width: '100%', height: '100%' }}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}

                    ListHeaderComponent={() => <Text style={styles.pageTitle}>Стрічка новин</Text>}
                    ListFooterComponent={() => loadingMore ? <ActivityIndicator size="large" color="#1976d2" style={{margin: 20}}/> : null}
                    ItemSeparatorComponent={() => <View style={styles.separator} />}

                    refreshing={refreshing}
                    onRefresh={handleRefresh}
                    onEndReached={handleLoadMore}
                    onEndReachedThreshold={0.5}

                    initialNumToRender={10}
                    maxToRenderPerBatch={5}
                    windowSize={5}
                />
            </View>
            <Footer />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    content: { flex: 1 },
    pageTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, paddingTop: 15, color: '#333' },
    listContainer: { paddingHorizontal: 20, flexGrow: 1, paddingBottom: 40 },

    separator: { height: 5 },

    newsCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 10,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    newsImage: { width: 80, height: 80, borderRadius: 8, backgroundColor: '#e0e0e0' },
    newsContent: { flex: 1, marginLeft: 12, justifyContent: 'center' },
    newsTitle: { fontSize: 16, fontWeight: 'bold', color: '#222', marginBottom: 2 },
    newsDate: { fontSize: 12, color: '#1976d2', marginBottom: 4, fontWeight: '500' },
    newsDescription: { fontSize: 14, color: '#666', lineHeight: 18 },
});

export default HomeScreen;