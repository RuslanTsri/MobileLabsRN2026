import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Footer: React.FC = () => {
    return (
        <View style={styles.footer}>
            <Text style={styles.footerText}>Цимбалюк Руслан Іванович, ІПЗ-23-4</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    footer: {
        padding: 15,
        backgroundColor: '#f1f1f1',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
    },
    footerText: {
        fontSize: 12,
        color: '#666',
        fontWeight: '500',
    },
});

export default Footer;