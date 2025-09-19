export type Ping = { hana: string | null };

export type CurrencyResp = { currency: string; rate: number | null };

export type Warehouse = { code: string; name: string };

export type Category = { category: string };

export type Brand = { Code: string; Name: string };

export type Product = {
    id: string;
    name: string;
    category?: string | null;
    unit?: string | null;
    price: number;
    stock: number;
    reserved: number;
};

export type Order = {
    docEntry: number;
    orderNumber: number;
    cardCode: string;
    cardName: string;
    docDate: string; // ISO date from SAP (YYYY-MM-DD)
    slpCode: number;
    discountPercent: number;
    docCurrency: string; // "UZS" | "USD" | ...
    rate?: number | null;
    totalBefore: number;
    discountSum: number;
    total: number;
    paidAmountDocCur: number;
};

export type Client = {
    id: string; // CardCode
    name: string; // CardName
    phone?: string | null;
    currency?: string | null;
    balance: number;
};

export type Vendor = Client & {
    address?: string | null;
    groupCode?: number | null;
};

export type Employee = {
    id: number;
    firstName: string;
    lastName: string;
    fullName: string;
    active: string | number | boolean; // OHEM.Active: ba'zan 'Y'/'N' yoki 0/1 bo'lishi mumkin
    workPhone?: string | null;
    roles?: string[];
};



export type SapError = { detail: string };