import React from 'react';
import { View, Text, Image, StyleSheet, Platform } from 'react-native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';

import NewsStackNavigator from './NewsStackNavigator';
import ContactsScreen from '../screens/ContactsScreen';

import GalleryScreen from '../screens/GalleryScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props: any) => {
    return (
        <DrawerContentScrollView {...props}>
            <View style={styles.drawerHeader}>
                <Image source={{ uri: 'https://picsum.photos/150' }} style={styles.avatar} />
                <Text style={styles.name}>Цимбалюк Руслан</Text>
                <Text style={styles.group}>Група ІПЗ-23-4</Text>
            </View>
            <DrawerItemList {...props} />
        </DrawerContentScrollView>
    );
};

const DrawerNavigator: React.FC = () => {
    return (
        <Drawer.Navigator
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={{
                headerShown: false,
                swipeEnabled: Platform.OS !== 'web',
                drawerActiveTintColor: '#1976d2',
            }}
        >
            {/* Пункти з другої лаби */}
            <Drawer.Screen name="Новини" component={NewsStackNavigator} />
            <Drawer.Screen name="Контакти" component={ContactsScreen} />

            {/* Повертаємо твої пункти з першої лаби */}
            <Drawer.Screen name="Фотогалерея" component={GalleryScreen} />
            <Drawer.Screen name="Профіль" component={ProfileScreen} />
        </Drawer.Navigator>
    );
};

const styles = StyleSheet.create({
    drawerHeader: { padding: 20, backgroundColor: '#f1f1f1', alignItems: 'center', marginBottom: 10 },
    avatar: { width: 90, height: 90, borderRadius: 45, marginBottom: 12 },
    name: { fontSize: 18, fontWeight: 'bold', color: '#333' },
    group: { fontSize: 14, color: '#666', marginTop: 4 },
});

export default DrawerNavigator;