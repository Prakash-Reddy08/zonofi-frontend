import React from 'react';
import { chatStyles, FileParams } from '../../common';
import { View } from 'react-native';
import { conversationStyles } from '../styles';

export const DocumentView: React.FC<FileParams> = ({ link, fileName }) => {
  return <View style={[conversationStyles.flexRowAlCenterJcSpaceBetn]}></View>;
};
