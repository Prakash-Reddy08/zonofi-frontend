import React from 'react';
import { ViewStyle } from 'react-native';
import { StyleProp, TextStyle, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from '../common/text';
import { Strings } from '../constants';

interface Props {
  onClose?: (() => void) | false;
  headerText: string;
  headerStyle?: StyleProp<TextStyle>;
  isContainerFlex?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  isRightBtn?: boolean;
  rightBtnText?: string;
  onPressRightBtn?: () => void;
  isClose?: boolean;
}

export const BottomSheetModalHeader: React.FC<Props> = ({
  onClose = false,
  headerText,
  headerStyle,
  isContainerFlex = true,
  containerStyle,
  isRightBtn = false,
  rightBtnText,
  onPressRightBtn,
}) => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenter,
        isContainerFlex && globalStyles.flex1,
        globalStyles.borderBWith1,
        globalStyles.pH16,
        globalStyles.pB16,
        {
          borderBottomColor: colors['lightTheme'].grey25Opacity,
          backgroundColor: colors['lightTheme'].white,
        },
        containerStyle,
      ]}
    >
      {onClose && (
        <TouchableOpacity
          onPress={() => onClose?.()}
          style={[globalStyles.flex1]}
        >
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
      )}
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
      <TouchableOpacity
        disabled={!isRightBtn}
        onPress={() => onPressRightBtn?.()}
        style={[globalStyles.flex1, globalStyles.flexColumnAlFlexEnd]}
      >
        {isRightBtn && (
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              {
                color: colors['lightTheme'].brandiesBlue,
              },
            ]}
          >
            {rightBtnText}
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};
