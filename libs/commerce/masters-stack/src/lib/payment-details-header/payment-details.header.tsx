import React, { useContext } from 'react';
import { LinearGradientCard, ThemeContext } from '@zonofi/shared';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { getStatus } from '../invoices-list/invoices-list';
import { useSearchParams } from 'react-router-dom';

/* eslint-disable-next-line */
export interface PaymentDetailsHeaderProps {
  title?: string;
  goBack: () => void;
  status?: string;
  totalRecords?: number;
}

export const PaymentDetailsHeader: React.FC<PaymentDetailsHeaderProps> = ({
  title,
  goBack,
  status,
  totalRecords,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [searchParams] = useSearchParams();

  return (
    <LinearGradientCard cardStyle={styles.container}>
      <View style={styles.left}>
        <Icon
          type={'entypo'}
          name={'chevron-thin-left'}
          style={{ marginRight: 12 }}
          onPress={() => goBack()}
          size={16}
        />
        <Text
          style={{
            color: theme.text.primary,
            fontSize: 16,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
          onPress={() => goBack()}
        >
          {title}
        </Text>
        {status && (
          <View style={{ marginLeft: 20 }}>{getStatus(status, theme)}</View>
        )}
        {totalRecords && (
          <Text
            style={{
              marginLeft: 20,
              color: theme.text.primary,
              fontSize: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            Total Records • {totalRecords}
          </Text>
        )}
      </View>
      <View style={styles.right}></View>
    </LinearGradientCard>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 4,
    marginTop: 10,
    // marginHorizontal: 10,
    height: 56,
    alignItems: 'center',
    paddingHorizontal: 10,
    flexDirection: 'row',
    maxWidth: '110vw',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 5,
  },
  button: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    marginVertical: 10,
    marginHorizontal: 7,
    borderRadius: 6,
    borderWidth: 1,
    cursor: 'pointer',
  },
  reorderButton: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    marginVertical: 10,
    marginHorizontal: 7,
  },
});
export default PaymentDetailsHeader;
