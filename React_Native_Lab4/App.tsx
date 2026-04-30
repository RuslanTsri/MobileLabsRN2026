import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import FileManagerScreen from './src/screens/FileManagerScreen';
import EditorScreen from './src/screens/EditorScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#fff' }, headerTintColor: '#1f2937' }}>
          <Stack.Screen name="FileManager" component={FileManagerScreen} options={{ title: 'Файловий Менеджер' }} />
          <Stack.Screen name="Editor" component={EditorScreen} />
        </Stack.Navigator>
      </NavigationContainer>
  );
}