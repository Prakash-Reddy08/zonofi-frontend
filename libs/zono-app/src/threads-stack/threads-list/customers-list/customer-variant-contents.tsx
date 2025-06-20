import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { colors, globalStyles } from '../../../styles';
import { getFormattedName } from '../../../helpers';
import Icon from 'react-native-easy-icon';

interface CustomerVariantContentsProps {
  name: string;
  primaryText: string;
  secondary: JSX.Element;
  isLoading?: boolean;
}

export const CustomerVariantContents: React.FC<
  CustomerVariantContentsProps
> = ({ name, primaryText, secondary, isLoading = false }) => {
  return (
    <>
      <View
        style={[
          globalStyles.gap2,
          globalStyles.justifyContentCenter,
          globalStyles.flex1,
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            globalStyles.mR4,
            { color: colors['lightTheme'].primaryTextBlack },
          ]}
        >
          {getFormattedName(name)}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            { color: colors['lightTheme'].textPrimaryGrey },
          ]}
        >
          {primaryText}
        </Text>
        {secondary}
      </View>
      {isLoading ? (
        <ActivityIndicator
          size={20}
          color={colors['lightTheme'].textPrimaryGrey}
        />
      ) : (
        <Icon
          type="entypo"
          name="chevron-thin-right"
          size={20}
          color={colors['lightTheme'].textPrimaryGrey}
        />
      )}
    </>
  );
};
