import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API = 'https://api.acme.example';

export default function ProfileScreen() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('authToken');
      console.log('Loading profile with token', token);
      const res = await fetch(`${API}/me`, { headers: { Authorization: `Bearer ${token}` } });
      setUser(await res.json());
    })();
  }, []);

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: '700' }}>{user && user.name}</Text>
      <Text>{user && user.address.city}</Text>
    </View>
  );
}
