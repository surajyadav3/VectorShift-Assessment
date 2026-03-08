import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
    const [condition, setCondition] = useState(data?.condition || 'equals');

    const handles = [
        { type: 'target', position: Position.Left, id: `${id}-input` },
        { type: 'source', position: Position.Right, id: `${id}-true`, style: { top: '30%' } },
        { type: 'source', position: Position.Right, id: `${id}-false`, style: { top: '70%' } }
    ];

    return (
        <BaseNode id={id} label="Filter" handles={handles}>
            <label>
                Condition:
                <select value={condition} onChange={(e) => setCondition(e.target.value)} style={{ marginLeft: '8px', padding: '4px', borderRadius: '4px', width: '100%' }}>
                    <option value="equals">Equals (==)</option>
                    <option value="greater">Greater Than (&gt;)</option>
                    <option value="less">Less Than (&lt;)</option>
                    <option value="contains">Contains</option>
                </select>
            </label>
        </BaseNode>
    );
}
