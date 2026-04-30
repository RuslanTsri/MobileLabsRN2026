import React, { useState, useEffect } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import * as fsHelper from '../utils/fsHelper';

const EditorScreen: React.FC = () => {
    const route = useRoute<any>();
    const navigation = useNavigation();
    const { path, name } = route.params;

    const [content, setContent] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        navigation.setOptions({ title: name });
        loadFile();
    }, []);

    const loadFile = async () => {
        try {
            const text = await fsHelper.readText(path);
            setContent(text);
        } catch (e) {
            console.log(e);
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        await fsHelper.writeText(path, content);
        setIsSaving(false);
        if (window.alert) window.alert('Збережено!');
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.editor}
                multiline
                textAlignVertical="top"
                value={content}
                onChangeText={setContent}
                placeholder="Почніть писати тут..."
            />
            <TouchableOpacity
                style={[styles.saveBtn, isSaving && styles.disabledBtn]}
                onPress={handleSave}
                disabled={isSaving}
            >
                <Text style={styles.saveText}>{isSaving ? 'Збереження...' : 'Зберегти зміни'}</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f9fafb', padding: 15 },
    editor: { flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: 15, fontSize: 16, color: '#1f2937', elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5 },
    saveBtn: { backgroundColor: '#10b981', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 15 },
    disabledBtn: { backgroundColor: '#9ca3af' },
    saveText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});

export default EditorScreen;