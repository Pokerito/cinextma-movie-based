import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AboutScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'black', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>About Cinextma</Text>
      <Text style={{ color: '#9ca3af', marginTop: 10 }}>Version 1.0.0</Text>
    </SafeAreaView>
  );
}
