import React from 'react';
import Tooltip from './components/Tooltip';
import './styles.css';

function App() {
  return (
    <div style={{ margin: '100px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Tooltip Component Demo</h1>
      <p>
        Hover over this{' '}
        <Tooltip text="This is additional info shown on hover!">
          <span style={{ textDecoration: 'underline', color: 'blue' }}>text</span>
        </Tooltip>{' '}
        to see the tooltip.
      </p>
    </div>
  );
}

export default App;
