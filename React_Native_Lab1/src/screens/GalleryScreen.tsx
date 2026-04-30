import React from 'react';
import { View, StyleSheet, FlatList, Image } from 'react-native';
import Footer from '../components/Footer';

interface GalleryImage {
    id: string;
    url: string;
}

const GALLERY_DATA: GalleryImage[] = [
    { id: '1', url: 'https://picsum.photos/400/400?random=1' },
    { id: '2', url: 'https://picsum.photos/400/400?random=2' },
    { id: '3', url: 'https://picsum.photos/400/400?random=3' },
    { id: '4', url: 'https://picsum.photos/400/400?random=4' },
    { id: '5', url: 'https://picsum.photos/400/400?random=5' },
    { id: '6', url: 'https://picsum.photos/400/400?random=6' },
];

const GalleryScreen: React.FC = () => {

    const renderImage = ({ item }: { item: GalleryImage }) => (
        <Image style={styles.image} source={{ uri: item.url }} />
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={GALLERY_DATA}
                keyExtractor={(item) => item.id}
                renderItem={renderImage}
                numColumns={2}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.galleryContent}
                showsVerticalScrollIndicator={false}
            />
            <Footer />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff'
    },
    galleryContent: {
        padding: 15,
    },
    row: {
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    image: {
        width: '48%',
        aspectRatio: 1,
        borderRadius: 10,
        backgroundColor: '#f0f0f0',
    },
});

export default GalleryScreen;