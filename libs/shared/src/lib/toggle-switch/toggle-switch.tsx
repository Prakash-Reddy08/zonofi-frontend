import React, { useState } from 'react';
import Switch from 'react-js-switch';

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
        padding: '6px 8px',
        alignItems: 'center',
        background: '#FFFFFF',
        boxSizing: 'border-box',
        border: '1px solid #D9D9D9',
        borderRadius: '50px',
      }}
    >
      <Switch
        value={isDevMode}
        backgroundColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
        borderColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
        color={isDevMode ? '#FFFFFF' : '#8C8C8C'}
        size={34}
        onChange={() => {
          setIsDevMode(!isDevMode);
        }}
      />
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
