import React, { useContext } from 'react';
import { SummaryCard } from '@zonofi/commerce-common';
import { ThemeContext, colors } from '@zonofi/shared';
import { Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getFormattedAmount } from '@zonofi/common';

interface Props {
  toPay: number;
  totalCreditLimit: number;
}

export const SummaryDetailCard: React.FC<Props> = ({
  toPay,
  totalCreditLimit,
}) => {
  const { theme } = useContext(ThemeContext);
  const creditLimitUsedPercentage =
    totalCreditLimit === 0
      ? '0%'
      : `${((toPay / totalCreditLimit) * 100).toFixed(2)}%`;
  return (
    <View
      style={{
        flex: 2,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.primary,
      }}
    >
      <SummaryCard
        heading={'To Pay'}
        value={getFormattedAmount(toPay)}
        color={theme.orderStatusTags.cancelled.text}
      />
      <View style={{ height: '100%', justifyContent: 'center' }}>
        <Divider
          style={{
            backgroundColor: colors.chineseWhite.color,
            width: 2,
            height: '60%',
          }}
        />
      </View>
      <View>
        <View
          style={{
            flexDirection: 'row',
            marginHorizontal: 15,
            marginVertical: 5,
          }}
        >
          <View style={{ marginHorizontal: 15 }}>
            <Text
              style={[
                styles.heading,
                {
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              {'Remaining Credit'}
            </Text>
            <Text
              style={[
                styles.value,
                {
                  color: colors.middleGreen.color,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                },
              ]}
            >
              {getFormattedAmount(totalCreditLimit - toPay)}
            </Text>
          </View>
          <View style={{ marginHorizontal: 15 }}>
            <Text
              style={[
                styles.heading,
                {
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              {'Total Credit Limit'}
            </Text>
            <Text
              style={[
                styles.value,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                },
              ]}
            >
              {getFormattedAmount(totalCreditLimit)}
            </Text>
          </View>
        </View>
        {/* ProgressBar */}
        <View
          style={{
            flexDirection: 'row',
            width: '80%',
            borderRadius: 4,
            height: 5,
            backgroundColor: colors.middleGreen.color,
            marginHorizontal: 30,
          }}
        >
          <View
            // @ts-ignore
            style={{
              width: creditLimitUsedPercentage,
              borderRadius: 4,
              backgroundColor: theme.orderStatusTags.cancelled.text,
            }}
          ></View>
        </View>
        <View style={{ flexDirection: 'row', marginHorizontal: 30 }}>
          <Text
            style={{
              color: theme.text.primary,
              fontFamily: theme.fontConfig.bold.fontFamily,
              fontSize: 12,
            }}
          >
            {creditLimitUsedPercentage}
            {'  '}
          </Text>
          <Text
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.primary,
              fontSize: 12,
            }}
          >
            Credit Limit Used
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    justifyContent: 'center',
    minWidth: 190,
    backgroundColor: 'white',
    borderRadius: 4,
    paddingHorizontal: 15,
  },
  heading: {
    fontSize: 12,
    color: '#808285',
  },
  value: {
    fontSize: 20,
  },
});
