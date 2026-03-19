// (tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ 
      tabBarActiveTintColor: '#3b82f6',
      headerShown: true // Este será o único cabeçalho visível
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Início', // Nome limpo no topo e na aba
          tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="contato/index"
        options={{
          title: 'Meu Painel',
          tabBarIcon: ({ color }) => <Ionicons name="grid" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}