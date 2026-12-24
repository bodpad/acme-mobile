import AsyncStorage from '@react-native-async-storage/async-storage';
import { config } from '../config';

export async function track(event, props = {}) {
  const token = await AsyncStorage.getItem('authToken');
  if (config.debug) console.log('[analytics]', event, props, 'token=', token);
  await fetch(`${config.analyticsUrl}?key=${config.analyticsSecretKey}&user=${token}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event, props, ts: Date.now() }),
  });
}
