import { Stack } from "expo-router";
import { colors } from "../styles";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: colors.champagne,
        headerTitleStyle: {
          fontWeight: "600",
          fontSize: 18,
        },
        headerShadowVisible: false,
        headerBackTitle: "Kembali",
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Sistem Jadwal Kuliah"
        }}
      />

      <Stack.Screen
        name="summary"
        options={{
          title: "Ringkasan Mata Kuliah"
        }}
      />

      <Stack.Screen
        name="meetings"
        options={{
          title: "Daftar Pertemuan"
        }}
      />

      <Stack.Screen
        name="schedule"
        options={{
          title: "Jadwal Per Hari"
        }}
      />
    </Stack>
  );
}