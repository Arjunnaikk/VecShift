import { BaseNode } from "../components/BaseNode";

export const DatabaseNode = ({ id }) => {
  return (
    <BaseNode
      title="Database"
      inputs={[
        { id: `${id}-query` }
      ]}
      outputs={[
        { id: `${id}-result` }
      ]}
    >
      <div>
        <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>Execute Query</span>
      </div>
    </BaseNode>
  );
};