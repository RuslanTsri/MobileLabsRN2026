import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import NewsStackNavigator from './NewsStackNavigator';
import GalleryScreen from '../screens/GalleryScreen';
import ProfileScreen from '../screens/ProfileScreen';

export type RootTabParamList = {
    Головна: undefined;
    Фотогалерея: undefined;
    Профіль: undefined;
};

const Tab = createMaterialTopTabNavigator<RootTabParamList>();

const AppNavigator: React.FC = () => {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={{
                    tabBarLabelStyle: { fontSize: 12, fontWeight: 'bold' },
                    tabBarIndicatorStyle: { backgroundColor: '#1976d2' },
                    tabBarActiveTintColor: '#1976d2',
                    tabBarInactiveTintColor: 'gray',
                }}
            >
                <Tab.Screen name="Головна" component={NewsStackNavigator} />
                <Tab.Screen name="Фотогалерея" component={GalleryScreen} />
                <Tab.Screen name="Профіль" component={ProfileScreen} />
            </Tab.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;