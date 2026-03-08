// textNode.js

import { useState, useEffect, useRef } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 250, height: 100 });

  useEffect(() => {
    // Parse variables
    const regex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
    const matches = [];
    let match;
    while ((match = regex.exec(currText)) !== null) {
      if (!matches.includes(match[1])) {
        matches.push(match[1]);
      }
    }
    setVariables(matches);

    // Auto resize
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'; // reset for calculation
      textareaRef.current.style.width = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      const scrollWidth = textareaRef.current.scrollWidth;

      setDimensions({
        width: Math.max(250, Math.min(scrollWidth + 40, 500)),
        height: Math.max(100, Math.min(scrollHeight + 80, 400))
      });
      textareaRef.current.style.height = scrollHeight + 'px';
    }
  }, [currText]);

  const handleTextChange = (e) => setCurrText(e.target.value);

  const handles = [
    { type: 'source', position: Position.Right, id: `${id}-output` }
  ];

  // Add variable handles on the left
  variables.forEach((variable, index) => {
    handles.push({
      type: 'target',
      position: Position.Left,
      id: `${id}-var-${variable}`,
      style: { top: `${(index + 1) * 20 + 50}px` } // space them out
    });
  });

  return (
    <BaseNode id={id} label="Text" handles={handles} style={{ width: dimensions.width, minHeight: dimensions.height }}>
      <label>
        Text:
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          style={{
            marginLeft: '8px', padding: '4px', borderRadius: '4px', border: '1px solid #ccc',
            width: '100%', resize: 'none', overflow: 'hidden', minHeight: '40px'
          }}
        />
      </label>
    </BaseNode>
  );
}
