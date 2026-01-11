import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, Pressable, ActivityIndicator, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { tmdb } from '@/services/tmdb';
import MovieCard from '@/components/MovieCard';
import { Movie, TV } from 'tmdb-ts/dist/types';

type ContentType = 'movie' | 'tv';

export default function SearchScreen() {
    const [query, setQuery] = useState('');
    const [submittedQuery, setSubmittedQuery] = useState('');
    const [contentType, setContentType] = useState<ContentType>('movie');

    const { data, isLoading, isError } = useQuery({
        queryKey: ['search', contentType, submittedQuery],
        queryFn: async () => {
            if (!submittedQuery) return null;
            if (contentType === 'movie') {
                return tmdb.search.movies({ query: submittedQuery });
            } else {
                return tmdb.search.tvShows({ query: submittedQuery });
            }
        },
        enabled: !!submittedQuery,
    });

    const handleSubmit = () => {
        setSubmittedQuery(query.trim());
        Keyboard.dismiss();
    };

    const renderItem = ({ item }: { item: Movie | TV }) => {
        return (
            <View style={{ width: '31%', marginBottom: 16 }}>
                <MovieCard movie={item as any} />
            </View>
        );
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'black', paddingHorizontal: 16, paddingTop: 16 }}>
            <Text style={{ marginBottom: 16, fontSize: 24, fontWeight: 'bold', color: 'white' }}>Search</Text>

            <View style={{ marginBottom: 16, flexDirection: 'row', borderRadius: 8, backgroundColor: '#1f2937', overflow: 'hidden', borderWidth: 1, borderColor: '#4b5563' }}>
                <TextInput
                    style={{ flex: 1, paddingHorizontal: 16, paddingVertical: 12, color: 'white', fontSize: 16 }}
                    placeholder="Search movies or TV shows..."
                    placeholderTextColor="#9ca3af"
                    value={query}
                    onChangeText={setQuery}
                    onSubmitEditing={handleSubmit}
                    returnKeyType="search"
                />
                <Pressable onPress={handleSubmit} style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: '#eab308', paddingHorizontal: 16 }}>
                    <Ionicons name="search" size={24} color="black" />
                </Pressable>
            </View>

            <View style={{ marginBottom: 24, flexDirection: 'row', gap: 16 }}>
                <Pressable
                    onPress={() => setContentType('movie')}
                    style={{ borderRadius: 9999, paddingHorizontal: 16, paddingVertical: 8, backgroundColor: contentType === 'movie' ? '#eab308' : '#1f2937' }}
                >
                    <Text style={{ fontWeight: 'bold', color: contentType === 'movie' ? 'black' : 'white' }}>Movies</Text>
                </Pressable>
                <Pressable
                    onPress={() => setContentType('tv')}
                    style={{ borderRadius: 9999, paddingHorizontal: 16, paddingVertical: 8, backgroundColor: contentType === 'tv' ? '#eab308' : '#1f2937' }}
                >
                    <Text style={{ fontWeight: 'bold', color: contentType === 'tv' ? 'black' : 'white' }}>TV Shows</Text>
                </Pressable>
            </View>

            {isLoading ? (
                <ActivityIndicator size="large" color="#eab308" style={{ marginTop: 80 }} />
            ) : (
                <FlatList
                    data={data?.results as (Movie | TV)[]}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderItem}
                    numColumns={3}
                    key="search-grid-3"
                    columnWrapperStyle={{ justifyContent: 'space-between', gap: 12 }}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        submittedQuery && !isLoading ? (
                            <Text style={{ marginTop: 80, textAlign: 'center', color: '#6b7280' }}>No results found for "{submittedQuery}".</Text>
                        ) : (
                            <View style={{ marginTop: 80, alignItems: 'center' }}>
                                <Ionicons name="search-outline" size={64} color="#374151" />
                                <Text style={{ marginTop: 16, color: '#6b7280' }}>Explore movies and TV shows</Text>
                            </View>
                        )
                    }
                />
            )}
        </SafeAreaView>
    );
}
