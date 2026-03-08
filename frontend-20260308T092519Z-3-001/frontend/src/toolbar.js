// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div style={{ padding: '10px' }}>
            <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='api' label='API Request' />
                <DraggableNode type='filter' label='Filter' />
                <DraggableNode type='math' label='Math Op' />
                <DraggableNode type='timer' label='Timer Delay' />
                <DraggableNode type='chart' label='Chart' />
            </div>
        </div>
    );
};
