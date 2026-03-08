// inputNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => setCurrName(e.target.value);
  const handleTypeChange = (e) => setInputType(e.target.value);

  const handles = [
    { type: 'source', position: Position.Right, id: `${id}-value` }
  ];

  return (
    <BaseNode id={id} label="Input" handles={handles}>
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
        <select value={inputType} onChange={handleTypeChange} style={{ marginLeft: '8px', padding: '4px', borderRadius: '4px', border: '1px solid #ccc', width: '100%' }}>
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </label>
    </BaseNode>
  );
}
