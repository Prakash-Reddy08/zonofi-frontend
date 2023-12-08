import { Strings, colors, fontConfig } from '@zonofi/shared';
import _ from 'lodash';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CodeField, Cursor } from 'react-native-confirmation-code-field';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

interface VerifiedCodeFieldProps {
  codeFieldProps: any;
  CELL_COUNT: number;
  contact: string;
  getCellOnLayoutHandler: any;
  isMobile: boolean;
}

export const VerifiedCodeField: React.FC<VerifiedCodeFieldProps> = ({
  codeFieldProps,
  CELL_COUNT,
  contact,
  getCellOnLayoutHandler,
  isMobile,
}) => {
  const value = '****';
  const formatNumber = (mobileNumber: string) => {
    return (
      Strings.MOBILE_PREFIX +
      ' ' +
      mobileNumber?.slice(0, 3) +
      '*'.repeat(2) +
      ' ' +
      '*'.repeat(4) +
      mobileNumber?.slice(-1)
    );
  };
  const formatEmail = (email: string) => {
    let username = email?.split('@')[0];
    if (username?.length > 3) {
      return (
        username.slice(0, 1) +
        '*'.repeat(username?.length - 3) +
        username.slice(-2) +
        email.slice(email.indexOf('@'))
      );
    }
    return email;
  };
  return (
    <View style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
      <View>
        <View style={styles.flexRow}>
          <Text style={[styles.regular14]}>
            {isMobile ? 'Phone: ' : 'Email: '}
            <Text style={[styles.regular14SemiBold]}>
              {isMobile ? formatNumber(contact) : formatEmail(contact)}
            </Text>
          </Text>
          <Text
            style={[
              { color: colors.budGreen.color, ...fontConfig.default.semiBold },
            ]}
          >
            Verified
          </Text>
        </View>
        <CodeField
          {...codeFieldProps}
          value={value}
          cellCount={CELL_COUNT}
          disabled
          rootStyle={styles.codeFieldRoot}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          renderCell={({ index, symbol, isFocused }) => (
            <Text
              key={index}
              style={[
                styles.cell,
                isFocused && styles.focusCell,
                {
                  borderColor: colors.budGreen.color,
                  marginLeft: index === 0 ? 0 : 10,
                },
              ]}
              onLayout={getCellOnLayoutHandler(index)}
            >
              {symbol || (isFocused ? <Cursor /> : null)}
            </Text>
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  codeFieldRoot: {
    marginTop: hp(1),
  },
  flexRow: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cell: {
    borderWidth: 1,
    textAlign: 'center',
    color: colors.budGreen.color,
    borderRadius: 6,
    height: 70,
    width: 70,
    borderColor: colors.lavenderGray.color,
    fontSize: 28,
    lineHeight: 68,
    ...fontConfig.default.segoeBold,
  },
  focusCell: {
    borderColor: colors.indigo.color,
  },
  regular16: {
    fontSize: 16,
    lineHeight: 20,
    color: colors.eerieBlack.teritiary,
    ...fontConfig.default.segoeRegular,
  },
  regular24: {
    fontSize: 24,
    lineHeight: 28,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
  },
  regular14: {
    ...fontConfig.default.segoeRegular,
    fontSize: 14,
    color: colors.eerieBlack.teritiary,
    lineHeight: 20,
  },
  regular14Light: {
    fontSize: 14,
    lineHeight: 19,
    ...fontConfig.default.segoeRegular,
    color: colors.manatee.color,
  },
  regular14SemiBold: {
    fontSize: 14,
    lineHeight: 19,
    ...fontConfig.default.segoeSemiBold,
    color: colors.black.color,
  },
});
