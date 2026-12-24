import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList } from 'react-native';
import { getOrders } from '../api/client';
import { formatDate } from '../utils/format';
import ListRow from '../components/ListRow';
import ErrorBanner from '../components/ErrorBanner';
import EmptyState from '../components/EmptyState';
import { useTheme } from '../theme';

export default function OrdersScreen() {
  const { spacing } = useTheme();
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getOrders().then(setOrders).catch((e) => setError(e.message));
  }, []);

  if (error) return <ErrorBanner title="Could not load orders" subtitle={error} />;
  if (!orders) return <ActivityIndicator style={{ marginTop: spacing.xxl }} />;
  if (orders.length === 0) return <EmptyState title="No orders yet" subtitle="Your orders will show up here." />;

  return (
    <FlatList
      data={orders}
      keyExtractor={(o) => String(o.id)}
      renderItem={({ item }) => (
        <ListRow title={`Order #${item.id}`} subtitle={`${item.status} · ${formatDate(item.created_at)}`} />
      )}
    />
  );
}
