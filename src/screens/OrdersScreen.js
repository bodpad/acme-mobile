import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import { getOrders } from '../api/client';
import { formatDate } from '../utils/format';

export default function OrdersScreen() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getOrders().then(setOrders).catch((e) => setError(e.message));
  }, []);

  if (error) return <Text style={{ padding: 16, color: 'red' }}>{error}</Text>;
  if (!orders) return <ActivityIndicator style={{ marginTop: 32 }} />;

  return (
    <FlatList
      data={orders}
      keyExtractor={(o) => String(o.id)}
      renderItem={({ item }) => (
        <View style={{ padding: 16, borderBottomWidth: 1, borderColor: '#eee' }}>
          <Text style={{ fontWeight: '600' }}>Order #{item.id}</Text>
          <Text>{item.status} · {formatDate(item.created_at)}</Text>
        </View>
      )}
    />
  );
}
