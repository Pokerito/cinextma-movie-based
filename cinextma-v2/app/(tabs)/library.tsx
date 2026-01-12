import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';

type LibraryTab = 'watchlist' | 'history';

export default function LibraryScreen() {
    const [activeTab, setActiveTab] = useState<LibraryTab>('watchlist');

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'black', paddingTop: 16 }}>
            <View style={{ flex: 1, paddingHorizontal: 16 }}>
                <Text style={{ marginBottom: 16, fontSize: 24, fontWeight: 'bold', color: 'white' }}>Library</Text>

                {/* Tab Switcher */}
                <View style={{ marginBottom: 32, flexDirection: 'row', gap: 16 }}>
                    <Pressable
                        onPress={() => setActiveTab('watchlist')}
                        style={{ borderRadius: 9999, paddingHorizontal: 16, paddingVertical: 8, backgroundColor: activeTab === 'watchlist' ? '#eab308' : '#1f2937' }}
                    >
                        <Text style={{ fontWeight: 'bold', color: activeTab === 'watchlist' ? 'black' : 'white' }}>Watchlist</Text>
                    </Pressable>
                    <Pressable
                        onPress={() => setActiveTab('history')}
                        style={{ borderRadius: 9999, paddingHorizontal: 16, paddingVertical: 8, backgroundColor: activeTab === 'history' ? '#eab308' : '#1f2937' }}
                    >
                        <Text style={{ fontWeight: 'bold', color: activeTab === 'history' ? 'black' : 'white' }}>History</Text>
                    </Pressable>
                </View>

                {/* Content */}
                <View style={{ height: '70%', alignItems: 'center', justifyContent: 'center' }}>
                    <View style={{ marginBottom: 16, backgroundColor: '#1f2937', padding: 24, borderRadius: 9999 }}>
                        <Ionicons
                            name={activeTab === 'watchlist' ? "bookmark" : "time"}
                            size={48}
                            color="#9ca3af"
                        />
                    </View>
                    <Text style={{ marginBottom: 8, fontSize: 20, fontWeight: 'bold', color: 'white' }}>
                        {activeTab === 'watchlist' ? 'Your Watchlist is empty' : 'No History yet'}
                    </Text>
                    <Text style={{ maxWidth: 250, textAlign: 'center', color: '#9ca3af', lineHeight: 22 }}>
                        {activeTab === 'watchlist'
                            ? "Movies and TV shows you add to your watchlist will appear here."
                            : "Movies and shows you watched will appear here."}
                    </Text>

                    {activeTab === 'watchlist' && (
                        <Link href="/(tabs)/discover" asChild>
                            <Pressable style={{ marginTop: 32, backgroundColor: '#eab308', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 }}>
                                <Text style={{ fontWeight: 'bold', color: 'black' }}>Browse Content</Text>
                            </Pressable>
                        </Link>
                    )}
                </View>
            </View>
        </SafeAreaView>
    );
}
