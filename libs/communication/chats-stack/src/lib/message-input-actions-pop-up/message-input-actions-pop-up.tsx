import { CustomPopUp, colors, globalStyles } from '@zonofi/shared';
import React from 'react';
import Icon from 'react-native-easy-icon';
import { Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface MessageInputActionsPopUpProps {}

export const MessageInputActionsPopUp: React.FC<
  MessageInputActionsPopUpProps
> = () => {
  return (
    <CustomPopUp
      event={'click'}
      icon={
        <Icon
          name="pluscircle"
          type="antdesign"
          size={16}
          color={colors.gray.primary}
          style={[globalStyles.pH8]}
        />
      }
      content={<MessageInputActions />}
    />
  );
};

export default MessageInputActionsPopUp;

const MessageInputActions: React.FC = () => {
  const actions = [
    { icon: 'image-inverted', text: 'Upload Image', onPress: () => {} },
    {
      icon: 'text-document-inverted',
      text: 'Upload Document',
      onPress: () => {},
    },
    { icon: 'box', text: 'Send Catalog', onPress: () => {} },
    { icon: 'new', text: 'Send Schemes', onPress: () => {} },
  ];
  return (
    <div style={{ backgroundColor: colors.white.color, ...globalStyles.pV8 }}>
      {actions.map((item) => (
        <div style={{ display: 'flex', ...globalStyles.flexRow }}>
          <Icon name={item.icon} type="entypo" color="#808285" size={14} />
        </div>
      ))}
    </div>
  );
};
