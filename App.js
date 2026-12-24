import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native';
import OrdersScreen from './src/screens/OrdersScreen';
import RecentOrders from './src/components/RecentOrders';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <OrdersScreen />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
