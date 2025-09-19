import React, { useMemo } from 'react';
import Box from '../components/ui/Box';
import { useFetch } from '../hooks/useFetch';
import { api } from '../api/endpoints';
import Table, { Column } from '../components/ui/Table';
import { Client } from '../types/sap';

const Clients: React.FC = () => {
    const { data, loading } = useFetch(api.clients, []);

    const cols: Column<Client>[] = useMemo(() => ([
        { key: 'id', header: 'Code' },
        { key: 'name', header: 'Name' },
        { key: 'phone', header: 'Phone' },
        { key: 'currency', header: 'Cur', width: 60 },
        { key: 'balance', header: 'Balance', render: r => r.balance.toLocaleString() },
    ]), []);

    return (
        <Box title="Clients">
            {loading && <div>Loading…</div>}
            {data && <Table rows={data} columns={cols} rowKey={(r) => r.id} />}
        </Box>
    );
};

export default Clients;