import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const ChartNode = ({ id, data }) => {
    const [chartType, setChartType] = useState(data?.chartType || 'bar');

    const handles = [
        { type: 'target', position: Position.Left, id: `${id}-data` },
        { type: 'source', position: Position.Right, id: `${id}-output` }
    ];

    return (
        <BaseNode id={id} label="Chart Visualizer" handles={handles}>
            <label>
                Type:
                <select value={chartType} onChange={(e) => setChartType(e.target.value)} style={{ marginLeft: '8px', padding: '4px', borderRadius: '4px', width: '100%' }}>
                    <option value="bar">Bar Chart</option>
                    <option value="line">Line Chart</option>
                    <option value="pie">Pie Chart</option>
                </select>
            </label>
            <div style={{ marginTop: '10px', height: '40px', background: '#e0e7ff', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '12px', color: '#4f46e5' }}>{chartType.toUpperCase()} Preview</span>
            </div>
        </BaseNode>
    );
}
