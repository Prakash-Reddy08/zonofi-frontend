import React from 'react';
import { StyleProp, Text, TextStyle, View, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
// import MaskedView from '@react-native-masked-view/masked-view';
import _ from 'lodash';
// import { colors as designColors } from '@zonofi/design-system';
import './gradient-text.css';
/* eslint-disable-next-line */
export interface GradientTextProps {
  text: string | undefined;
}

export const GradientText: React.FC<GradientTextProps> = ({ text }) => {
  return <div className="gradient-text">{text}</div>;
};

export default GradientText;
