import { BaseNode } from "../components/BaseNode";

export const ConditionNode = ({ id }) => {
  return (
    <BaseNode
      title="Condition"
      inputs={[
        { id: `${id}-input` }
      ]}
      outputs={[
        { id: `${id}-true` },
        { id: `${id}-false` }
      ]}
    >
      <div>
        <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>If / Else Logic</span>
      </div>
    </BaseNode>
  );
};