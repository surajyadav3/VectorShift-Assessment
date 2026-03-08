import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const MathNode = ({ id, data }) => {
    const [operation, setOperation] = useState(data?.operation || 'add');

    const handles = [
        { type: 'target', position: Position.Left, id: `${id}-x`, style: { top: '30%' } },
        { type: 'target', position: Position.Left, id: `${id}-y`, style: { top: '70%' } },
        { type: 'source', position: Position.Right, id: `${id}-result` }
    ];

    return (
        <BaseNode id={id} label="Math Op" handles={handles}>
            <label>
                Operation:
                <select value={operation} onChange={(e) => setOperation(e.target.value)} style={{ marginLeft: '8px', padding: '4px', borderRadius: '4px', width: '100%' }}>
                    <option value="add">Add (+)</option>
                    <option value="sub">Subtract (-)</option>
                    <option value="mult">Multiply (*)</option>
                    <option value="div">Divide (/)</option>
                </select>
            </label>
        </BaseNode>
    );
}
