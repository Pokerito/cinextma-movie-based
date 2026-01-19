import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Movie, TV } from 'tmdb-ts/dist/types';
import { getImageUrl, mutateMovieTitle, mutateTvShowTitle } from '@/utils/movies';
import { Link } from 'expo-router';

interface MovieCardProps {
    movie: Movie | TV;
}

export default function MovieCard({ movie }: MovieCardProps) {
    // @ts-ignore: poster_path exists on both
    const imageUrl = getImageUrl(movie.poster_path, 'poster');

    const isTv = 'name' in movie;
    const title = isTv
        ? mutateTvShowTitle(movie as TV)
        : mutateMovieTitle(movie as Movie);

    // @ts-ignore: release_date vs first_air_date
    const date = (movie as Movie).release_date || (movie as TV).first_air_date;
    const releaseYear = date ? new Date(date).getFullYear() : 'N/A';
    const targetLink = isTv ? `/tv/${movie.id}` : `/movie/${movie.id}`;

    return (
        // @ts-ignore: dynamic href
        <Link href={targetLink} asChild>
            <Pressable style={{ marginRight: 12, width: 140 }}>
                <View style={{ width: '100%', aspectRatio: 2 / 3, borderRadius: 12, overflow: 'hidden', backgroundColor: '#333' }}>
                    <Image
                        source={{ uri: imageUrl }}
                        style={{ width: '100%', height: '100%' }}
                        contentFit="cover"
                        transition={200}
                    />
                    {movie.adult && (
                        <View style={{ position: 'absolute', top: 4, left: 4, backgroundColor: 'red', borderRadius: 4, paddingHorizontal: 4, paddingVertical: 2 }}>
                            <Text style={{ fontSize: 10, fontWeight: 'bold', color: 'white' }}>18+</Text>
                        </View>
                    )}
                </View>
                <View style={{ marginTop: 8 }}>
                    <Text style={{ fontSize: 14, fontWeight: '600', color: 'white' }} numberOfLines={1}>
                        {title}
                    </Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Text style={{ fontSize: 12, color: '#9ca3af' }}>{releaseYear}</Text>
                        <Text style={{ fontSize: 12, color: '#eab308' }}>★ {movie.vote_average.toFixed(1)}</Text>
                    </View>
                </View>
            </Pressable>
        </Link>
    );
}
