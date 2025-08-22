import React, { useState } from 'react';

interface SplitPopupProps {
  isVisible: boolean;
  onClose: () => void;
  onConfirm: (days: number) => void;
  position: { x: number; y: number };
  taskName: string;
}

const SplitPopup: React.FC<SplitPopupProps> = ({
  isVisible,
  onClose,
  onConfirm,
  position,
  taskName
}) => {
  const [splitDays, setSplitDays] = useState(2);

  const handleConfirm = () => {
    onConfirm(splitDays);
    onClose();
  };

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: position.x,
        top: position.y,
        background: 'white',
        padding: '15px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        zIndex: 1000,
        minWidth: '250px'
      }}
    >
      <div style={{ marginBottom: '10px', fontWeight: 'bold' }}>
        Split Task: {taskName}
      </div>
      
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>
          Split after (days):
        </label>
        <input
          type="number"
          value={splitDays}
          onChange={(e) => setSplitDays(parseInt(e.target.value) || 1)}
          min="1"
          style={{
            width: '100%',
            padding: '5px',
            border: '1px solid #ddd',
            borderRadius: '3px'
          }}
        />
        <small style={{ color: '#666', fontSize: '12px', display: 'block', marginTop: '5px' }}>
          Note: A 1-day gap will be created between the split parts on the same line. You can then drag either part to a different line if needed.
        </small>
      </div>
      
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
        <button
          onClick={handleConfirm}
          style={{
            padding: '6px 12px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '3px',
            cursor: 'pointer'
          }}
        >
          Split
        </button>
        <button
          onClick={onClose}
          style={{
            padding: '6px 12px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '3px',
            cursor: 'pointer'
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default SplitPopup; 