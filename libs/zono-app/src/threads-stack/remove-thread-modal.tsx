import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';

interface RemoveThreadBottomSheetProps {
  title: string;
  content: React.ReactNode;
  onLeftButtonPress: () => void;
  leftButtonText: string;
  onRightButtonPress: () => void;
  rightButtonText: string;
  isloading?: boolean;
}

export const RemoveThreadBottomSheet: React.FC<
  RemoveThreadBottomSheetProps
> = ({
  title,
  content,
  leftButtonText,
  rightButtonText,
  onLeftButtonPress,
  onRightButtonPress,
  isloading,
}) => {
  return (
    <View>
      <View
        style={[
          globalStyles.alignItemsCenter,
          globalStyles.justifyContentCenter,
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold18,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {title}
        </Text>
      </View>
      <View
        style={[
          globalStyles.alCentJcCenter,
          globalStyles.width100,
          globalStyles.pV20,
          globalStyles.pH10,
          globalStyles.borderRd16,
          globalStyles.mV20,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        {content}
      </View>
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <TouchableOpacity
          onPress={onLeftButtonPress}
          style={[
            globalStyles.removeThreadButton,
            { backgroundColor: colors['lightTheme'].grayishblue },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {leftButtonText}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onRightButtonPress}
          style={[
            globalStyles.removeThreadButton,
            { backgroundColor: colors['lightTheme'].red70Opacity },
          ]}
        >
          {isloading ? (
            <ActivityIndicator
              size={'small'}
              color={colors['lightTheme'].white}
            />
          ) : (
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                { color: colors['lightTheme'].white },
              ]}
            >
              {rightButtonText}
            </Text>
          )}
        </TouchableOpacity>
      </View>
      <View style={[globalStyles.pB20]} />
    </View>
  );
};
