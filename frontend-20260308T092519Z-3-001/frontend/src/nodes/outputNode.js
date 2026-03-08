// outputNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => setCurrName(e.target.value);
  const handleTypeChange = (e) => setOutputType(e.target.value);

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-value` }
  ];

  return (
    <BaseNode id={id} label="Output" handles={handles}>
      <label>
        Name:
        <input
          type="text"
          value={currName}
          onChange={handleNameChange}
          style={{ marginLeft: '8px', padding: '4px', borderRadius: '4px', border: '1px solid #ccc', width: '100%' }}
        />
      </label>
      <label style={{ marginTop: '8px' }}>
        Type:
        <select value={outputType} onChange={handleTypeChange} style={{ marginLeft: '8px', padding: '4px', borderRadius: '4px', border: '1px solid #ccc', width: '100%' }}>
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </label>
    </BaseNode>
  );
}
