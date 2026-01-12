import React, { useState } from 'react';
import { View, Text, FlatList, Pressable, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { tmdb } from '@/services/tmdb';
import MovieCard from '@/components/MovieCard';
import { Movie, TV } from 'tmdb-ts/dist/types';

type RatingTab = 'top_rated' | 'my_ratings';

export default function RatingsScreen() {
    const [activeTab, setActiveTab] = useState<RatingTab>('top_rated');

    const { data, isLoading } = useQuery({
        queryKey: ['top_rated'],
        queryFn: async () => {
            return tmdb.movies.topRated();
        }
    });

    const renderItem = ({ item }: { item: Movie | TV }) => {
        return (
            <View style={{ width: '31%', marginBottom: 16 }}>
                <MovieCard movie={item as any} />
            </View>
        );
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'black', paddingTop: 16 }}>
            <View style={{ flex: 1, paddingHorizontal: 16 }}>
                <Text style={{ marginBottom: 16, fontSize: 24, fontWeight: 'bold', color: 'white' }}>Ratings</Text>

                {/* Tab Switcher */}
                <View style={{ marginBottom: 24, flexDirection: 'row', gap: 16 }}>
                    <Pressable
                        onPress={() => setActiveTab('top_rated')}
                        style={{ borderRadius: 9999, paddingHorizontal: 16, paddingVertical: 8, backgroundColor: activeTab === 'top_rated' ? '#eab308' : '#1f2937' }}
                    >
                        <Text style={{ fontWeight: 'bold', color: activeTab === 'top_rated' ? 'black' : 'white' }}>Top Rated</Text>
                    </Pressable>
                    <Pressable
                        onPress={() => setActiveTab('my_ratings')}
                        style={{ borderRadius: 9999, paddingHorizontal: 16, paddingVertical: 8, backgroundColor: activeTab === 'my_ratings' ? '#eab308' : '#1f2937' }}
                    >
                        <Text style={{ fontWeight: 'bold', color: activeTab === 'my_ratings' ? 'black' : 'white' }}>My Ratings</Text>
                    </Pressable>
                </View>

                {activeTab === 'top_rated' ? (
                    isLoading ? (
                        <ActivityIndicator size="large" color="#eab308" style={{ marginTop: 80 }} />
                    ) : (
                        <FlatList
                            data={data?.results as (Movie | TV)[]}
                            keyExtractor={(item) => item.id.toString()}
                            renderItem={renderItem}
                            numColumns={3}
                            key="ratings-grid-3"
                            contentContainerStyle={{ paddingBottom: 20 }}
                            columnWrapperStyle={{ justifyContent: 'space-between', gap: 12 }}
                            showsVerticalScrollIndicator={false}
                        />
                    )
                ) : (
                    <View style={{ height: '60%', alignItems: 'center', justifyContent: 'center' }}>
                        <View style={{ marginBottom: 16, backgroundColor: '#1f2937', padding: 24, borderRadius: 9999 }}>
                            <Ionicons name="star" size={48} color="#9ca3af" />
                        </View>
                        <Text style={{ marginBottom: 8, fontSize: 20, fontWeight: 'bold', color: 'white' }}>No Ratings Yet</Text>
                        <Text style={{ textAlign: 'center', color: '#9ca3af' }}>Rate movies and TV shows to track what you love.</Text>
                    </View>
                )}
            </View>
        </SafeAreaView>
    );
}
