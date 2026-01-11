import { useLocalSearchParams, Stack } from 'expo-router';
import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, ActivityIndicator, Pressable, Modal, Button, StatusBar } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { tmdb } from '@/services/tmdb';
import { Image } from 'expo-image';
import { getImageUrl, mutateMovieTitle } from '@/utils/movies';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import YoutubePlayer from "react-native-youtube-iframe";

export default function MovieDetailsScreen() {
    const { id } = useLocalSearchParams();
    const movieId = typeof id === 'string' ? parseInt(id, 10) : 0;
    const [modalVisible, setModalVisible] = useState(false);
    const [playing, setPlaying] = useState(false);

    const { data: movie, isLoading } = useQuery({
        queryKey: ['movie', movieId],
        queryFn: () => tmdb.movies.details(movieId, ['credits', 'videos', 'images']),
        enabled: !!movieId,
    });

    const onStateChange = useCallback((state: string) => {
        if (state === "ended") {
            setPlaying(false);
            setModalVisible(false); // Optional: close modal on end
        }
    }, []);

    const toggleModal = useCallback(() => {
        setModalVisible((prev) => !prev);
        setPlaying((prev) => !prev);
    }, []);

    if (isLoading || !movie) {
        return (
            <View className="flex-1 items-center justify-center bg-white dark:bg-black">
                <ActivityIndicator size="large" color="#eab308" />
            </View>
        );
    }

    const backdropUrl = getImageUrl(movie.backdrop_path, 'backdrop', true);
    const posterUrl = getImageUrl(movie.poster_path, 'poster');
    const title = mutateMovieTitle(movie);
    const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
    // @ts-ignore: runtime is usually present in details
    const runtime = movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : 'N/A';

    // @ts-ignore: videos usually exists
    const trailer = movie.videos?.results?.find(
        (video: any) => video.site === "YouTube" && (video.type === "Trailer" || video.type === "Teaser")
    );

    return (
        <View style={{ flex: 1, backgroundColor: 'black' }}>
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar barStyle="light-content" />

            <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 40 }}>
                {/* Backdrop */}
                <View style={{ position: 'relative', height: 450, width: '100%' }}>
                    <Image
                        source={{ uri: backdropUrl }}
                        style={{ height: '100%', width: '100%' }}
                        contentFit="cover"
                    />
                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.8)', '#000000']}
                        style={{ position: 'absolute', bottom: 0, height: '100%', width: '100%' }}
                        locations={[0, 0.6, 1]}
                    />

                    <View style={{ position: 'absolute', bottom: 0, width: '100%', paddingHorizontal: 16, paddingBottom: 16 }}>
                        <View style={{ flexDirection: 'row', gap: 16 }}>
                            <Image
                                source={{ uri: posterUrl }}
                                style={{ height: 150, width: 100, borderRadius: 8, borderWidth: 1, borderColor: '#374151' }}
                                contentFit="cover"
                            />
                            <View style={{ flex: 1, justifyContent: 'flex-end' }}>
                                <Text style={{ fontSize: 24, fontWeight: 'bold', color: 'white' }}>{title}</Text>
                                <View style={{ marginTop: 8, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
                                    <Text style={{ fontSize: 14, color: '#d1d5db' }}>{releaseYear}</Text>
                                    <Text style={{ fontSize: 14, color: '#d1d5db' }}>•</Text>
                                    <Text style={{ fontSize: 14, color: '#d1d5db' }}>{runtime}</Text>
                                    <Text style={{ fontSize: 14, color: '#d1d5db' }}>•</Text>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                                        <Ionicons name="star" size={14} color="#eab308" />
                                        <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#eab308' }}>{movie.vote_average.toFixed(1)}</Text>
                                    </View>
                                </View>
                                <View style={{ marginTop: 8, flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                                    {movie.genres.slice(0, 3).map(g => (
                                        <View key={g.id} style={{ borderRadius: 9999, backgroundColor: '#1f2937', paddingHorizontal: 8, paddingVertical: 2, borderWidth: 1, borderColor: '#4b5563' }}>
                                            <Text style={{ fontSize: 10, color: '#d1d5db' }}>{g.name}</Text>
                                        </View>
                                    ))}
                                </View>
                            </View>
                        </View>
                    </View>
                </View>

                <View style={{ paddingHorizontal: 16, paddingVertical: 24 }}>
                    <Pressable
                        onPress={trailer ? toggleModal : undefined}
                        style={{ marginBottom: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 12, paddingVertical: 12, backgroundColor: trailer ? '#eab308' : '#4b5563' }}
                    >
                        <Ionicons name={trailer ? "play" : "information-circle"} size={24} color="black" />
                        <Text style={{ fontSize: 18, fontWeight: 'bold', color: 'black' }}>{trailer ? "Watch Trailer" : "No Trailer Available"}</Text>
                    </Pressable>

                    <Text style={{ marginBottom: 8, fontSize: 20, fontWeight: 'bold', color: 'white' }}>Overview</Text>
                    <Text style={{ fontSize: 16, lineHeight: 24, color: '#9ca3af' }}>{movie.overview}</Text>

                    <Text style={{ marginBottom: 16, marginTop: 32, fontSize: 20, fontWeight: 'bold', color: 'white' }}>Cast</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        {/* @ts-ignore: credits usually exists */}
                        {movie.credits?.cast?.slice(0, 10).map((actor: any) => (
                            <View key={actor.id} style={{ marginRight: 16, width: 100, alignItems: 'center' }}>
                                <Image
                                    source={{ uri: getImageUrl(actor.profile_path, 'avatar') }}
                                    style={{ height: 100, width: 100, borderRadius: 50, backgroundColor: '#1f2937' }}
                                    contentFit="cover"
                                />
                                <Text style={{ marginTop: 8, textAlign: 'center', fontSize: 12, fontWeight: '600', color: 'white' }} numberOfLines={2}>{actor.name}</Text>
                                <Text style={{ textAlign: 'center', fontSize: 10, color: '#9ca3af' }} numberOfLines={1}>{actor.character}</Text>
                            </View>
                        ))}
                    </ScrollView>
                </View>

                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={modalVisible}
                    onRequestClose={toggleModal}
                >
                    <View style={{ flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.9)' }}>
                        <View style={{ width: '100%' }}>
                            {trailer && (
                                <YoutubePlayer
                                    height={240}
                                    play={playing}
                                    videoId={trailer.key}
                                    onChangeState={onStateChange}
                                />
                            )}
                            <Pressable onPress={toggleModal} style={{ marginTop: 16, alignSelf: 'center', borderRadius: 4, backgroundColor: '#374151', paddingHorizontal: 16, paddingVertical: 8 }}>
                                <Text style={{ fontWeight: 'bold', color: 'white' }}>Close</Text>
                            </Pressable>
                        </View>
                    </View>
                </Modal>
            </ScrollView>
        </View>
    );
}
