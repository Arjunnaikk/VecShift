import { BaseNode } from "../components/BaseNode";

export const APINode = ({ id }) => {
  return (
    <BaseNode
      title="API"
      inputs={[
        { id: `${id}-request` }
      ]}
      outputs={[
        { id: `${id}-response` }
      ]}
    >
      <div>
        <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>REST API Call</span>
      </div>
    </BaseNode>
  );
};