import { Button } from "@/components/button";
import { Input } from "@/components/input";
import { useAuth } from "@/hooks/useAuth";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";

export default function Register() {
    // call useAuth hooks
    const { handleRegister } = useAuth();

    // define state name
    const [name, setName] = useState('');

    // define state email
    const [email, setEmail] = useState('');
    
    // define state password
    const [password, setPassword] = useState('');

    // define state loading
    const [loading, setLoading] = useState(false);

    // define method register
    const handleAuth = async () => {
        if (!name || !email || !password) {
            Alert.alert("Validasi", "Semua kolom harus diisi");
            return;
        }

        try{
            setLoading(true);
            await handleRegister(name, email, password);
        }catch(error: any){
            Alert.alert('Login Gagal', error.response.data.message || 'Terjadi kesalahan');
        }finally{
            setLoading(false);
        }
    }
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Register</Text>
            <View>
                <Text style={styles.label}>Nama</Text>
                <Input
                    placeholder="John doe"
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
            <View>
                <Text style={styles.label}>Kata Sandi</Text>
                <Input
                    placeholder="********"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />
            </View>
            <Button title="Kembali" variant="danger" onPress={() => router.back()}/>
            <Button title="Simpan" disabled={loading} onPress={handleAuth}/>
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
