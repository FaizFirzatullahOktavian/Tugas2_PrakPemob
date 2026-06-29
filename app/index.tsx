import React from "react";
import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { Link } from "expo-router";
import { colors, shadows } from "../styles";

export default function Home() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.decorative}>✦ ✦ ✦</Text>
        <Text style={styles.title}>Sistem Jadwal Kuliah</Text>
        <View style={styles.divider} />
        <Text style={styles.subtitle}>Manajemen Perkuliahan Digital</Text>
      </View>

      {/* Menu Cards */}
      <View style={styles.menuContainer}>
        {/* Card 1 - Ringkasan Mata Kuliah */}
        <Link href={{ pathname: "/summary" }} asChild>
          <Pressable style={({ pressed }) => [
            styles.card,
            pressed && styles.cardPressed,
          ]}>
            <View style={styles.cardContent}>
              <View style={styles.cardIconContainer}>
                <Text style={styles.cardIcon}>📚</Text>
              </View>
              <View style={styles.cardTextContainer}>
                <Text style={styles.cardNumber}>01</Text>
                <Text style={styles.cardTitle}>Ringkasan Mata Kuliah</Text>
                <View style={styles.cardLine} />
                <Text style={styles.cardDescription}>
                  Lihat semua mata kuliah yang tersedia
                </Text>
                <View style={styles.cardBadge}>
                  <Text style={styles.badgeText}>4 Mata Kuliah</Text>
                </View>
              </View>
              <Text style={styles.cardArrow}>→</Text>
            </View>
          </Pressable>
        </Link>

        {/* Card 2 - Daftar Pertemuan */}
        <Link href={{ pathname: "/meetings" }} asChild>
          <Pressable style={({ pressed }) => [
            styles.card,
            pressed && styles.cardPressed,
          ]}>
            <View style={styles.cardContent}>
              <View style={styles.cardIconContainer}>
                <Text style={styles.cardIcon}>📅</Text>
              </View>
              <View style={styles.cardTextContainer}>
                <Text style={styles.cardNumber}>02</Text>
                <Text style={styles.cardTitle}>Daftar Pertemuan</Text>
                <View style={styles.cardLine} />
                <Text style={styles.cardDescription}>
                  Jadwal pertemuan per mata kuliah
                </Text>
                <View style={styles.cardBadge}>
                  <Text style={styles.badgeText}>10 Pertemuan</Text>
                </View>
              </View>
              <Text style={styles.cardArrow}>→</Text>
            </View>
          </Pressable>
        </Link>

        {/* Card 3 - Jadwal Per Hari */}
        <Link href={{ pathname: "/schedule" }} asChild>
          <Pressable style={({ pressed }) => [
            styles.card,
            pressed && styles.cardPressed,
          ]}>
            <View style={styles.cardContent}>
              <View style={styles.cardIconContainer}>
                <Text style={styles.cardIcon}>📋</Text>
              </View>
              <View style={styles.cardTextContainer}>
                <Text style={styles.cardNumber}>03</Text>
                <Text style={styles.cardTitle}>Jadwal Per Hari</Text>
                <View style={styles.cardLine} />
                <Text style={styles.cardDescription}>
                  Jadwal kuliah berdasarkan hari
                </Text>
                <View style={styles.cardBadge}>
                  <Text style={styles.badgeText}>3 Hari</Text>
                </View>
              </View>
              <Text style={styles.cardArrow}>→</Text>
            </View>
          </Pressable>
        </Link>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>✦ Sistem Informasi Akademik ✦</Text>
        <Text style={styles.footerSubtext}>© 2026 All Rights Reserved</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 30,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  decorative: {
    fontSize: 14,
    color: colors.textLight,
    letterSpacing: 4,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: 2,
    marginBottom: 4,
  },
  divider: {
    width: 50,
    height: 3,
    backgroundColor: colors.highlight,
    borderRadius: 2,
    marginVertical: 10,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textLight,
    letterSpacing: 1,
  },
  menuContainer: {
    flex: 1,
    gap: 16,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    ...shadows.medium,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 4,
  },
  cardPressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.9,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardIcon: {
    fontSize: 28,
  },
  cardTextContainer: {
    flex: 1,
  },
  cardNumber: {
    fontSize: 11,
    color: colors.textLight,
    letterSpacing: 2,
    fontWeight: '600',
    marginBottom: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  cardLine: {
    width: 30,
    height: 2,
    backgroundColor: colors.highlight,
    borderRadius: 1,
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 13,
    color: colors.textLight,
    marginBottom: 6,
  },
  cardBadge: {
    backgroundColor: colors.background,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 11,
    color: colors.textLight,
    fontWeight: '500',
  },
  cardArrow: {
    fontSize: 20,
    color: colors.textLight,
    marginLeft: 8,
  },
  footer: {
    marginTop: 40,
    alignItems: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  footerText: {
    fontSize: 12,
    color: colors.textLight,
    letterSpacing: 2,
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 11,
    color: colors.textLight,
    letterSpacing: 1,
  },
});