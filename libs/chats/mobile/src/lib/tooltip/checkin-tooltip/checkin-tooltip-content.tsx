import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { conversationStyles } from '../../styles';
import React from 'react';
import { Text } from '../../text';
import { chatStyles } from '@zonofi/chats-common';

interface Position {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface Props {
  position: Position;
  onPress: () => void;
}

export const CheckinTooltipContent: React.FC<Props> = ({
  position,
  onPress,
}) => {
  return (
    <View style={[conversationStyles.flexRowAlCenter, { gap: 12 }]}>
      <Tip {...position} />
      <Text style={[chatStyles.fontMedium14Primary, styles.textColor]}>
        Check-in Store from here
      </Text>
      <TouchableOpacity onPress={onPress}>
        <Text style={[chatStyles.fontMedium14Primary, styles.buttonTextColor]}>
          Okay
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const Tip: React.FC<Position> = ({ top, left, height }) => (
  <View
    style={[
      {
        top: -10,
        left: left / 2 - 4,
      },
      styles.tip,
    ]}
  />
);

const styles = StyleSheet.create({
  tip: {
    backgroundColor: '#589981',
    padding: 8,
    transform: [{ rotate: '45deg' }],
    position: 'absolute',
    borderTopLeftRadius: 2,
  },
  textColor: {
    color: '#FFFFFF',
  },
  buttonTextColor: {
    color: '#151515',
  },
});
