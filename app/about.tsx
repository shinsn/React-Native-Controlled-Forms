import { Link } from 'expo-router';
import { Text } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AboutScreen() {

  return (
    <SafeAreaView style={{
      display: "flex",
      flex: 1,
      alignItems: "center",
      padding: 30,
      gap: 30,
      marginTop: 70
    }}>
      <ThemedText type="title">About This App</ThemedText>
      <Text style={{
        fontSize: 15,
        textAlign: "center"
      }}>This project demonstrates navigation and shared state in expo-router!!!!!</Text>
      <Link href="/" dismissTo>
        <ThemedText type="link" style={{ fontSize: 30 }}>CLOSE</ThemedText>
      </Link>
    </SafeAreaView>
  );
}

