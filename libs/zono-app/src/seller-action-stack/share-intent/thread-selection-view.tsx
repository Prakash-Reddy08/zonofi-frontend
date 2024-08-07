import { View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { RecentSearchTypes } from '@zonofi/seller-rtk-store';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Text } from 'react-native';
import { ActivityIndicator } from 'react-native';
import { AnimatedSearchBar } from '../../common';
import { Strings } from '../../constants';
import { Divider } from 'react-native-paper';
import { ScrollView } from 'react-native';
import { SharedIntentActionType } from '../../types';

interface ThreadSelectionViewProps {
  title: string;
  leftText: string;
  rightText?: string;
  onLeftPress?: () => void;
  onRightPress?: () => void;
  onSearchChangeText?: (text: string) => void;
  content: React.ReactNode;
  loading?: boolean;
  onCrossIconPress?: () => void;
  recentSearchTypes?: RecentSearchTypes;
  isEnableRightPress?: boolean;
  subTitle: string;
}

export const ThreadSelectionView: React.FC<ThreadSelectionViewProps> = ({
  title,
  leftText,
  rightText,
  onLeftPress,
  onRightPress,
  onSearchChangeText,
  content,
  loading,
  onCrossIconPress,
  recentSearchTypes,
  isEnableRightPress,
  subTitle,
}) => {
  return (
    <>
      <View style={[globalStyles.pH20]}>
        <View
          style={[globalStyles.flexRowAlStartJcSpaceBetn, globalStyles.mT10]}
        >
          <TouchableOpacity onPress={onLeftPress}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                { color: colors['lightTheme'].brandiesBlue },
              ]}
            >
              {leftText}
            </Text>
          </TouchableOpacity>
          <View style={[globalStyles.centerItem]}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold18,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {title}
            </Text>
          </View>

          {!!rightText && (
            <>
              {loading ? (
                <ActivityIndicator
                  size={'small'}
                  color={colors['lightTheme'].brandiesBlue}
                  style={[globalStyles.mR10]}
                />
              ) : (
                <TouchableOpacity
                  onPress={onRightPress}
                  disabled={!isEnableRightPress}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold16,
                      {
                        color: isEnableRightPress
                          ? colors['lightTheme'].brandiesBlue
                          : colors['lightTheme'].darkGrey,
                      },
                    ]}
                  >
                    {rightText}
                  </Text>
                </TouchableOpacity>
              )}
            </>
          )}
        </View>
        <AnimatedSearchBar
          placeholder={Strings.SEARCH}
          onChangeText={onSearchChangeText}
          showSearchIcon
          hideCancel
          onCrossIconPress={onCrossIconPress}
          recentSearchType={recentSearchTypes}
        />
      </View>
      <Divider style={[globalStyles.dividerGray]} />
      <Text
        style={[
          globalStyles.pH16,
          globalStyles.pT16,
          globalStyles.ttHovesRegular14,
          { color: colors['lightTheme'].darkGrey },
        ]}
      >
        {subTitle}
      </Text>
      <View style={[globalStyles.flex1]}>{content}</View>
    </>
  );
};
