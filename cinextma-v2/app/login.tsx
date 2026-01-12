import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/config/firebase';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
    const router = useRouter();
    const [mode, setMode] = useState<'login' | 'signup'>('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAuth = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please enter both email and password.');
            return;
        }

        setLoading(true);
        try {
            if (mode === 'login') {
                await signInWithEmailAndPassword(auth, email, password);
            } else {
                await createUserWithEmailAndPassword(auth, email, password);
            }
            router.back(); // Close modal on success
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'black' }}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>
                    <View style={{ alignItems: 'center', marginBottom: 40 }}>
                        <Ionicons name="film-outline" size={64} color="#eab308" />
                        <Text style={{ marginTop: 16, fontSize: 32, fontWeight: 'bold', color: 'white' }}>Cinextma</Text>
                        <Text style={{ marginTop: 8, color: '#9ca3af', fontSize: 16 }}>
                            {mode === 'login' ? 'Welcome back!' : 'Create your account'}
                        </Text>
                    </View>

                    <View style={{ gap: 16 }}>
                        <View>
                            <Text style={{ color: 'white', marginBottom: 8, fontWeight: '600' }}>Email</Text>
                            <TextInput
                                style={{ backgroundColor: '#1f2937', color: 'white', padding: 16, borderRadius: 12, fontSize: 16 }}
                                placeholder="hello@example.com"
                                placeholderTextColor="#6b7280"
                                value={email}
                                onChangeText={setEmail}
                                autoCapitalize="none"
                                keyboardType="email-address"
                            />
                        </View>

                        <View>
                            <Text style={{ color: 'white', marginBottom: 8, fontWeight: '600' }}>Password</Text>
                            <TextInput
                                style={{ backgroundColor: '#1f2937', color: 'white', padding: 16, borderRadius: 12, fontSize: 16 }}
                                placeholder="••••••••"
                                placeholderTextColor="#6b7280"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                            />
                        </View>

                        <Pressable
                            onPress={handleAuth}
                            disabled={loading}
                            style={{
                                backgroundColor: '#eab308',
                                padding: 16,
                                borderRadius: 12,
                                alignItems: 'center',
                                marginTop: 8,
                                opacity: loading ? 0.7 : 1
                            }}
                        >
                            {loading ? (
                                <ActivityIndicator color="black" />
                            ) : (
                                <Text style={{ color: 'black', fontWeight: 'bold', fontSize: 16 }}>
                                    {mode === 'login' ? 'Sign In' : 'Sign Up'}
                                </Text>
                            )}
                        </Pressable>

                        <Pressable
                            onPress={() => setMode(mode === 'login' ? 'signup' : 'login')}
                            style={{ alignItems: 'center', marginTop: 16 }}
                        >
                            <Text style={{ color: '#9ca3af' }}>
                                {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
                                <Text style={{ color: '#eab308', fontWeight: 'bold' }}>
                                    {mode === 'login' ? 'Sign Up' : 'Log In'}
                                </Text>
                            </Text>
                        </Pressable>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
