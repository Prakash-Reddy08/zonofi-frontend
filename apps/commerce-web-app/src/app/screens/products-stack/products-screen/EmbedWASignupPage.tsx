import React from 'react';
import { launchWhatsAppSignup } from '@zonofi/shared';

export const EmbedWASignupPage: React.FC = () => {
  const buttonStyle = {
    backgroundColor: '#1877f2',
    border: '0',
    borderRadius: '4px',
    color: '#fff',
    cursor: 'pointer',
    fontFamily: 'Helvetica, Arial, sans-serif',
    fontSize: '16px',
    fontWeight: 'bold',
    height: '40px',
    padding: '0 24px',
  };
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <button onClick={launchWhatsAppSignup} style={buttonStyle}>
        Login with Facebook
      </button>
    </div>
  );
};
