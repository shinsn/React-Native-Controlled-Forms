import { Button, StyleSheet, Text } from 'react-native';

import { navigate } from 'expo-router/build/global-state/routing';
import { useContext } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FormContext } from './_layout';



export default function HomeScreen() {

  const formContext = useContext(FormContext);
  const modalPage = () => {
    navigate('/about')
  }

  return (
    <SafeAreaView style={{
      alignItems: "center",
      marginTop: 80,
      gap: 40,
      }}>
      <Text style={{ fontSize: 30 }}>
        Welcome {formContext?.form.name}!
      </Text>
      <Text style={{ fontSize: 50 }}>
        {formContext?.form.email}
      </Text>
      <Text>{formContext?.form.subscribed ? "You are subscribed to the newsletter" : "You are NOT subscribed to the newsletter"}</Text>
      <Button title="About" onPress={modalPage}></Button>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
