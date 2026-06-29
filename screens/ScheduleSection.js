import React from 'react';
import { SectionList, View, Text, StyleSheet } from 'react-native';
import { schedules } from '../data/data';
import { colors, shadows } from '../styles';

export default function ScheduleSection(){
    const renderItem = ({item}) => (
        <View style={styles.card}>
            <Text style={styles.courseName}>{item.course}</Text>
            <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                    <Text style={styles.detailIcon}>🏫</Text>
                    <Text style={styles.detailText}>{item.room}</Text>
                </View>
                <View style={styles.detailItem}>
                    <Text style={styles.detailIcon}>🕐</Text>
                    <Text style={styles.detailText}>{item.time}</Text>
                </View>
            </View>
        </View>
    );

    return(
        <SectionList
            sections={schedules}
            keyExtractor={(item, index) => item.course + index}
            contentContainerStyle={styles.container}
            renderSectionHeader={({section}) => (
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionHeaderText}>{section.title}</Text>
                    <View style={styles.sectionLine} />
                </View>
            )}
            renderItem={renderItem}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            ListHeaderComponent={
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>📋 Jadwal Per Hari</Text>
                    <Text style={styles.headerSubtitle}>
                        Total {schedules.reduce((acc, curr) => acc + curr.data.length, 0)} jadwal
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
    sectionHeader: {
        backgroundColor: colors.primary,
        borderRadius: 10,
        padding: 14,
        marginBottom: 8,
        ...shadows.medium,
    },
    sectionHeaderText: {
        color: colors.white,
        fontSize: 18,
        fontWeight: '700',
        textAlign: 'center',
        letterSpacing: 1,
    },
    sectionLine: {
        width: 30,
        height: 2,
        backgroundColor: colors.champagne,
        alignSelf: 'center',
        marginTop: 6,
    },
    card: {
        backgroundColor: colors.card,
        borderRadius: 10,
        padding: 16,
        ...shadows.small,
        borderWidth: 1,
        borderColor: colors.border,
    },
    courseName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 8,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 16,
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    detailIcon: {
        fontSize: 16,
    },
    detailText: {
        fontSize: 14,
        color: colors.textLight,
    },
    separator: {
        height: 10,
    },
});