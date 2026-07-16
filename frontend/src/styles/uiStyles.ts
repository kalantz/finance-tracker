export const page = (maxWidth: number = 900): React.CSSProperties => ({
    maxWidth: maxWidth,
    margin: '40px auto',
    padding: 24,
})

export const card: React.CSSProperties = {
    border: '1px solid #ddd',
    borderRadius: 12,
    padding: '14px 16px',
    background: '#fff',
    boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
}

export const form = {
    grid: {
        display: 'grid',
        gap: 10,
        marginBottom: 20,
    } as React.CSSProperties,

    input: {
        padding: '10px 12px',
        border: '1px solid #d1d5db',
        borderRadius: 8,
    } as React.CSSProperties,

    button: {
        padding: '10px 12px',
        border: '1px solid #111827',
        borderRadius: 8,
        background: '#111827',
        color: '#fff',
        cursor: 'pointer',
    } as React.CSSProperties,
}

export const table = {
    wrapper: {
        overflowX: 'auto',
    } as React.CSSProperties,

    table: {
        width: '100%',
        borderCollapse: 'collapse',
        tableLayout: 'fixed',
    } as React.CSSProperties,

    headerCell: {
        textAlign: 'left',
        padding: '10px 12px',
        borderBottom: '1px solid #ddd',
    } as React.CSSProperties,

    headerCellRight: {
        textAlign: 'right',
        padding: '10px 12px',
        borderBottom: '1px solid #ddd',
    } as React.CSSProperties,

    cell: {
        padding: '10px 12px',
        borderBottom: '1px solid #ddd',
    } as React.CSSProperties,

    cellRight: {
        textAlign: 'right',
        padding: '10px 12px',
        borderBottom: '1px solid #ddd',
        fontVariantNumeric: 'tabular-nums',
    } as React.CSSProperties,

    cellNowrap: {
        padding: '10px 12px',
        borderBottom: '1px solid #ddd',
        whiteSpace: 'nowrap',
    } as React.CSSProperties,

    cellTruncate: {
        padding: '10px 12px',
        borderBottom: '1px solid #ddd',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
    } as React.CSSProperties,

    cellWrap: {
        padding: '10px 12px',
        borderBottom: '1px solid #f0f0f0',
        whiteSpace: 'normal',
        wordBreak: 'break-word',
    } as React.CSSProperties,
}

export const nav = {
    bar: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '14px 24px',
        borderBottom: '1px solid #ddd',
        background: '#fff',
    } as React.CSSProperties,

    links: {
        display: 'flex',
        gap: 16,
    } as React.CSSProperties,

    link: {
        color: '#111827',
        textDecoration: 'none',
        fontWeight: 500,
    } as React.CSSProperties,

    logoutButton: {
        padding: '6px 12px',
        border: '1px solid #d1d5db',
        borderRadius: 8,
        background: '#111827',
        cursor: 'pointer',
    } as React.CSSProperties,
}

export const actions = {
    cell: {
        padding: '10px 12px',
        borderBottom: '1px solid #f0f0f0',
        whiteSpace: 'nowrap',
    } as React.CSSProperties,

    button: {
        padding: '6px 12px',
        margin: 6,
        border: '1px solid #d1d5db',
        background: '#fff',
        cursor: 'pointer',
        fontSize: 13,
    } as React.CSSProperties,

    deleteButton: {
        padding: '4px 10px',
        border: '1px solid #d1d5db',
        borderRadius: 6,
        background: '#fff',
        color: '#b91c1c',
        cursor: 'pointer',
        fontSize: 13,
    } as React.CSSProperties,

    headerCell: {
        textAlign: 'left',
        padding: '10px 12px',
        borderBottom: '1px solid #ddd',
    } as React.CSSProperties,

    editInput: {
        width: '100%',
        padding: '6px 8px',
        border: '1px solid #d1d5db',
        borderRadius: 6,
        fontSize: 14,
    } as React.CSSProperties,
}
