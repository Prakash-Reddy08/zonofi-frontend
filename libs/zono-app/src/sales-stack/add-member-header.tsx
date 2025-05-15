import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { Divider } from 'react-native-paper';
import { Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { AnimatedSearchBar } from '../common';

interface AddCustomerHeaderProps {
  mainTitle: string;
  leftButtonPress?: () => void;
  leftButtonLabel?: string;
  backgroundColor?: string;
  titleTextColor?: string;
  showSearch?: boolean;
  searchBarPlaceholder?: string;
  leftButtonStyle?: TextStyle;
  mainViewStyle?: ViewStyle;
  marginTop?: number;
}

export const AddCustomerHeader: React.FC<AddCustomerHeaderProps> = ({
  mainTitle,
  leftButtonPress,
  leftButtonLabel = Strings.CLOSE,
  backgroundColor = colors['lightTheme'].white,
  titleTextColor = colors['lightTheme'].secondaryBlack,
  showSearch = false,
  searchBarPlaceholder = Strings.SEARCH,
  leftButtonStyle,
  mainViewStyle,
  marginTop = 10,
}) => {
  return (
    <>
      <View style={[globalStyles.pH20, mainViewStyle, { backgroundColor }]}>
        <View style={[globalStyles.flexRowAlStartJcSpaceBetn, { marginTop }]}>
          {leftButtonPress && (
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
          )}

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
            placeHolderStyle={[
              globalStyles.height47,
              globalStyles.pV0,
              globalStyles.ttHovesMedium15,
            ]}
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
