import { Handle, Position } from "reactflow";

export const BaseNode = ({
  title,
  children,
  inputs = [],
  outputs = [],
  width = 250,
  height = 120,
}) => {
  return (
    <div
      style={{
        width,
        minHeight: height,
        background: "linear-gradient(135deg, #1a1a1a 0%, #262626 100%)",
        border: "1px solid var(--border-light)",
        borderRadius: "var(--radius-lg)",
        color: "var(--text)",
        padding: "16px",
        boxShadow: "var(--shadow-lg)",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
    >
      {inputs.map((input, index) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={input.id}
          style={{
            top: 40 + index * 25,
            width: 12,
            height: 12,
            background: "#ffffff",
            border: "2px solid #1a1a1a",
            boxShadow: "0 0 8px rgba(255, 255, 255, 0.6)",
          }}
        />
      ))}

      <div style={{
        fontWeight: 600,
        fontSize: 15,
        marginBottom: 12,
        borderBottom: "1px solid var(--border)",
        paddingBottom: 8,
        color: "var(--text)",
        letterSpacing: '-0.3px',
      }}>
        <strong>{title}</strong>
      </div>

      <div style={{ color: "var(--text-secondary)" }}>{children}</div>

      {outputs.map((output, index) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={output.id}
          style={{
            top: 40 + index * 25,
            width: 12,
            height: 12,
            background: "#ffffff",
            border: "2px solid #1a1a1a",
            boxShadow: "0 0 8px rgba(255, 255, 255, 0.6)",
          }}
        />
      ))}
    </div>
  );
};