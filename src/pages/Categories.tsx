import React from 'react';
import Box from '../components/ui/Box';
import { useFetch } from '../hooks/useFetch';
import { api } from '../api/endpoints';

const Categories: React.FC = () => {
    const { data, loading } = useFetch(api.categories, []);

    return (
        <Box title="Categories">
            {loading && <div>Loading…</div>}
            <ul className="chips">
                {data?.map((c) => (
                    <li className="chip" key={c.category}>{c.category}</li>
                ))}
            </ul>
        </Box>
    );
};

export default Categories;