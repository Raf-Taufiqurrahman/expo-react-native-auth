import api from "@/api";
import { User } from "@/types/user";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from "expo-router";
import { createContext, useEffect, useState } from "react";

// define type auth context
type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  fetchUser: () => Promise<void>;
  handleRegister: (name: string, email: string, password: string) => Promise<void>;
  handleLogin: (email: string, password: string) => Promise<void>;
  handleLogout: () => Promise<void>;
};

// define context object
export const AuthContext = createContext<AuthContextType>({
    user: null,
    isLoading: false,
    fetchUser: async () => {},
    handleRegister: async () => {},
    handleLogin: async () => {},
    handleLogout: async () => {},
})

export const AuthProvider = ({ children } : {children: React.ReactNode}) => {
    // define state user
    const [user, setUser] = useState<User | null>(null);
    // define state loading
    const [isLoading, setIsLoading] = useState(true);

    // define method fetchUser
    const fetchUser = async () => {
        try{
            // hit api profile
            const response = await api.get('/profile');
            // update state user with response api
            setUser(response.data.user);
        }catch{
            // update state user to null
            setUser(null);
        }finally{
            // update state is loading to false
            setIsLoading(false);
        }
    }

    // define method register
    const handleRegister = async (name: string, email: string, password: string) => {
        // hit api register
        const response = await api.post('/register', { name, email, password});
        // get token user
        const token = response.data.access_token;
        // save token
        await AsyncStorage.setItem('access_token', token);
        // set token to headers authorization
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        // call method fetch user
        await fetchUser();
        // push to dashboard screen
        router.replace('/(home)/dashboard')
    }

    // define method login
    const handleLogin = async (email: string, password: string) => {
        try{
            // hit api login
            const response = await api.post('/login', {email, password})
            // get token user
            const token = response.data.access_token;
            // save token
            await AsyncStorage.setItem('access_token', token);
            // set token to headers authorization
            api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            // call method fetch user
            await fetchUser();
            // push to dashboard screen
            router.replace('/(home)/dashboard')
        }catch(error){
            throw error;
        }
    }

    // define method logout
    const handleLogout = async () => {
        // hit api logout
        await api.post('/logout');
        // remove token user
        await AsyncStorage.removeItem('access_token');
        // update state user to null
        setUser(null);
        // push to login screen
        router.replace('/(auth)/login')
    }

    // call method fetch user using useEffect hooks
    useEffect(() => {
        // define method to check authentication
        const checkAuth = async () => {
            try{
                // get access_token user
                const token = await AsyncStorage.getItem('access_token');

                if(token){
                    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                    await fetchUser();
                }else{
                    setIsLoading(false);
                }
            }catch{
                setIsLoading(false);
            }
        }

        checkAuth();
    }, [])

    return (
        <AuthContext.Provider value={{ fetchUser, user, isLoading, handleRegister, handleLogin, handleLogout }}>
          {children}
        </AuthContext.Provider>
    );
}