import React from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import MovieCard from './MovieCard';
import { Movie, TrendingResults } from 'tmdb-ts/dist/types';

interface ContentListProps {
    name: string;
    queryFn: () => Promise<any>; // Using any to avoid complex type matching for now, as long as it has results
    param: string;
}

export default function ContentList({ name, queryFn }: ContentListProps) {
    const { data, isLoading, error } = useQuery({
        queryKey: [name],
        queryFn: queryFn,
        staleTime: 1000 * 60 * 5, // 5 minutes
    });

    console.log(`[${name}] Loading: ${isLoading}, Error: ${error ? JSON.stringify(error, null, 2) : 'None'}, Data count: ${data?.results?.length}`);
    if (error) {
        console.error(`[${name}] FINAL ERROR:`, JSON.stringify(error, null, 2));
    }

    if (isLoading) {
        return (
            <View className="mb-6 h-[250px] justify-center">
                <ActivityIndicator size="large" color="#eab308" />
            </View>
        );
    }

    if (error || !data?.results) {
        console.warn(`[${name}] No data or error encountered.`);
        return (
            <View className="mb-6 px-4">
                <Text className="text-red-500">Failed to load {name}</Text>
                {error && <Text className="text-xs text-red-400">{error.message}</Text>}
            </View>
        );
    }

    return (
        <View style={{ marginBottom: 24 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, marginBottom: 12 }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: 'white' }}>{name}</Text>
                <Text style={{ fontSize: 14, color: '#eab308' }}>See All</Text>
            </View>
            <FlatList
                data={data.results}
                renderItem={({ item }) => <MovieCard movie={item} />}
                keyExtractor={(item) => item.id.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 16 }}
            />
        </View>
    );
}
