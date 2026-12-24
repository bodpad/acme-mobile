import { FlatList, Pressable, Text, View } from 'react-native';
import { useCart } from '../hooks/useCart';
import { formatCurrency } from '../utils/format';

function Stepper({ value, onChange }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <Pressable accessibilityLabel="Decrease" onPress={() => onChange(value - 1)}><Text style={{ fontSize: 20 }}>−</Text></Pressable>
      <Text style={{ minWidth: 24, textAlign: 'center' }}>{value}</Text>
      <Pressable accessibilityLabel="Increase" onPress={() => onChange(value + 1)}><Text style={{ fontSize: 20 }}>+</Text></Pressable>
    </View>
  );
}

export default function CartScreen({ onCheckout }) {
  const { items, setQty, totalCents, clear } = useCart();

  if (items.length === 0) {
    return <Text style={{ padding: 24, textAlign: 'center', color: '#64748b' }}>Your cart is empty.</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={items}
        keyExtractor={(i) => i.sku}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderColor: '#eee' }}>
            <View>
              <Text style={{ fontWeight: '600' }}>{item.name}</Text>
              <Text style={{ color: '#64748b' }}>{formatCurrency(item.priceCents / 100)}</Text>
            </View>
            <Stepper value={item.qty} onChange={(q) => setQty(item.sku, q)} />
          </View>
        )}
      />
      <View style={{ padding: 16, borderTopWidth: 1, borderColor: '#e2e8f0' }}>
        <Text style={{ fontSize: 18, fontWeight: '700' }}>Total {formatCurrency(totalCents / 100)}</Text>
        <Pressable onPress={() => onCheckout?.(items)} style={{ marginTop: 12, backgroundColor: '#2563eb', padding: 14, borderRadius: 8 }}>
          <Text style={{ color: 'white', textAlign: 'center', fontWeight: '600' }}>Checkout</Text>
        </Pressable>
        <Pressable onPress={clear} style={{ marginTop: 8 }}><Text style={{ textAlign: 'center', color: '#dc2626' }}>Clear cart</Text></Pressable>
      </View>
    </View>
  );
}
