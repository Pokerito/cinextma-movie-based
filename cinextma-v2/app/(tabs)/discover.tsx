import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Pressable, ActivityIndicator, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { tmdb } from '@/services/tmdb';
import MovieCard from '@/components/MovieCard';
import { Movie, TV, Genre } from 'tmdb-ts/dist/types';

type ContentType = 'movie' | 'tv';

export default function DiscoverScreen() {
    const [contentType, setContentType] = useState<ContentType>('movie');
    const [selectedGenre, setSelectedGenre] = useState<number | null>(null);

    // 1. Fetch Genres
    const { data: genreData, isLoading: genresLoading } = useQuery({
        queryKey: ['genres', contentType],
        queryFn: async () => {
            if (contentType === 'movie') {
                return tmdb.genres.movies();
            } else {
                return tmdb.genres.tvShows();
            }
        }
    });

    const genres = genreData?.genres || [];

    // Effect: Select first genre automatically when filtered
    useEffect(() => {
        if (genres.length > 0 && !genres.find(g => g.id === selectedGenre)) {
            setSelectedGenre(genres[0].id);
        }
    }, [genres, selectedGenre]);

    // 2. Fetch Discover Results
    const { data: resultsData, isLoading: resultsLoading } = useQuery({
        queryKey: ['discover', contentType, selectedGenre],
        queryFn: async () => {
            if (!selectedGenre) return null;
            if (contentType === 'movie') {
                return tmdb.discover.movie({ with_genres: selectedGenre.toString() });
            } else {
                return tmdb.discover.tvShow({ with_genres: selectedGenre.toString() });
            }
        },
        enabled: !!selectedGenre,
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
            <View style={{ paddingHorizontal: 16 }}>
                <Text style={{ marginBottom: 16, fontSize: 24, fontWeight: 'bold', color: 'white' }}>Discover</Text>

                {/* Type Toggle */}
                <View style={{ marginBottom: 16, flexDirection: 'row', gap: 16 }}>
                    <Pressable
                        onPress={() => { setContentType('movie'); setSelectedGenre(null); }}
                        style={{ borderRadius: 9999, paddingHorizontal: 16, paddingVertical: 8, backgroundColor: contentType === 'movie' ? '#eab308' : '#1f2937' }}
                    >
                        <Text style={{ fontWeight: 'bold', color: contentType === 'movie' ? 'black' : 'white' }}>Movies</Text>
                    </Pressable>
                    <Pressable
                        onPress={() => { setContentType('tv'); setSelectedGenre(null); }}
                        style={{ borderRadius: 9999, paddingHorizontal: 16, paddingVertical: 8, backgroundColor: contentType === 'tv' ? '#eab308' : '#1f2937' }}
                    >
                        <Text style={{ fontWeight: 'bold', color: contentType === 'tv' ? 'black' : 'white' }}>TV Shows</Text>
                    </Pressable>
                </View>

                {/* Genre List */}
                <View style={{ height: 50, marginBottom: 8 }}>
                    {genresLoading ? (
                        <ActivityIndicator size="small" color="#eab308" />
                    ) : (
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingRight: 16 }}>
                            {genres.map((g) => (
                                <Pressable
                                    key={g.id}
                                    onPress={() => setSelectedGenre(g.id)}
                                    style={{
                                        borderRadius: 8,
                                        paddingHorizontal: 12,
                                        paddingVertical: 6,
                                        backgroundColor: selectedGenre === g.id ? '#374151' : 'transparent',
                                        borderWidth: 1,
                                        borderColor: selectedGenre === g.id ? '#eab308' : '#4b5563'
                                    }}
                                >
                                    <Text style={{ color: selectedGenre === g.id ? '#eab308' : '#9ca3af', fontSize: 12, fontWeight: '600' }}>
                                        {g.name}
                                    </Text>
                                </Pressable>
                            ))}
                        </ScrollView>
                    )}
                </View>
            </View>

            {/* Results Grid */}
            {resultsLoading ? (
                <ActivityIndicator size="large" color="#eab308" style={{ marginTop: 80 }} />
            ) : (
                <FlatList
                    data={resultsData?.results as (Movie | TV)[]}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderItem}
                    numColumns={3}
                    key="discover-grid-3"
                    contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
                    columnWrapperStyle={{ justifyContent: 'space-between', gap: 12 }}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <Text style={{ marginTop: 80, textAlign: 'center', color: '#6b7280' }}>
                            {selectedGenre ? "No results found." : "Select a genre to start."}
                        </Text>
                    }
                />
            )}
        </SafeAreaView>
    );
}
