import React from 'react';
import Box from '../components/ui/Box';
import { useFetch } from '../hooks/useFetch';
import { api } from '../api/endpoints';
import { Employee } from '../types/sap';

const Users: React.FC = () => {
    // Generik turini beramiz: Employee[]
    const { data, loading } = useFetch<Employee[]>(api.users, []);
    const list = data ?? []; // null bo'lsa ham .map ishlasin

    const activeToYesNo = (v: Employee['active']) => {
        // 'Y'/'N' | 1/0 | true/false ga mos
        if (v === true || v === 'Y' || v === 1 || v === '1') return 'Yes';
        return 'No';
    };

    return (
        <Box title="Users">
            {loading && <div>Loading…</div>}
            <div className="cards">
                {list.map((u: Employee) => (
                    <div className="card" key={u.id}>
                        <div className="card__title">{u.fullName}</div>
                        <div className="card__meta">ID: {u.id} • Active: {activeToYesNo(u.active)}</div>
                        {u.roles?.length
                            ? <div className="badge-row">{u.roles.map((r) => <span key={r} className="badge">{r}</span>)}</div>
                            : <div className="muted">No roles</div>}
                    </div>
                ))}
            </div>
        </Box>
    );
};

export default Users;
