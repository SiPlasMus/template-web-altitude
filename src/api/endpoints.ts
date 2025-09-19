import client from './client';
import {
    Ping,
    CurrencyResp,
    Warehouse,
    Category,
    Brand,
    Product,
    Order,
    Client,
    Vendor,
    Employee
} from '../types/sap';

export const api = {
    ping: async () => (await client.get<Ping>('/sap/ping')).data,
    currency: async (currency = 'UZS') =>
        (await client.get<CurrencyResp>('/sap/currency', { params: { currency } })).data,
    warehouses: async (prefix?: string) =>
        (await client.get<Warehouse[]>('/sap/warehouses', { params: { prefix } })).data,
    categories: async () => (await client.get<Category[]>('/sap/categories')).data,
    brands: async () => (await client.get<Brand[]>('/sap/brands')).data,
    products: async (params?: { whs?: string; price_list?: number; search?: string; limit?: number }) =>
        (await client.get<Product[]>('/sap/products', { params })).data,
    orders: async (params?: { managerCode?: number; role?: 'admin' | string }) =>
        (await client.get<Order[]>('/sap/orders', { params })).data,
    clients: async () => (await client.get<Client[]>('/sap/clients')).data,
    vendors: async () => (await client.get<Vendor[]>('/sap/vendors')).data,
    users: async () => (await client.get<Employee[]>('/sap/users')).data,
};