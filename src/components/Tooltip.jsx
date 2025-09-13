import React, { useState } from 'react';
import '../styles.css'; // Optional CSS for tooltip styling

const Tooltip = ({ text, children }) => {
  const [visible, setVisible] = useState(false);

  return (
    <span
      className="tooltip-wrapper"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      style={{ position: 'relative', cursor: 'pointer' }}
    >
      {children}
      {visible && (
        <div className="tooltip-box">
          {text}
        </div>
      )}
    </span>
  );
};

export default Tooltip;
