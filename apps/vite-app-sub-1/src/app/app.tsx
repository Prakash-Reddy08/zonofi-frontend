import React from 'react';
import { MyViteLib } from '@zonofi/my-vite-lib';
const App: React.FC = () => {
  return (
    <div
      style={{
        padding: '20px',
        border: '2px solid #4CAF50',
        borderRadius: '8px',
        backgroundColor: '#f9f9f9',
        margin: '10px',
      }}
    >
      <h2 style={{ color: '#4CAF50' }}>Remote App (vite-app-sub-1)</h2>
      <p>
        This is the remote application successfully loaded via Module
        Federation!
      </p>
      <p>Current time: {new Date().toLocaleTimeString()}</p>
      <button
        onClick={() => alert('Hello from Remote App!')}
        style={{
          padding: '10px 20px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Click Me!
      </button>
      <MyViteLib />
    </div>
  );
};

export default App;
