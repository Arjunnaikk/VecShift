import { useState } from 'react';
import { BaseNode } from "../components/BaseNode";
import { useStore } from '../store';

const MIN_WIDTH = 260;
const MAX_WIDTH = 480;
const MIN_HEIGHT = 160;
const MAX_HEIGHT = 560;
const VARIABLE_PATTERN = /\{\{\s*([A-Za-z_$][\w$]*)\s*\}\}/g;

const getVariables = (text) => Array.from(new Set(Array.from(text.matchAll(VARIABLE_PATTERN), (match) => match[1])));

const getWidth = (text) => {
  const longestLine = text.split('\n').reduce((longest, line) => Math.max(longest, line.length), 0);

  return Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, 220 + longestLine * 8));
};

const getHeight = (text, variableCount) => {
  const lineCount = Math.max(1, text.split('\n').length);

  return Math.min(
    MAX_HEIGHT,
    Math.max(MIN_HEIGHT, 130 + lineCount * 24 + Math.max(0, variableCount - 1) * 28)
  );
};

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  const variableNames = getVariables(currText);

  const nodeWidth = getWidth(currText);
  const nodeHeight = getHeight(currText, variableNames.length);
  const textareaHeight = Math.max(72, nodeHeight - 96);

  const handleTextChange = (e) => {
    const nextValue = e.target.value;

    setCurrText(nextValue);
    updateNodeField(id, 'text', nextValue);
  };
  console.log("Detected Variables:", variableNames);

  return (
    <BaseNode
      title="Text"
      width={nodeWidth}
      height={nodeHeight}
      inputs={variableNames.map((variableName) => ({
        id: `${id}-var-${variableName}`,
      }))}
      outputs={[
        {
          id: `${id}-output`,
        },
      ]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div>
          <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>Text Template</span>
        </div>
        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Template:</span>
          <textarea
            value={currText}
            onChange={handleTextChange}
            style={{
              width: '100%',
              minHeight: textareaHeight,
              resize: 'none',
              borderRadius: 'var(--radius)',
              border: '1px solid var(--border)',
              background: '#1a1a1a',
              color: 'var(--text)',
              padding: '10px',
              boxSizing: 'border-box',
              fontSize: '12px',
              fontFamily: 'monospace',
              transition: 'all 0.2s',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#ffffff';
              e.target.style.boxShadow = '0 0 8px rgba(255, 255, 255, 0.2)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'var(--border)';
              e.target.style.boxShadow = 'none';
            }}
          />
        </label>
      </div>
    </BaseNode>
  );
}
