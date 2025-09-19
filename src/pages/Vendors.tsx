import React, { useMemo } from 'react';
import Box from '../components/ui/Box';
import { api } from '../api/endpoints';
import { useFetch } from '../hooks/useFetch';
import Table, { Column } from '../components/ui/Table';
import { Vendor } from '../types/sap';

const Vendors: React.FC = () => {
    const { data, loading } = useFetch(api.vendors, []);

    const cols: Column<Vendor>[] = useMemo(() => ([
        { key: 'id', header: 'Code' },
        { key: 'name', header: 'Name' },
        { key: 'phone', header: 'Phone' },
        { key: 'currency', header: 'Cur', width: 60 },
        { key: 'balance', header: 'Balance', render: r => r.balance.toLocaleString() },
        { key: 'address', header: 'Address' },
    ]), []);

    return (
        <Box title="Vendors">
            {loading && <div>Loading…</div>}
            {data && <Table rows={data} columns={cols} rowKey={(r) => r.id} />}
        </Box>
    );
};

export default Vendors;