import { Redirect, Stack } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { Text } from 'react-native';

export default function AppLayout() {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <Redirect href="/login" />;
    }

    return (
        <Stack screenOptions={{
            headerStyle: { backgroundColor: '#fff' },
            headerShadowVisible: false,
            headerTitleStyle: { fontWeight: 'bold' }
        }}>
            <Stack.Screen name="index" options={{ title: 'Каталог товарів' }} />
            <Stack.Screen name="details/[id]" options={{ title: 'Деталі товару' }} />
        </Stack>
    );
}