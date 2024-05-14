import React from 'react';

export const UnknownMessage: React.FC = () => {
  return (
    <div
      className="pn-msg message-container bubble bot"
      style={{ fontStyle: 'italic' }}
    >
      ** This message cannot be displayed **
    </div>
  );
};
