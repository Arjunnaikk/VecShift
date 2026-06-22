import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode } from "../components/BaseNode";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  return (
    <BaseNode
    title="Output"
    outputs={[
      {
        id: `${id}-value`,
      },
    ]}
  >
    <Handle
      type="target"
      position={Position.Left}
      id={`${id}-value`}
    />
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    }}>
      <div>
        <label style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          fontSize: '13px',
          color: 'var(--text-secondary)',
        }}>
          <span>Name</span>
          <input 
            type="text" 
            value={currName} 
            onChange={handleNameChange}
            style={{
              padding: '8px 12px',
              borderRadius: 'var(--radius)',
              border: '1px solid var(--border)',
              backgroundColor: '#1a1a1a',
              color: 'var(--text)',
              fontSize: '12px',
              transition: 'all 0.2s',
            }}
            onFocus={(e) => e.target.style.borderColor = '#ffffff'}
            onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
          />
        </label>
      </div>
      <div>
        <label style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          fontSize: '13px',
          color: 'var(--text-secondary)',
        }}>
          <span>Type</span>
          <select value={outputType} onChange={handleTypeChange} style={{
            padding: '8px 12px',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--border)',
            backgroundColor: '#1a1a1a',
            color: 'var(--text)',
            fontSize: '12px',
            cursor: 'pointer',
          }}>
            <option value="Text">Text</option>
            <option value="File">Image</option>
          </select>
        </label>
      </div>
    </div>
    </BaseNode>
  );
}
