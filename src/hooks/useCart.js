import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'cart.v1';

export function useCart() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((raw) => raw && setItems(JSON.parse(raw)));
  }, []);

  const persist = useCallback((next) => {
    setItems(next);
    AsyncStorage.setItem(KEY, JSON.stringify(next));
  }, []);

  const add = (product) => {
    const existing = items.find((i) => i.sku === product.sku);
    persist(existing
      ? items.map((i) => (i.sku === product.sku ? { ...i, qty: i.qty + 1 } : i))
      : [...items, { ...product, qty: 1 }]);
  };

  const setQty = (sku, qty) => persist(qty <= 0 ? items.filter((i) => i.sku !== sku) : items.map((i) => (i.sku === sku ? { ...i, qty } : i)));
  const clear = () => persist([]);
  const totalCents = items.reduce((sum, i) => sum + i.priceCents * i.qty, 0);

  return { items, add, setQty, clear, totalCents };
}
