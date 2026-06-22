import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div style={{ padding: '24px' }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '16px',
                paddingBottom: '16px',
                borderBottom: '1px solid var(--border)',
            }}>
                <h2 style={{
                    margin: 0,
                    fontSize: '18px',
                    fontWeight: '600',
                    color: 'var(--text)',
                    letterSpacing: '-0.5px',
                }}>
                    Pipeline Builder
                </h2>
            </div>
            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                background: 'linear-gradient(135deg, #141414 0%, #111111 100%)',
                border: "1px solid var(--border)",
                borderRadius: "5px",
                padding: "15px",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                boxShadow: 'var(--shadow)'
            }}>
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='api' label='API' />
                <DraggableNode type='database' label='Database' />
                <DraggableNode type='math' label='Math' />
                <DraggableNode type='condition' label='Condition' />
                <DraggableNode type='email' label='Email' />
            </div>
        </div>
    );
};
