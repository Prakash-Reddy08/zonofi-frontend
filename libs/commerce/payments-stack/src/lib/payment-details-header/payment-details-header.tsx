import React, { useContext } from 'react';
import {
  LinearGradientCard,
  ThemeContext,
  colors,
  fontConfig,
} from '@zonofi/shared';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { PaymentStatusTags } from '@zonofi/seller-design-system';
import { useSearchParams } from 'react-router-dom';

/* eslint-disable-next-line */
export interface PaymentDetailsHeaderProps {
  title?: string;
  goBack: () => void;
  status?: string;
  totalRecords?: string;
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
          <View style={{ marginLeft: 10, marginTop: 6 }}>
            <PaymentStatusTags paymentStatus={status} />
          </View>
        )}
        {totalRecords && (
          <div
            style={{
              backgroundColor: theme.table.tag,
              padding: 6,
              borderRadius: 4,
              width: 'fit-content',
              marginLeft: 10,
              marginTop: 4,
            }}
          >
            <div
              style={{
                ...fontConfig.default.semiBold,
                fontSize: 10,
                color: colors.manatee.color,
              }}
            >
              {`Total Records : ${totalRecords}`}
            </div>
          </div>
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
    maxHeight: 56,
    minHeight: 56,
    alignItems: 'center',
    paddingHorizontal: 10,
    flexDirection: 'row',
    // @ts-ignore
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
    // @ts-ignore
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
