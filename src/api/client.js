import { request } from './request';

export const getOrders = (page = 1) => request(`/orders?page=${page}`);

export const getOrder = (id) => request(`/orders/${encodeURIComponent(id)}`);
