import React, { useState } from 'react';

export const ToggleSwitch = ({
  isDevMode,
  setIsDevMode,
}: {
  isDevMode: boolean;
  setIsDevMode: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const toggleSwitch = () => {
    setIsDevMode((prev) => !prev);
  };

  return (
    <div
      style={{
        display: 'flex',
        gap: '8px',
        padding: '8px 12px',
        alignItems: 'center',
        background: '#FFFFFF',
        boxSizing: 'border-box',
        border: '1px solid #D9D9D9',
        borderRadius: '50px',
      }}
    >
      <div
        onClick={toggleSwitch}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          boxSizing: 'border-box',
          padding: '2px',
          borderRadius: '50px',
          background: isDevMode ? '#E8F6FD' : '#F0F0F0',
          width: '36px',
          height: '20px',
          position: 'relative',
          transition: 'background 0.3s ease',
        }}
      >
        <div
          style={{
            width: '16px',
            height: '16px',
            borderRadius: '50%',
            position: 'absolute',
            background: isDevMode ? '#2ABB7F' : '#8C8C8C',
            boxShadow: '0px 0px 2px 0px rgba(0, 0, 0, 0.25)',
            cursor: 'pointer',
            alignItems: 'center',
            ...(isDevMode ? { right: '0px' } : { left: '0px' }),
            transition: 'all 0.3s ease',
          }}
        />
      </div>
      <span
        className="primary-font-semibold"
        style={{
          fontSize: '16px',
          lineHeight: '22px',
          color: isDevMode ? '#000000' : '#8c8c8c',
        }}
      >
        Dev Mode
      </span>
    </div>
  );
};
