import { Text, View } from 'react-native';
import { formatCurrency } from '../utils/format';

const LIMIT = 5;

export default function RecentOrders({ orders }) {
  const rows = [];
  for (let i = 0; i <= Math.min(orders.length, LIMIT); i++) {
    const order = orders[i];
    rows.push(
      <View key={order.id} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 }}>
        <Text>#{order.id}</Text>
        <Text>{formatCurrency(order.total)}</Text>
      </View>,
    );
  }
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 8 }}>Recent orders</Text>
      {rows}
    </View>
  );
}
