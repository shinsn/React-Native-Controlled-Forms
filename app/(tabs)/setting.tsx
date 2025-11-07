import { Alert, Button, Switch, Text, TextInput } from 'react-native';

import { useContext, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FormContext } from './_layout';



export default function SettingScreen() {

  type FormObjectType = {
    name: string,
    email: string,
    subscribed: boolean,
  }

  const [userForm, setUserForm] = useState<FormObjectType>({
    name: "",
    email: "",
    subscribed: false,
  });

  const formContext = useContext(FormContext);

  const saveForm = () => {
    formContext?.setForm({
      name: userForm.name,
      email: userForm.email,
      subscribed: userForm.subscribed,
    })
    Alert.alert('Profile Saved', 'Your profile successfully updated!', [
      {text: 'OK'},
    ]);
  }

  return (
    <SafeAreaView style={{ justifyContent: "center", alignItems: "center", gap: 40, marginTop: 70 }}>
      <Text style={{ fontSize: 30 }}>Profile Settings</Text>
      <TextInput placeholder="Enter your name" value={userForm.name} onChangeText={(text) => setUserForm({ ...userForm, name: text })} />
      <TextInput placeholder="Enter your email!" value={userForm.email} onChangeText={(text) => setUserForm({ ...userForm, email: text })} />
      <Switch value={userForm.subscribed} onValueChange={(value) => setUserForm({ ...userForm, subscribed: value })} />
      <Button title="SAVE?" onPress={saveForm} />
    </SafeAreaView>
  );
}

