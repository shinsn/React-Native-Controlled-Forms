import { Tabs } from 'expo-router';
import React, { createContext, Dispatch, SetStateAction, useState } from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';


type FormObjectType = {
  name: string,
  email: string,
  subscribed: boolean,
}

type FormType = {
  form: FormObjectType
  setForm: Dispatch<SetStateAction<FormObjectType>> | React.Dispatch<React.SetStateAction<FormObjectType>>
}

export const FormContext = createContext<FormType | null>(null);

export default function TabLayout() {
  const colorScheme = useColorScheme();

  const [form, setForm] = useState<FormObjectType>({
    name: "",
    email: "",
    subscribed: false,
  });


  return (
    <FormContext.Provider value={{ form, setForm }}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
          headerShown: false,
          tabBarButton: HapticTab,
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => <MaterialIcons size={28} name="app-blocking" color={color} />,
          }}
        />
        <Tabs.Screen
          name="setting"
          options={{
            title: 'Setting',
            tabBarIcon: ({ color }) => <MaterialIcons size={28} name="add-shopping-cart" color={color} />,
          }}
        />
      </Tabs>
    </FormContext.Provider>
  );
}
