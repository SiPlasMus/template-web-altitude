import React, { useMemo, useState } from 'react';
import Box from '../components/ui/Box';
import { api } from '../api/endpoints';
import { useFetch } from '../hooks/useFetch';
import Table, { Column } from '../components/ui/Table';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import { Order } from '../types/sap';

const Orders: React.FC = () => {
    const [role, setRole] = useState<'admin' | 'other'>('admin');
    const [managerCode, setManagerCode] = useState<string>('');

    const fetchFn = () => api.orders({ role: role === 'admin' ? 'admin' : undefined, managerCode: role !== 'admin' && managerCode ? Number(managerCode) : undefined });
    const { data: orders, loading } = useFetch(fetchFn, [role, managerCode]);

    const columns: Column<Order>[] = useMemo(() => ([
        { key: 'orderNumber', header: 'Order #', className: 'mono' },
        { key: 'docDate', header: 'Date', className: 'mono', render: r => String(r.docDate).slice(0,10) },
        { key: 'cardName', header: 'Client' },
        { key: 'docCurrency', header: 'Cur', width: 60, className: 'mono' },
        { key: 'totalBefore', header: 'Before', className: 'num', render: r => r.totalBefore.toLocaleString() },
        { key: 'discountPercent', header: 'Disc %', className: 'num' },
        { key: 'discountSum', header: 'Disc Sum', className: 'num', render: r => r.discountSum.toLocaleString() },
        { key: 'total', header: 'Total', className: 'num', render: r => r.total.toLocaleString() },
        { key: 'paidAmountDocCur', header: 'Paid', className: 'num', render: r => r.paidAmountDocCur.toLocaleString() },
    ]), []);

    return (
        <div className="stack">
            <Box title="Filters">
                <div className="form-grid">
                    <div className="box">
                        <Select label="Role" value={role} onChange={(e) => setRole(e.target.value as any)} options={[{ value: 'admin', label: 'admin' }, { value: 'other', label: 'other' }]} />
                    </div>
                    {role !== 'admin' && (
                        <div className="box">
                            <Input label="Manager (SlpCode)" placeholder="e.g. 1" value={managerCode} onChange={(e) => setManagerCode(e.target.value)} />
                        </div>
                    )}
                </div>
            </Box>

            <Box title="Orders">
                {loading && <div>Loading…</div>}
                {orders && <Table rows={orders} columns={columns} rowKey={(r) => r.docEntry} />}
            </Box>
        </div>
    );
};

export default Orders;