import { Button } from "@/components/button";
import { useAuth } from "@/hooks/useAuth";
import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Dashboard() {
  // call useAuth hooks
  const { user, handleLogout } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selamat Datang</Text>

      <View style={styles.profileBox}>
        <Text style={styles.label}>Nama:</Text>
        <Text style={styles.value}>{user?.name}</Text>

        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{user?.email}</Text>
      </View>

      <Button
        title="Ubah Profile"
        variant="dark"
        onPress={() => router.push("/(home)/profile")}
      />
      <Button title="Keluar" variant="danger" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 32,
        backgroundColor: "#fff",
        justifyContent: "center",
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 32,
    },
    profileBox: {
        backgroundColor: "#f2f2f2",
        padding: 16,
        borderRadius: 12,
        marginBottom: 24,
    },
    label: {
        fontWeight: "bold",
        color: "#444",
    },
    value: {
        marginBottom: 12,
        color: "#000",
    },
});
