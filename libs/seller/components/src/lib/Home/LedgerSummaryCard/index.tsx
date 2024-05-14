import { currencyFormat } from '@zonofi/common';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyGetCustomerPartyAccountQuery,
  useLazyGetPrincipalLedgerBalanceQuery,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import { ThemeContext, colors } from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import React, { useContext, useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';

interface LedgerSummaryCardProps {
  linkedWorkspaceID?: string;
  workSpaceId: string;
  isLandingPage?: boolean;
}

interface Response {
  openingBalance?: number;
  openingBalanceType?: string;
  closingBalance?: number;
  closingBalanceType?: string;
  creditAmount?: number;
  debitAmount?: number;
}

const LedgerSummaryCard: React.FC<LedgerSummaryCardProps> = ({
  linkedWorkspaceID,
  workSpaceId,
  isLandingPage,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [data, setData] = useState<Response>(null);
  const [loading, setLoading] = useState(false);
  const [fetch] = useLazyGetPrincipalLedgerBalanceQuery();
  const [getCustomerPartyAccount] = useLazyGetCustomerPartyAccountQuery();

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const getBalance = async () => {
    setLoading(true);
    try {
      const response = await fetch({
        workspaceId: workSpaceId,
        params: {
          partyWorkspaceId: linkedWorkspaceID,
          fromDate: getCurrentFinancialYearDates('DD/MM/YYYY')?.thisFiscalStart,
          toDate: getCurrentFinancialYearDates('DD/MM/YYYY')?.thisFiscalEnd,
        },
      }).unwrap();
      setData(response);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const getNewLedger = async () => {
    try {
      setLoading(true);
      const payloadObj = {
        sellerWorkspaceId: selectedPrincipal.principalWorkspaceId,
        inviteId: selectedPrincipal.inviteId,
        startDate: getCurrentFinancialYearDates('YYYY-MM-DD')?.thisFiscalStart,
        endDate: getCurrentFinancialYearDates('YYYY-MM-DD')?.thisFiscalEnd,
      };
      const data = await getCustomerPartyAccount(payloadObj).unwrap();
      const customer = _.first(data.customers);
      setData({
        openingBalance: customer?.openingBalance,
        creditAmount: customer?.totalCredit,
        debitAmount: customer?.totalDebit,
        closingBalance: customer?.closingBalance,
      });
    } catch (ex) {
      console.log(ex);
    } finally {
      setLoading(false);
    }
  };

  const connectedPOD = useGetConnectedPOD();

  useEffect(() => {
    if (linkedWorkspaceID && selectedPrincipal) {
      if (connectedPOD.pod === 'zono-india') {
        getBalance();
      } else {
        getNewLedger();
      }
    }
  }, [linkedWorkspaceID, selectedPrincipal]);

  const getCurrentFinancialYearDates = (format: string) => {
    let thisFiscalStart: string, thisFiscalEnd: string;
    if (moment().quarter() >= 2) {
      thisFiscalStart = moment().month('April').startOf('month').format(format);
      thisFiscalEnd = moment()
        .add(1, 'year')
        .month('March')
        .endOf('month')
        .format(format);
    } else {
      thisFiscalStart = moment()
        .subtract(1, 'year')
        .month('April')
        .startOf('month')
        .format(format);
      thisFiscalEnd = moment().month('March').endOf('month').format(format);
    }
    return {
      thisFiscalStart,
      thisFiscalEnd,
    };
  };

  const loggedInUser = useGetLoggedInUserType();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isLandingPage
            ? theme.enableEdit
              ? 'rgb(33, 34, 43)'
              : colors.white.color
            : theme.principalCard.background,
          display: 'flex',
        },
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color="#9295A5"
          size={'large'}
          // @ts-ignore
          style={{
            height: '9.25vh',
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        />
      ) : (
        <View
          style={[
            styles.container,
            styles.flex,
            {
              backgroundColor: isLandingPage
                ? theme.enableEdit
                  ? 'rgb(33, 34, 43)'
                  : colors.white.color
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
              {currencyFormat.format(
                isNaN(Math.abs(data?.openingBalance))
                  ? 0
                  : Math.abs(data?.openingBalance)
              )}
            </Text>
          </View>
          <View
            style={[
              styles.verticleLine,
              {
                backgroundColor: theme.enableEdit
                  ? 'rgb(161, 163, 180)'
                  : theme.principalCard.divider,
              },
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
                    color: theme.principalCard.danger,
                    fontFamily: theme.fontConfig.bold.fontFamily,
                  },
                ],
              ]}
            >
              {currencyFormat.format(
                isNaN(data?.creditAmount) ? 0 : data?.creditAmount
              )}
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
                    color: theme.principalCard.success,
                    fontFamily: theme.fontConfig.bold.fontFamily,
                  },
                ],
              ]}
            >
              {currencyFormat.format(
                isNaN(data?.debitAmount) ? 0 : data?.debitAmount
              )}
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
              {loggedInUser !== 'distributor' &&
                (data?.creditAmount > data?.debitAmount
                  ? 'To Pay'
                  : 'To Receive')}
              {loggedInUser === 'distributor' &&
                (data?.creditAmount > data?.debitAmount
                  ? 'To Pay'
                  : 'To Receive')}
            </Text>
            <Text
              style={[
                data?.creditAmount > data?.debitAmount
                  ? [
                      styles.creditAmount,
                      {
                        color: theme.principalCard.danger,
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
              {currencyFormat.format(
                isNaN(Math.abs(data?.closingBalance))
                  ? 0
                  : Math.abs(data?.closingBalance)
              )}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  verticleLine: {
    height: '60%',
    width: 2,
  },
  heading: {
    fontSize: 12,
    marginBottom: 8,
  },
  debitAmount: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 18,
    textAlignVertical: 'top',
  },
  creditAmount: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 18,
    textAlignVertical: 'top',
  },
  container: {
    borderRadius: 6,
    paddingVertical: 10,
    width: '100%',
    height: '100%',
  },
  flex: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  alignment: { alignItems: 'center' },
});

export default LedgerSummaryCard;
