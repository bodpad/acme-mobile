import Constants from 'expo-constants';

const extra = (Constants.expoConfig && Constants.expoConfig.extra) || {};

export const API_BASE_URL = extra.apiBaseUrl || 'https://api.acme.example';
