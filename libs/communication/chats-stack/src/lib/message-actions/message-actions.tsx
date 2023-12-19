import { MessageEnvelope } from '@pubnub/react-chat-components';
import { globalStyles } from '@zonofi/shared';
import React from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';

/* eslint-disable-next-line */
export interface MessageActionsProps extends MessageEnvelope {}

export const MessageActions: React.FC<MessageActionsProps> = () => {
  const actionList = [
    { icon: { name: 'edit-2', type: 'feather' }, onPress: () => {} },
    { icon: { name: 'content-copy', type: 'material' }, onPress: () => {} },
    { icon: { name: 'share', type: 'simple-line-icon' }, onPress: () => {} },
    {
      icon: { name: 'reply-all-outline', type: 'material-community' },
      onPress: () => {},
    },
    { icon: { name: 'trash-outline', type: 'ionicon' }, onPress: () => {} },
  ];

  return (
    <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
      {actionList.map(({ icon, onPress }) => (
        <Icon
          name={icon.name}
          type={icon.type as IconType}
          size={14}
          color="#808285"
          style={[globalStyles.mH6]}
          onPress={onPress}
        />
      ))}
    </View>
  );
};

export default MessageActions;
