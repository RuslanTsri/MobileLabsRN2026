import React from 'react';
import { View, Text, StyleSheet, SectionList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CONTACTS_DATA = [
    {
        title: 'Викладачі',
        icon: 'school-outline',
        data: ['Бродський Юрій', 'Іваненко Іван', 'Петренко Петро'],
    },
    {
        title: 'Одногрупники',
        icon: 'people-outline',
        data: ['Олександр', 'Дмитро', 'Марія', 'Анна', 'Максим'],
    },
    {
        title: 'Деканат',
        icon: 'business-outline',
        data: ['Секретар', 'Методист'],
    },
];

const ContactsScreen: React.FC = () => {
    return (
        <View style={styles.container}>
            <SectionList
                sections={CONTACTS_DATA}
                keyExtractor={(item, index) => item + index}
                style={{ flex: 1, width: '100%', height: '100%' }}
                contentContainerStyle={{ paddingBottom: 20 }}

                renderItem={({ item }) => (
                    <View style={styles.item}>
                        {/* Міні-аватарка */}
                        <View style={styles.avatar}>
                            <Ionicons name="person" size={16} color="#1976d2" />
                        </View>
                        <Text style={styles.itemText}>{item}</Text>
                    </View>
                )}

                renderSectionHeader={({ section: { title, icon } }) => (
                    <View style={styles.headerContainer}>
                        <Ionicons name={icon as any} size={18} color="#555" style={styles.headerIcon} />
                        <Text style={styles.headerText}>{title}</Text>
                    </View>
                )}

                // Тонка лінія замість пустого відступу
                ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f9fa' },

    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#e9ecef',
        paddingVertical: 6,
        paddingHorizontal: 15,
        marginTop: 15,
        marginBottom: 5,
        marginHorizontal: 10,
        borderRadius: 6,
    },
    headerIcon: { marginRight: 8 },
    headerText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#444',
        textTransform: 'uppercase',
        letterSpacing: 0.5
    },


    item: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 15,
        backgroundColor: '#fff',
        marginHorizontal: 10,
        borderRadius: 8,
    },
    avatar: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: '#e3f2fd',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    itemText: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500'
    },

    separator: {
        height: 1,
        backgroundColor: '#f1f1f1',
        marginHorizontal: 20,
    },
});

export default ContactsScreen;