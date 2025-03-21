import React from 'react';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
import { AnimatedSearchBar, Text } from '../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { SVGS } from '../../assets';

interface CommonSearchCardProps {
  seachSelectedState: boolean;
  onSearchPress: () => void;
  onAddPress?: () => void;
  isLoading: boolean;
  placeholderText: string;
  metricLabel: string;
  parentStyle?: ViewStyle;
  childStyle?: ViewStyle;
  needSearchIcon?: boolean;
}

export const CommonSearchCard: React.FC<CommonSearchCardProps> = ({
  seachSelectedState,
  onSearchPress,
  onAddPress,
  isLoading,
  placeholderText,
  metricLabel,
  parentStyle = {},
  childStyle = {},
  needSearchIcon = false,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  return (
    <View>
      {seachSelectedState ? (
        <AnimatedSearchBar
          placeholder={placeholderText}
          showSearchIcon
          iconColor={colors['lightTheme'].secondaryBlack}
          placeholderTextColor={colors['lightTheme'].textSecondary}
          placeHolderStyle={[
            globalStyles.ttHovesRegular16,
            globalStyles.height40,
            globalStyles.pV0,
          ]}
          ICON_SIZE={16}
          autoFocus={false}
          onPress={onSearchPress}
          searchParentViewStyle={{
            backgroundColor: colors['lightTheme'].white,
            paddingVertical: 10,
            gap: 0,
            ...parentStyle,
          }}
          hideVerticalSpace={true}
        />
      ) : (
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.pT16,
            globalStyles.pH16,
            globalStyles.pB8,
            { ...childStyle },
          ]}
        >
          <ShimmerView
            height={ACTUAL_HEIGHT * 0.021}
            width={ACTUAL_WIDTH * 0.3}
            visible={!isLoading}
            shimmerStyle={[globalStyles.borderRd6]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold14,
                { color: colors['lightTheme'].black },
              ]}
            >
              {metricLabel}
            </Text>
          </ShimmerView>
          <ShimmerView
            height={ACTUAL_HEIGHT * 0.03}
            width={ACTUAL_WIDTH * 0.2}
            visible={!isLoading}
            shimmerStyle={[globalStyles.borderRd6]}
          >
            <View style={[globalStyles.flexRowAlCenter]}>
              {needSearchIcon && (
                <TouchableOpacity activeOpacity={0.7} onPress={onSearchPress}>
                  <SVGS.SearchIconBold />
                </TouchableOpacity>
              )}

              {onAddPress && (
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={onAddPress}
                  style={[globalStyles.mL16]}
                >
                  <SVGS.AddBlackBackground width={25} height={25} />
                </TouchableOpacity>
              )}
            </View>
          </ShimmerView>
        </View>
      )}
    </View>
  );
};
