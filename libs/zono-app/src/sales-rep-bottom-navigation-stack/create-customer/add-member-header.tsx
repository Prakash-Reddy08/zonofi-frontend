import {
  AnimatedSearchBar,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { Divider } from 'react-native-paper';

interface AddCustomerHeaderProps {
  mainTitle: string;
  leftButtonPress: () => void;
  leftButtonLabel?: string;
  backgroundColor?: string;
  titleTextColor?: string;
  showSearch?: boolean;
  searchBarPlaceholder?: string;
  onSearchTextChange?: (text: string) => void;
  onSearchClearPress?: () => void;
  leftButtonStyle?: TextStyle;
  mainViewStyle?: ViewStyle;
}

export const AddCustomerHeader: React.FC<AddCustomerHeaderProps> = ({
  mainTitle,
  leftButtonPress,
  leftButtonLabel = Strings.CLOSE,
  backgroundColor = colors['lightTheme'].white,
  titleTextColor = colors['lightTheme'].secondaryBlack,
  showSearch = false,
  searchBarPlaceholder = Strings.SEARCH,
  onSearchTextChange,
  onSearchClearPress,
  leftButtonStyle,
  mainViewStyle,
}) => {
  return (
    <>
      <View style={[globalStyles.pH20, mainViewStyle, { backgroundColor }]}>
        <View
          style={[globalStyles.flexRowAlStartJcSpaceBetn, globalStyles.mT10]}
        >
          <TouchableOpacity onPress={leftButtonPress} activeOpacity={0.7}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                { color: colors['lightTheme'].brandiesBlue },
                leftButtonStyle,
              ]}
            >
              {leftButtonLabel}
            </Text>
          </TouchableOpacity>
          <View style={[globalStyles.centerItem]}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold18,
                { color: titleTextColor },
              ]}
            >
              {mainTitle}
            </Text>
          </View>
        </View>
        {showSearch && (
          <AnimatedSearchBar
            placeholder={searchBarPlaceholder}
            hideCancel
            showSearchIcon
            onCrossIconPress={onSearchClearPress}
            onChangeText={onSearchTextChange}
          />
        )}
      </View>
      <Divider
        style={[
          globalStyles.divider,
          { backgroundColor: colors['lightTheme'].grey25Opacity },
        ]}
      />
    </>
  );
};
