// draggableNode.js

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className={type}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = 'var(--shadow)';
          e.currentTarget.style.borderColor = 'var(--primary)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
          e.currentTarget.style.borderColor = 'var(--border)';
        }}
        style={{ 
          cursor: 'grab', 
          minWidth: '90px', 
          height: '40px',
          display: 'flex', 
          alignItems: 'center', 
          borderRadius: '1px',
          backgroundColor: 'linear-gradient(135deg, #1f1f1f 0%, #2a2a2a 100%)',
          justifyContent: 'center', 
          flexDirection: 'column',
          border: '1px solid var(--border)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          fontSize: '14px',
          fontWeight: '600',
        }} 
        draggable
      >
          <span style={{ color: 'var(--text)', letterSpacing: '-0.3px' }}>{label}</span>
      </div>
    );
  };
  