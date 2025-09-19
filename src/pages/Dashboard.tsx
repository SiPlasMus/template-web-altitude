import React from 'react';
import Box from '../components/ui/Box';
import { useFetch } from '../hooks/useFetch';
import { api } from '../api/endpoints';
import Loader from '../components/ui/Loader';

const Dashboard: React.FC = () => {
    const { data: ping, loading: loadingPing } = useFetch(api.ping, []);
    const { data: cur } = useFetch(() => api.currency('UZS'), []);

    return (
        <div className="grid grid--cols-3">
            <Box title="HANA Ping">
                {loadingPing ? <Loader /> : <div>Response: <b>{ping?.hana ?? '—'}</b></div>}
            </Box>
            <Box title="Currency (UZS)">
                <div>Rate: <b>{cur?.rate ?? '—'}</b></div>
            </Box>
            <Box title="Quick Links">
                <ul className="list">
                    <li>Products • Orders • Clients • Vendors • Warehouses • Categories • Users • Brands</li>
                </ul>
            </Box>
        </div>
    );
};

export default Dashboard;