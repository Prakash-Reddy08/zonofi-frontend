import React, { useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { colors, globalStyles } from '../../../styles';
import { formatAddress, getFormattedName } from '../../../helpers';
import Icon from 'react-native-easy-icon';
import { isEmpty, isNil } from 'lodash';
import { ACTUAL_WIDTH, Strings } from '../../../constants';

interface CustomerVariantContentsProps {
  customerName?: string;
  companyName: string;
  mobile?: string;
  address?: { address1?: string; address2?: string };
  isLoading?: boolean;
}

export const CustomerVariantContents: React.FC<
  CustomerVariantContentsProps
> = ({ isLoading = false, companyName, customerName, mobile, address }) => {
  const [isNameTruncated, setIsNameTruncated] = useState(false);

  const getFormattedPhone = (phone = '') => {
    if (!phone) return '';
    return `+${phone.slice(1, 3)} ${phone.slice(3)}`;
  };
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
          numberOfLines={1}
        >
          {getFormattedName(companyName)}
        </Text>
        <View style={[globalStyles.flexRowAlCenter]}>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textPrimaryGrey },
            ]}
            numberOfLines={1}
            ellipsizeMode="tail"
            onTextLayout={(e) => {
              if (e.nativeEvent.lines && e.nativeEvent.lines.length > 0) {
                setIsNameTruncated(e.nativeEvent.lines[0].text.length > 45);
              }
            }}
          >
            {customerName
              ? `${getFormattedName(customerName)} ${
                  !isNameTruncated ? Strings.DOT_SEPERATOR_M : ''
                } `
              : ''}
          </Text>
          {!isNameTruncated && mobile && (
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              {getFormattedPhone(mobile)}
            </Text>
          )}
        </View>
        {isNameTruncated && mobile && (
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textPrimaryGrey },
            ]}
          >
            {getFormattedPhone(mobile)}
          </Text>
        )}
        {!isNil(address) && !Object.values(address).every((x) => isEmpty(x)) ? (
          <View style={[globalStyles.flexRowAlCenter]}>
            <Icon
              type={'feather'}
              name={'map-pin'}
              color={colors['lightTheme'].textPrimaryGrey}
              style={[globalStyles.mR3]}
              size={13}
            />
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                {
                  color: colors['lightTheme'].textPrimaryGrey,
                  maxWidth: ACTUAL_WIDTH * 0.6,
                },
              ]}
              numberOfLines={1}
            >
              {formatAddress(address)}
            </Text>
          </View>
        ) : (
          <View />
        )}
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
