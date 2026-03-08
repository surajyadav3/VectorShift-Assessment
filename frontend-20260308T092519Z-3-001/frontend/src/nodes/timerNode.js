import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TimerNode = ({ id, data }) => {
    const [delay, setDelay] = useState(data?.delay || 1000);

    const handles = [
        { type: 'target', position: Position.Left, id: `${id}-start` },
        { type: 'source', position: Position.Right, id: `${id}-end` }
    ];

    return (
        <BaseNode id={id} label="Timer Delay" handles={handles}>
            <label>
                Delay (ms):
                <input
                    type="number"
                    value={delay}
                    onChange={(e) => setDelay(parseInt(e.target.value))}
                    style={{ marginLeft: '8px', padding: '4px', borderRadius: '4px', border: '1px solid #ccc', width: '100%' }}
                />
            </label>
        </BaseNode>
    );
}
