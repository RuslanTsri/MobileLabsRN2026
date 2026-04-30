import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system';

const IS_WEB = Platform.OS === 'web';

let webStorage: Record<string, { isDirectory: boolean; modificationTime: number; size: number; content?: string }> = {
    'root': { isDirectory: true, modificationTime: Date.now(), size: 0 }
};

export const getRootPath = () => IS_WEB ? 'root' : (FileSystem as any).documentDirectory;

export const getMemoryStats = async () => {
    if (IS_WEB) return { total: 128000000000, free: 42000000000 };
    const free = await FileSystem.getFreeDiskStorageAsync();
    const total = await FileSystem.getTotalDiskCapacityAsync();
    return { total, free };
};

export const readDir = async (path: string) => {
    if (IS_WEB) {
        const prefix = path === 'root' ? 'root/' : path + '/';
        const keys = Object.keys(webStorage).filter(k => k.startsWith(prefix) && k !== path && k.replace(prefix, '').indexOf('/') === -1);
        return keys.map(k => k.replace(prefix, ''));
    }
    return await FileSystem.readDirectoryAsync(path);
};

export const getInfo = async (path: string) => {
    if (IS_WEB) {
        const item = webStorage[path];
        if (!item) return { exists: false, isDirectory: false, size: 0, modificationTime: 0 };
        return { exists: true, isDirectory: item.isDirectory, size: item.size, modificationTime: item.modificationTime / 1000 };
    }
    const info = await FileSystem.getInfoAsync(path);
    return {
        exists: info.exists,
        isDirectory: info.isDirectory,
        size: (info as any).size || 0,
        modificationTime: (info as any).modificationTime || 0
    };
};

export const makeDir = async (path: string) => {
    if (IS_WEB) { webStorage[path] = { isDirectory: true, modificationTime: Date.now(), size: 0 }; return; }
    await FileSystem.makeDirectoryAsync(path, { intermediates: true });
};

export const writeText = async (path: string, content: string) => {
    if (IS_WEB) { webStorage[path] = { isDirectory: false, modificationTime: Date.now(), size: content.length, content }; return; }
    await FileSystem.writeAsStringAsync(path, content, { encoding: (FileSystem as any).EncodingType.UTF8 });
};

export const readText = async (path: string) => {
    if (IS_WEB) return webStorage[path]?.content || '';
    return await FileSystem.readAsStringAsync(path, { encoding: (FileSystem as any).EncodingType.UTF8 });
};

export const deleteItem = async (path: string) => {
    if (IS_WEB) {
        Object.keys(webStorage).forEach(k => { if (k === path || k.startsWith(path + '/')) delete webStorage[k]; });
        return;
    }
    await FileSystem.deleteAsync(path, { idempotent: true });
};