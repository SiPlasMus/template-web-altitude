export type Column<T> = {
    key: keyof T | string;
    header: string;
    width?: string | number;
    render?: (row: T) => React.ReactNode;
    className?: string;            // ← NEW
};

interface TableProps<T> {
    rows: T[];
    columns: Column<T>[];
    rowKey: (row: T) => string | number;
}

export default function Table<T>({ rows, columns, rowKey }: TableProps<T>) {
    return (
        <div className="table-wrap">
            <table className="table">
                <thead>
                <tr>
                    {columns.map((c) => (
                        <th key={String(c.key)} className={c.className} style={{ width: c.width }}>
                            {c.header}
                        </th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {rows.map((r) => (
                    <tr key={rowKey(r)}>
                        {columns.map((c) => (
                            <td key={String(c.key)} className={c.className} data-th={c.header}>
                                {c.render ? c.render(r) : (r as any)[c.key as any]}
                            </td>
                        ))}
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
