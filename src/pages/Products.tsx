import React, { useMemo, useState } from 'react';
import Box from '../components/ui/Box';
import { useFetch } from '../hooks/useFetch';
import { api } from '../api/endpoints';
import Table, { Column } from '../components/ui/Table';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import { Product, Warehouse } from '../types/sap';

const priceListOptions = [
    { value: 1, label: 'Price List 1' },
    { value: 2, label: 'Price List 2' },
    { value: 3, label: 'Price List 3' },
];

const Products: React.FC = () => {
    const [search, setSearch] = useState('');
    const [whs, setWhs] = useState<string>('');
    const [pl, setPl] = useState<number>(1);

    const { data: warehouses } = useFetch<Warehouse[]>(() => api.warehouses(undefined), []);

    const fetchFn = () => api.products({ search: search || undefined, whs: whs || undefined, price_list: pl, limit: 200 });
    const { data: items, loading } = useFetch(fetchFn, [search, whs, pl]);

    const columns: Column<Product>[] = useMemo(() => ([
        { key: 'id', header: 'Code', className: 'mono' },
        { key: 'name', header: 'Name', className: 'clamp' },  // ← ellipsis
        { key: 'category', header: 'Category' },
        { key: 'unit', header: 'Unit', width: 80 },
        { key: 'price', header: 'Price', render: r => r.price.toLocaleString() },
        { key: 'stock', header: 'Stock', width: 90 },
        { key: 'reserved', header: 'Reserved', width: 90 },
    ]), []);

    return (
        <div className="stack">
            <Box title="Filters" toolbar={null}>
                <div className="form-grid">
                    <div className="box">
                        <Input placeholder="Search code/name" value={search} onChange={(e) => setSearch(e.target.value)} />
                    </div>
                    <div className="box">
                        <Select label="Warehouse" value={whs} onChange={(e) => setWhs(e.target.value)}
                                options={[{ value: '', label: 'All warehouses' }, ...(warehouses?.map(w => ({ value: w.code, label: `${w.code} — ${w.name}` })) || [])]} />
                    </div>
                    <div className="box">
                        <Select label="Price List" value={pl} onChange={(e) => setPl(Number(e.target.value))}
                                options={priceListOptions} />
                    </div>
                </div>
            </Box>

            <Box title="Products">
                {loading && <div>Loading…</div>}
                {items && <Table rows={items} columns={columns} rowKey={(r) => r.id} />}
            </Box>
        </div>
    );
};

export default Products;