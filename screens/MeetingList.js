import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { meetings } from '../data/data';
import { colors, shadows } from '../styles';

export default function MeetingList(){
    const renderItem = ({item}) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View style={styles.meetingBadge}>
                    <Text style={styles.meetingNumber}>Pertemuan {item.meeting}</Text>
                </View>
                <Text style={styles.dateText}>{item.date}</Text>
            </View>
            <Text style={styles.courseName}>{item.course}</Text>
            <View style={styles.topicContainer}>
                <Text style={styles.topicLabel}>📌 Topik</Text>
                <Text style={styles.topicText}>{item.topic}</Text>
            </View>
        </View>
    );

    return(
        <FlatList
            data={meetings}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.container}
            ListHeaderComponent={
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>📅 Daftar Pertemuan</Text>
                    <Text style={styles.headerSubtitle}>
                        Total {meetings.length} pertemuan
                    </Text>
                    <View style={styles.headerLine} />
                </View>
            }
            ItemSeparatorComponent={() => <View style={styles.separator} />}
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
    meetingBadge: {
        backgroundColor: colors.background,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 20,
    },
    meetingNumber: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.primary,
    },
    dateText: {
        fontSize: 13,
        color: colors.textLight,
    },
    courseName: {
        fontSize: 17,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 8,
    },
    topicContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    topicLabel: {
        fontSize: 14,
        color: colors.textLight,
        marginRight: 4,
    },
    topicText: {
        fontSize: 14,
        color: colors.text,
        flex: 1,
    },
    separator: {
        height: 12,
    },
});