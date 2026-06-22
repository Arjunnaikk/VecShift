import { Handle, Position } from 'reactflow';
import { BaseNode } from "../components/BaseNode";

export const LLMNode = ({ id, data }) => {

  return (
    <BaseNode
    title="LLM"
    outputs={[
      {
        id: `${id}-response`,
      },
    ]}
  >
    <Handle
      type="target"
      position={Position.Left}
      id={`${id}-system`}
      style={{top: `${100/3}%`}}
    />
    <Handle
      type="target"
      position={Position.Left}
      id={`${id}-prompt`}
      style={{top: `${200/3}%`}}
    />
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    }}>
      <div>
        <span style={{
          fontSize: '13px',
          color: 'var(--text-secondary)',
        }}>Language Model</span>
      </div>
      <div>
        <span style={{
          fontSize: '12px',
          color: 'var(--text-tertiary)',
        }}>Processes input prompts</span>
      </div>
    </div>
    <Handle
      type="source"
      position={Position.Right}
      id={`${id}-response`}
    />
    </BaseNode>
  );
}
