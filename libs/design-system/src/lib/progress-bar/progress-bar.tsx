import React from 'react';
import { StyleProp, View, ViewStyle,StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import _ from 'lodash';
import { colors as designColors } from '../colors/colors';

/* eslint-disable-next-line */
export interface ProgressBarProps {
  colors: (string | number)[];
  progress: string;
  start?:
    | {
        x: number;
        y: number;
      }
    | undefined;
  end?:
    | {
        x: number;
        y: number;
      }
    | undefined;
  style?: StyleProp<ViewStyle>;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  colors,
  progress,
  start,
  end,
  style,
}) => {
  return (
    <View
      style={styles.viewStyle}
    >
      <LinearGradient
        colors={colors}
        start={!_.isUndefined(start) ? start : { x: 0, y: 0 }}
        end={!_.isUndefined(end) ? end : { x: 1, y: 1 }}
        style={{ width: progress, height: 7, borderRadius: 14 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  viewStyle:{
    backgroundColor: designColors.zonoWhite.opacity10,
    height: 7,
    marginVertical: 15,
    borderRadius: 14,
  }
});

export default ProgressBar;
