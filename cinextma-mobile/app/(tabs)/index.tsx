import React from 'react';
import { ScrollView, View, Text, SafeAreaView, StatusBar, Platform } from 'react-native';
import ContentList from '@/components/ContentList';
import { tmdb } from '@/services/tmdb';

export default function HomeScreen() {
  const lists = [
    {
      name: "Today's Trending Movies",
      query: () => tmdb.trending.trending("movie", "day"),
      param: "todayTrending",
    },
    {
      name: "This Week's Trending Movies",
      query: () => tmdb.trending.trending("movie", "week"),
      param: "thisWeekTrending",
    },
    {
      name: "Popular Movies",
      query: () => tmdb.movies.popular(),
      param: "popular",
    },
    {
      name: "Now Playing Movies",
      query: () => tmdb.movies.nowPlaying(),
      param: "nowPlaying",
    },
    {
      name: "Upcoming Movies",
      query: () => tmdb.movies.upcoming(),
      param: "upcoming",
    },
    {
      name: "Top Rated Movies",
      query: () => tmdb.movies.topRated(),
      param: "topRated",
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#1a1a1a', paddingTop: 40 }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ marginBottom: 16, marginTop: 8, paddingHorizontal: 16 }}>
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#e50914' }}>CINEXTMA</Text>
          <Text style={{ color: '#9ca3af' }}>Free Movies & TV Shows Streaming</Text>
        </View>
        <View className="pb-20">
          {lists.map((list) => (
            <ContentList
              key={list.name}
              name={list.name}
              queryFn={list.query}
              param={list.param}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

