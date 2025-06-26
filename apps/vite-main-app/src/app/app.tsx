import React from 'react';
import RemoteAppWrapper from '../components/RemoteAppWrapper';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <header
        style={{
          borderBottom: '2px solid #333',
          paddingBottom: '10px',
          marginBottom: '20px',
        }}
      >
        <h1 style={{ color: '#333' }}>Main Host App (vite-main-app)</h1>
      </header>
      <main>
        <p>This is the main host application running on port 4200.</p>

        {/* Load the remote app */}
        <RemoteAppWrapper />

        <footer
          style={{
            marginTop: '40px',
            padding: '20px',
            backgroundColor: '#f0f0f0',
            borderRadius: '8px',
          }}
        >
          <p>
            <strong>Status:</strong> Host app successfully running!
          </p>
          <p>
            <strong>Remote:</strong> Loading from http://localhost:4201
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
