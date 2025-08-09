import api from "@/api";
import { Button } from "@/components/button";
import { Input } from "@/components/input";
import { useAuth } from "@/hooks/useAuth";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";

export default function Profile() {
    // call useAuth hooks
    const { user, fetchUser } = useAuth();

    // define state name
    const [name, setName] = useState(user?.name);

    // define state email
    const [email, setEmail] = useState(user?.email);

    // define method to update profile
    const handleUpdateProfile = async () => {
        console.log(email, name);
        if (!email || !name) {
            Alert.alert("Validasi", "Kolom nama dan email harus diisi");
            return;
        }

        try{
            await api.put('/profile', { name, email });
            // call fetch user from hooks
            await fetchUser();
            // push to dashboard screen
            router.back();
        }catch(error: any){
            Alert.alert('Gagal', error.response.data.message || 'Terjadi kesalahan');
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Ubah Profile</Text>
            <View>
                <Text style={styles.label}>Nama</Text>
                <Input
                    value={name}
                    onChangeText={setName}
                />
            </View>
            <View>
                <Text style={styles.label}>Email</Text>
                <Input
                    placeholder="email@example.com"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                />
            </View>
            <Button title="Simpan" onPress={handleUpdateProfile}/>
        </View>
    );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 32,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 32,
    textAlign: "center",
  },
  label : {
    marginBottom: 4,
  }
});