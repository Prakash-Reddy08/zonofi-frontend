import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from '../common/text';
import { Strings } from '../locales';
import { AnimatedSearchBar } from '../common';
import { ActivityIndicator } from 'react-native-paper';

interface Props {
  type: string;
  onClose: () => void;
  onAssignPress: () => void;
  selectedItemsCount: number;
  hideAssign?: boolean;
  assignLoading?: boolean;
}

export const AssignRouteSegmentHeader: React.FC<Props> = ({
  type,
  onClose,
  onAssignPress,
  selectedItemsCount = 0,
  hideAssign = false,
  assignLoading = false,
}) => {
  return (
    <View
      style={[
        globalStyles.pH16,
        globalStyles.pB16,
        globalStyles.borderRdBottom24,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.height40]}
      >
        <TouchableOpacity onPress={onClose}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].brandiesBlue },
            ]}
          >
            {Strings.CLOSE}
          </Text>
        </TouchableOpacity>

        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posLeft0,
            globalStyles.posRight0,
            globalStyles.alignItemsCenter,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold18,
              { color: colors['lightTheme'].black },
            ]}
          >
            {type === 'Route' ? Strings.ASSIGN_ROUTES : Strings.ASSIGN_SEGMENTS}
          </Text>

          <Text
            style={[
              globalStyles.ttHovesRegular14,
              { color: colors['lightTheme'].black },
            ]}
          >
            {`${selectedItemsCount} ${Strings.SELECTED}`}
          </Text>
        </View>

        {!hideAssign &&
          (assignLoading ? (
            <ActivityIndicator
              color={colors['lightTheme'].brandiesBlue}
              size={20}
            />
          ) : (
            <TouchableOpacity onPress={onAssignPress}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {Strings.ASSIGN}
              </Text>
            </TouchableOpacity>
          ))}
      </View>

      <AnimatedSearchBar
        placeholder={
          type === 'Route' ? Strings.SEARCH_ROUTES : Strings.SEARCH_SEGMENTS
        }
        showSearchIcon
        iconColor={colors['lightTheme'].dimGray}
        placeholderTextColor={colors['lightTheme'].dimGray}
        placeHolderStyle={[
          globalStyles.ttHovesRegular16,
          globalStyles.height35,
        ]}
        ICON_SIZE={17}
        autoFocus={false}
        searchParentViewStyle={{
          ...globalStyles.pT16,
          ...globalStyles.pH0,
          backgroundColor: colors['lightTheme'].white,
        }}
        searchBarHeight={40}
        hideVerticalSpace
        hideCancel
        searchBarBackGroundColor={colors['lightTheme'].whiteSmoke}
      />
    </View>
  );
};
