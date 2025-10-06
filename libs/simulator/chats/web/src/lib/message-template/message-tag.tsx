import { getMessageTagColor } from '@zonofi/simulator-chats-common';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { camelCase, startCase } from 'lodash';
import React from 'react';

interface MessageTagProps {
  tagKey: string;
}

export const MessageTag: React.FC<MessageTagProps> = ({ tagKey }) => {
  const { theme } = React.useContext(ThemeContext);

  if (!tagKey) return null;

  const displayText = startCase(camelCase(tagKey));
  const backgroundColor = getMessageTagColor(tagKey);
  return (
    <div
      style={{
        backgroundColor: backgroundColor,
        color: 'white',
        ...theme.fontConfig.semiBold,
        gap: 2,
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
      }}
      className="comms-font-size-mini thread-tag"
    >
      <img src={SHARED_SVGS.TagWhiteIcon} style={{ width: 10, height: 10 }} />
      <span>{displayText}</span>
    </div>
  );
};
