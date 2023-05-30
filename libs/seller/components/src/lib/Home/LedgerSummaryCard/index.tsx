import { currencyFormat } from '@zonofi/seller-helpers';
import { useLazyGetPrincipalLedgerBalanceQuery } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import moment from 'moment';
import React, { useContext, useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';

interface LedgerSummaryCardProps {
  linkedWorkspaceID?: string;
  workSpaceId: string;
  isLandingPage?: boolean;
}

interface Response {
  openingBalance: number;
  openingBalanceType: string;
  closingBalance: number;
  closingBalanceType: string;
  creditAmount: number;
  debitAmount: number;
}

const LedgerSummaryCard: React.FC<LedgerSummaryCardProps> = ({
  linkedWorkspaceID,
  workSpaceId,
  isLandingPage,
}) => {
  const theme1 = useTheme() as any;
  const { fonts } = theme1;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [data, setData] = useState<Response>(null);
  const [loading, setLoading] = useState(false);
  const [fetch] = useLazyGetPrincipalLedgerBalanceQuery();

  const getBalance = async () => {
    setLoading(true);
    try {
      const response = await fetch({
        workspaceId: workSpaceId,
        params: {
          partyWorkspaceId: linkedWorkspaceID,
          fromDate: getCurrentFinancialYearDates()?.thisFiscalStart,
          toDate: getCurrentFinancialYearDates()?.thisFiscalEnd,
        },
      }).unwrap();
      setData(response);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (linkedWorkspaceID) {
      getBalance();
    }
  }, [linkedWorkspaceID]);

  const getCurrentFinancialYearDates = () => {
    let thisFiscalStart: string, thisFiscalEnd: string;
    if (moment().quarter() >= 2) {
      thisFiscalStart = moment()
        .month('April')
        .startOf('month')
        .format('DD/MM/YYYY');
      thisFiscalEnd = moment()
        .add(1, 'year')
        .month('March')
        .endOf('month')
        .format('DD/MM/YYYY');
    } else {
      thisFiscalStart = moment()
        .subtract(1, 'year')
        .month('April')
        .startOf('month')
        .format('DD/MM/YYYY');
      thisFiscalEnd = moment()
        .month('March')
        .endOf('month')
        .format('DD/MM/YYYY');
    }
    return {
      thisFiscalStart,
      thisFiscalEnd,
    };
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isLandingPage
            ? theme.dropDown.background
            : theme.principalCard.background,
          display: 'flex',
        },
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color="#9295A5"
          size={'large'}
          style={{
            height: '9.25vh',
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        />
      ) : (
        <>
          <View
            style={[
              styles.textView,
              { paddingBottom: 15, paddingTop: 10, paddingLeft: 6 },
            ]}
          >
            <Text
              style={[
                styles.text,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                },
              ]}
            >
              Principal Ledger
            </Text>
          </View>
          <View
            style={[
              styles.container,
              styles.flex,
              {
                backgroundColor: isLandingPage
                  ? theme.dropDown.background
                  : theme.principalCard.background,
              },
            ]}
          >
            <View style={styles.alignment}>
              <Text
                style={[
                  styles.heading,
                  {
                    color: theme.principalCard.heading,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  },
                ]}
              >
                Opening Balance
              </Text>
              <Text
                style={[
                  data?.openingBalance >= 0
                    ? [
                      styles.creditAmount,
                      {
                        color: theme.principalCard.default,
                        fontFamily: theme.fontConfig.bold.fontFamily,
                      },
                    ]
                    : [
                      styles.debitAmount,
                      {
                        color: theme.principalCard.success,
                        fontFamily: theme.fontConfig.bold.fontFamily,
                      },
                    ],
                ]}
              >
                {currencyFormat.format(isNaN(Math.abs(data?.openingBalance)) ? 0 : Math.abs(data?.openingBalance))}
              </Text>
            </View>
            <View
              style={[
                styles.verticleLine,
                { backgroundColor: theme.principalCard.divider },
              ]}
            />
            <View style={styles.alignment}>
              <Text
                style={[
                  styles.heading,
                  {
                    color: theme.principalCard.heading,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  },
                ]}
              >
                Credited
              </Text>
              <Text
                style={[
                  [
                    styles.creditAmount,
                    {
                      color: theme.principalCard.success,
                      fontFamily: theme.fontConfig.bold.fontFamily,
                    },
                  ],
                ]}
              >
                {currencyFormat.format(isNaN(data?.creditAmount) ? 0 : data?.creditAmount)}
              </Text>
            </View>
            <View
              style={[
                [
                  styles.verticleLine,
                  { backgroundColor: theme.principalCard.divider },
                ],
              ]}
            />
            <View style={styles.alignment}>
              <Text
                style={[
                  styles.heading,
                  {
                    color: theme.principalCard.heading,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  },
                ]}
              >
                Debited
              </Text>
              <Text
                style={[
                  [
                    styles.debitAmount,
                    {
                      color: theme.principalCard.danger,
                      fontFamily: theme.fontConfig.bold.fontFamily,
                    },
                  ],
                ]}
              >
                {currencyFormat.format(isNaN(data?.debitAmount) ? 0 : data?.debitAmount)}
              </Text>
            </View>
            <View
              style={[
                styles.verticleLine,
                { backgroundColor: theme.principalCard.divider },
              ]}
            />
            <View style={styles.alignment}>
              <Text
                style={[
                  styles.heading,
                  {
                    color: theme.principalCard.heading,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  },
                ]}
              >
                {data?.closingBalance >= 0 ? 'To Receive' : 'To Pay'}
              </Text>
              <Text
                style={[
                  data?.closingBalance >= 0
                    ? [
                      styles.creditAmount,
                      {
                        color: theme.principalCard.default,
                        fontFamily: theme.fontConfig.bold.fontFamily,
                      },
                    ]
                    : [
                      styles.debitAmount,
                      {
                        color: theme.principalCard.success,
                        fontFamily: theme.fontConfig.bold.fontFamily,
                      },
                    ],
                ]}
              >
                {currencyFormat.format(isNaN(Math.abs(data?.closingBalance)) ? 0 : Math.abs(data?.closingBalance))}
              </Text>
            </View>
          </View>
        </>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  verticleLine: {
    height: '40%',
    width: 2,
  },
  heading: {
    fontSize: 12,
    marginBottom: 8,
  },
  creditAmount: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 18,
    textAlignVertical: 'top',
  },
  debitAmount: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 18,
    textAlignVertical: 'top',
  },
  container: {
    borderRadius: 6,
    width: '100%',
    height: '100%',
    padding: 10,
  },
  flex: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  alignment: { alignItems: 'center' },
});

export default LedgerSummaryCard;
