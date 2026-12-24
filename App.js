import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native';
import OrdersScreen from './src/screens/OrdersScreen';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <OrdersScreen />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
