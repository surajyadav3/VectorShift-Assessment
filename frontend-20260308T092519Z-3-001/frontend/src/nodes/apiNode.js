import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const ApiNode = ({ id, data }) => {
    const [method, setMethod] = useState(data?.method || 'GET');
    const [url, setUrl] = useState(data?.url || 'https://api.example.com');

    const handles = [
        { type: 'target', position: Position.Left, id: `${id}-trigger` },
        { type: 'source', position: Position.Right, id: `${id}-response` },
        { type: 'source', position: Position.Right, id: `${id}-error`, style: { top: '70%' } }
    ];

    return (
        <BaseNode id={id} label="API Request" handles={handles}>
            <label>
                Method:
                <select value={method} onChange={(e) => setMethod(e.target.value)} style={{ marginLeft: '8px', padding: '4px', borderRadius: '4px', width: '100%' }}>
                    <option value="GET">GET</option>
                    <option value="POST">POST</option>
                    <option value="PUT">PUT</option>
                </select>
            </label>
            <label style={{ marginTop: '8px' }}>
                URL:
                <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    style={{ marginLeft: '8px', padding: '4px', borderRadius: '4px', border: '1px solid #ccc', width: '100%' }}
                />
            </label>
        </BaseNode>
    );
}
