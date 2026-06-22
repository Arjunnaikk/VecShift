import { BaseNode } from "../components/BaseNode";

export const EmailNode = ({ id }) => {
  return (
    <BaseNode
      title="Email"
      inputs={[
        { id: `${id}-message` }
      ]}
      outputs={[
        { id: `${id}-status` }
      ]}
    >
      <div>
        <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>Send Email</span>
      </div>
    </BaseNode>
  );
};