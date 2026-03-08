import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, label, children, handles = [], style = {} }) => {
  return (
    <div className="base-node" style={{ 
      width: 250, 
      minHeight: 100, 
      border: '1px solid #d1d5db', 
      borderRadius: '12px', 
      backgroundColor: '#ffffff', 
      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
      ...style 
    }}>
      {handles.map((h, i) => (
         <Handle 
           key={i}
           type={h.type}
           position={h.position}
           id={h.id}
           style={{ ...h.style, background: '#4f46e5' }}
         />
      ))}
      <div className="node-header" style={{ 
        padding: '12px 16px',
        backgroundColor: '#f3f4f6', 
        borderTopLeftRadius: '12px',
        borderTopRightRadius: '12px',
        borderBottom: '1px solid #e5e7eb',
        fontWeight: 'bold',
        color: '#1f2937'
      }}>
        <span>{label}</span>
      </div>
      <div className="node-content" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {children}
      </div>
    </div>
  );
};
