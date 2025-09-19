import React from 'react';
import Box from '../components/ui/Box';
import { useFetch } from '../hooks/useFetch';
import { api } from '../api/endpoints';

const Warehouses: React.FC = () => {
    const { data, loading } = useFetch(() => api.warehouses(undefined), []);

    return (
        <Box title="Warehouses">
            {loading && <div>Loading…</div>}
            <ul className="list">
                {data?.map((w) => (
                    <li key={w.code}><b>{w.code}</b> — {w.name}</li>
                ))}
            </ul>
        </Box>
    );
};

export default Warehouses;