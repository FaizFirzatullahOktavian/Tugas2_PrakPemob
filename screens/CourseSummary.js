import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { courses } from '../data/data';
import { colors, shadows } from '../styles';

export default function CourseSummary(){
    const renderItem = ({item}) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View style={styles.codeBadge}>
                    <Text style={styles.codeText}>{item.code}</Text>
                </View>
                <Text style={styles.sksText}>{item.sks} SKS</Text>
            </View>
            <Text style={styles.courseName}>{item.name}</Text>
            <View style={styles.divider} />
            <View style={styles.lecturerContainer}>
                <Text style={styles.lecturerLabel}>👨‍🏫 Dosen</Text>
                <Text style={styles.lecturerName}>{item.lecturer}</Text>
            </View>
        </View>
    );

    return(
        <FlatList
            data={courses}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.container}
            ListHeaderComponent={
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>📚 Ringkasan Mata Kuliah</Text>
                    <Text style={styles.headerSubtitle}>
                        Total {courses.length} mata kuliah
                    </Text>
                    <View style={styles.headerLine} />
                </View>
            }
        />
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        paddingBottom: 20,
    },
    header: {
        marginBottom: 24,
        paddingHorizontal: 4,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.text,
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        color: colors.textLight,
    },
    headerLine: {
        width: 40,
        height: 3,
        backgroundColor: colors.highlight,
        borderRadius: 2,
        marginTop: 8,
    },
    card: {
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        ...shadows.small,
        borderWidth: 1,
        borderColor: colors.border,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    codeBadge: {
        backgroundColor: colors.background,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 20,
    },
    codeText: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.primary,
    },
    sksText: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.highlight,
    },
    courseName: {
        fontSize: 17,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 8,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: 8,
    },
    lecturerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    lecturerLabel: {
        fontSize: 14,
        color: colors.textLight,
    },
    lecturerName: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.text,
    },
});