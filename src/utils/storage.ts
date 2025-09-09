import type { Order } from '../types/Orders';

const STORAGE_KEY = 'orders';

export const saveOrders = (orders: Order[]): void => {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
};

export const loadOrders = (): Order[] => {
  const data = sessionStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
};