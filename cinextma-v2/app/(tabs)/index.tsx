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
    <SafeAreaView style={{ flex: 1, backgroundColor: '#000000', paddingTop: Platform.OS === 'android' ? 30 : 0 }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={{ marginBottom: 16, marginTop: 8, paddingHorizontal: 16 }}>
          <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#dc2626' }}>CINEXTMA</Text>
          <Text style={{ color: '#9ca3af', fontSize: 14 }}>Free Movies & TV Shows Streaming</Text>
        </View>
        <View>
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
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
    </SafeAreaView>
  );
}
