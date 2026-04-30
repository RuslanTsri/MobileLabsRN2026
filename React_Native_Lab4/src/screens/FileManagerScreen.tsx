import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, Modal, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import * as fsHelper from '../utils/fsHelper';

type FileItem = { name: string; isDirectory: boolean; path: string };

const FileManagerScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const [currentPath, setCurrentPath] = useState(fsHelper.getRootPath());
    const [files, setFiles] = useState<FileItem[]>([]);
    const [stats, setStats] = useState({ total: 0, free: 0 });

    // Стейт для модалок
    const [modalVisible, setModalVisible] = useState(false);
    const [infoModalVisible, setInfoModalVisible] = useState(false);
    const [modalType, setModalType] = useState<'folder' | 'file'>('folder');
    const [inputName, setInputName] = useState('');
    const [fileInfo, setFileInfo] = useState<any>(null);

    useEffect(() => {
        loadStats();
        loadFiles(currentPath);
    }, [currentPath]);

    const loadStats = async () => {
        const mem = await fsHelper.getMemoryStats();
        setStats(mem);
    };

    const loadFiles = async (path: string) => {
        try {
            const names = await fsHelper.readDir(path);
            const detailedFiles = await Promise.all(names.map(async (name) => {
                const itemPath = `${path}/${name}`;
                const info = await fsHelper.getInfo(itemPath);
                return { name, isDirectory: info.isDirectory, path: itemPath };
            }));

            detailedFiles.sort((a, b) => {
                if (a.isDirectory === b.isDirectory) return a.name.localeCompare(b.name);
                return a.isDirectory ? -1 : 1; // Папки завжди зверху
            });
            setFiles(detailedFiles);
        } catch (e) {
            console.log(e);
        }
    };

    const handleCreate = async () => {
        if (!inputName.trim()) return;
        const newPath = `${currentPath}/${inputName.trim()}`;

        if (modalType === 'folder') {
            await fsHelper.makeDir(newPath);
        } else {
            const fileName = inputName.endsWith('.txt') ? inputName : `${inputName}.txt`;
            await fsHelper.writeText(`${currentPath}/${fileName}`, 'Новий текстовий файл...');
        }
        setModalVisible(false);
        setInputName('');
        loadFiles(currentPath);
    };

    const handleDelete = async (item: FileItem) => {
        if (window.confirm(`Ви впевнені, що хочете видалити ${item.name}?`)) {
            await fsHelper.deleteItem(item.path);
            loadFiles(currentPath);
        }
    };

    const handleShowInfo = async (item: FileItem) => {
        const info = await fsHelper.getInfo(item.path);
        setFileInfo({
            name: item.name,
            type: item.isDirectory ? 'Папка' : item.name.split('.').pop()?.toUpperCase() || 'Файл',
            size: (info.size / 1024).toFixed(2) + ' KB',
            date: new Date(info.modificationTime * 1000).toLocaleString()
        });
        setInfoModalVisible(true);
    };

    const goBack = () => {
        if (currentPath !== fsHelper.getRootPath()) {
            const pathArr = currentPath.split('/');
            pathArr.pop();
            setCurrentPath(pathArr.join('/'));
        }
    };

    const formatBytes = (bytes: number) => (bytes / (1024 * 1024 * 1024)).toFixed(1) + ' GB';

    return (
        <View style={styles.container}>
            <View style={styles.statsCard}>
                <Text style={styles.statsTitle}>Статистика пристрою</Text>
                <Text style={styles.statsText}>Всього: <Text style={styles.bold}>{formatBytes(stats.total)}</Text></Text>
                <Text style={styles.statsText}>Вільно: <Text style={styles.bold}>{formatBytes(stats.free)}</Text></Text>
                <Text style={styles.statsText}>Зайнято: <Text style={styles.bold}>{formatBytes(stats.total - stats.free)}</Text></Text>
            </View>

            <View style={styles.breadcrumb}>
                {currentPath !== fsHelper.getRootPath() && (
                    <TouchableOpacity onPress={goBack} style={{ marginRight: 10 }}>
                        <Ionicons name="arrow-back" size={24} color="#3b82f6" />
                    </TouchableOpacity>
                )}
                <Text style={styles.pathText} numberOfLines={1} ellipsizeMode="head">
                    {currentPath.replace(fsHelper.getRootPath(), 'Root')}
                </Text>
            </View>

            <FlatList
                data={files}
                keyExtractor={(item) => item.path}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.fileItem}
                        onPress={() => item.isDirectory ? setCurrentPath(item.path) : navigation.navigate('Editor', { path: item.path, name: item.name })}
                    >
                        <Ionicons name={item.isDirectory ? 'folder' : 'document-text'} size={32} color={item.isDirectory ? '#fbbf24' : '#60a5fa'} />
                        <Text style={styles.fileName}>{item.name}</Text>

                        <TouchableOpacity onPress={() => handleShowInfo(item)} style={styles.actionBtn}>
                            <Ionicons name="information-circle-outline" size={24} color="#9ca3af" />
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => handleDelete(item)} style={styles.actionBtn}>
                            <Ionicons name="trash-outline" size={24} color="#ef4444" />
                        </TouchableOpacity>
                    </TouchableOpacity>
                )}
                ListEmptyComponent={<Text style={styles.emptyText}>Папка порожня</Text>}
            />

            <View style={styles.fabContainer}>
                <TouchableOpacity style={styles.fab} onPress={() => { setModalType('file'); setModalVisible(true); }}>
                    <Ionicons name="document-text-outline" size={24} color="#fff" />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.fab, { backgroundColor: '#fbbf24', marginLeft: 15 }]} onPress={() => { setModalType('folder'); setModalVisible(true); }}>
                    <Ionicons name="folder-open-outline" size={24} color="#fff" />
                </TouchableOpacity>
            </View>

            {/* Модалка створення */}
            <Modal visible={modalVisible} transparent animationType="fade">
                <View style={styles.modalBg}>
                    <View style={styles.modalCard}>
                        <Text style={styles.modalTitle}>Створити {modalType === 'folder' ? 'Папку' : 'Файл'}</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Введіть назву..."
                            value={inputName}
                            onChangeText={setInputName}
                        />
                        <View style={styles.modalBtns}>
                            <TouchableOpacity onPress={() => setModalVisible(false)}><Text style={styles.cancelBtn}>Скасувати</Text></TouchableOpacity>
                            <TouchableOpacity onPress={handleCreate}><Text style={styles.createBtn}>Створити</Text></TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <Modal visible={infoModalVisible} transparent animationType="fade">
                <View style={styles.modalBg}>
                    <View style={styles.modalCard}>
                        <Text style={styles.modalTitle}>Властивості</Text>
                        {fileInfo && (
                            <View style={{ marginBottom: 20 }}>
                                <Text style={styles.infoRow}><Text style={styles.bold}>Назва:</Text> {fileInfo.name}</Text>
                                <Text style={styles.infoRow}><Text style={styles.bold}>Тип:</Text> {fileInfo.type}</Text>
                                <Text style={styles.infoRow}><Text style={styles.bold}>Розмір:</Text> {fileInfo.size}</Text>
                                <Text style={styles.infoRow}><Text style={styles.bold}>Змінено:</Text> {fileInfo.date}</Text>
                            </View>
                        )}
                        <TouchableOpacity onPress={() => setInfoModalVisible(false)} style={{ alignItems: 'flex-end' }}>
                            <Text style={styles.createBtn}>Закрити</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f3f4f6' },
    statsCard: { margin: 15, padding: 20, backgroundColor: '#fff', borderRadius: 16, elevation: 5, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
    statsTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#1f2937' },
    statsText: { fontSize: 14, color: '#4b5563', marginBottom: 5 },
    bold: { fontWeight: '800', color: '#111827' },
    breadcrumb: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#e5e7eb', padding: 12, marginHorizontal: 15, borderRadius: 10, marginBottom: 10 },
    pathText: { flex: 1, fontSize: 14, color: '#374151', fontWeight: '600' },
    fileItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 15, marginHorizontal: 15, marginBottom: 10, borderRadius: 12, elevation: 2 },
    fileName: { flex: 1, marginLeft: 15, fontSize: 16, color: '#1f2937', fontWeight: '500' },
    actionBtn: { padding: 5, marginLeft: 10 },
    emptyText: { textAlign: 'center', marginTop: 50, color: '#9ca3af', fontSize: 16 },
    fabContainer: { position: 'absolute', bottom: 30, right: 30, flexDirection: 'row' },
    fab: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#3b82f6', justifyContent: 'center', alignItems: 'center', elevation: 8 },
    modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
    modalCard: { backgroundColor: '#fff', padding: 24, borderRadius: 20 },
    modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
    input: { borderWidth: 1, borderColor: '#d1d5db', padding: 12, borderRadius: 10, fontSize: 16, marginBottom: 20 },
    modalBtns: { flexDirection: 'row', justifyContent: 'flex-end', gap: 20 },
    cancelBtn: { color: '#6b7280', fontSize: 16, fontWeight: 'bold' },
    createBtn: { color: '#3b82f6', fontSize: 16, fontWeight: 'bold' },
    infoRow: { fontSize: 15, color: '#374151', marginBottom: 8 }
});

export default FileManagerScreen;