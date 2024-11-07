import { colors, globalStyles, Strings, Text } from '@zonofi/zono-app';
import React from 'react';
import { StyleProp, TextStyle, TouchableOpacity, View } from 'react-native';

interface Props {
  onClose: () => void;
  headerText: string;
  headerStyle?: StyleProp<TextStyle>;
}

export const BottomSheetModalHeader: React.FC<Props> = ({
  onClose,
  headerText,
  headerStyle,
}) => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenter,
        globalStyles.flex1,
        globalStyles.borderBWith1,
        globalStyles.pH16,
        globalStyles.pB16,
        {
          borderBottomColor: colors['lightTheme'].grey25Opacity,
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
    >
      <TouchableOpacity onPress={onClose} style={globalStyles.flex1}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            {
              color: colors['lightTheme'].brandiesBlue,
            },
          ]}
        >
          {Strings.CLOSE}
        </Text>
      </TouchableOpacity>
      <Text
        style={[
          globalStyles.flex1,
          globalStyles.ttHovesDemiBold18,
          globalStyles.textAlignCenter,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
          headerStyle,
        ]}
      >
        {headerText}
      </Text>
      <View style={globalStyles.flex1} />
    </View>
  );
};
