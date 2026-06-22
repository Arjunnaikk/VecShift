import { BaseNode } from "../components/BaseNode";

export const MathNode = ({ id }) => {
  return (
    <BaseNode
      title="Math"
      inputs={[
        { id: `${id}-a` },
        { id: `${id}-b` }
      ]}
      outputs={[
        { id: `${id}-result` }
      ]}
    >
      <div>
        <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>Calculate Values</span>
      </div>
    </BaseNode>
  );
};