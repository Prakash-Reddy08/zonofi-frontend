import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ChatSVGS, chatStyles, useGetChatActions } from '../../common';
import { colors } from '@zonofi/common';
import { conversationStyles } from '../styles';

interface ChatActionMenuProps {}

export const ChatActionsMenu: React.FC<ChatActionMenuProps> = () => {
  const chatActions = useGetChatActions();
  const sendActions = chatActions
    .filter(({ title }) => title.includes('Send'))
    .map((x) => ({ ...x, title: x.title.slice(5) }));
  const otherActions = chatActions.filter(
    ({ title }) => !title.includes('Send')
  );

  return (
    <View style={styles.container}>
      <View style={styles.optionContainer}>
        {otherActions.map((item) => (
          <OptionButton {...item} />
        ))}
      </View>
      {/* <Text>SEND</Text> */}
      <View style={styles.optionContainer}>
        {sendActions.map((item) => (
          <OptionButton {...item} />
        ))}
      </View>
    </View>
  );
};

interface OptionButtonProps {
  icon: string;
  title: string;
  onPress: () => void;
  color: string;
}

const OptionButton: React.FC<OptionButtonProps> = ({
  icon,
  title,
  onPress,
  color,
}) => {
  const Icon = ChatSVGS[icon];

  return (
    <View style={[conversationStyles.flexColumnAlCenter, { width: 75 }]}>
      <TouchableOpacity
        onPress={onPress}
        style={[styles.optionButton, { backgroundColor: color }]}
      >
        <Icon color={colors.davysGrey} height={25} width={25} />
      </TouchableOpacity>
      <Text style={[chatStyles.fontRegular14Primary, styles.buttonText]}>
        {title}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
  },
  optionContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    padding: 16,
  },
  optionButton: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 60,
    width: 60,
    borderRadius: 30,
  },
  buttonText: {
    paddingVertical: 8,
  },
});
