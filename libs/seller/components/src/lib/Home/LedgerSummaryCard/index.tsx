import { currencyFormat } from '@zonofi/seller-helpers';
import { useLazyGetPartyAccountLedgerDetailsQuery } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';

interface LedgerSummaryCardProps {
  linkedWorkspaceID?: string;
  // ledgerBalance?: any;
  workSpaceId: string;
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
  // ledgerBalance,
  workSpaceId,
}) => {
  const theme = useTheme() as any;
  const { fonts } = theme;
  const [data, setData] = useState<Response>(null);
  const [loading, setLoading] = useState(false);
  const [fetch] = useLazyGetPartyAccountLedgerDetailsQuery()

  const getBalance = async () => {
    setLoading(true)
    try {
      const response = await fetch({
        workspaceId: workSpaceId,
        params: {
          partyWorkspaceId: linkedWorkspaceID,
          fromDate: getCurrentFinancialYearDates()?.thisFiscalStart,
          toDate: getCurrentFinancialYearDates()?.thisFiscalEnd
        }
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
    <View style={[styles.container, styles.flex]}>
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
          <View style={styles.alignment}>
            <Text style={[styles.heading, fonts.regular]}>Opening Balance</Text>
            <Text
              style={[
                data?.openingBalance >= 0
                  ? styles.creditAmount
                  : styles.debitAmount,
                fonts.semiBold,
              ]}
            >
              {currencyFormat.format(Math.abs(data?.openingBalance))}
            </Text>
          </View>
          <View style={styles.verticleLine} />
          <View style={styles.alignment}>
            <Text style={[styles.heading, fonts.regular]}>Credited</Text>
            <Text style={[styles.creditAmount, fonts.semiBold]}>
              {currencyFormat.format(data?.creditAmount)}
            </Text>
          </View>
          <View style={[styles.verticleLine, { backgroundColor: '#A1A3B4' }]} />
          <View style={styles.alignment}>
            <Text style={[styles.heading, fonts.regular]}>Debited</Text>
            <Text style={[styles.debitAmount, fonts.semiBold]}>
              {currencyFormat.format(data?.debitAmount)}
            </Text>
          </View>
          <View style={styles.verticleLine} />
          <View style={styles.alignment}>
            <Text style={[styles.heading, fonts.regular]}>
              {data?.closingBalance >= 0 ? 'To Receive' : 'To Pay'}
            </Text>
            <Text
              style={[
                data?.closingBalance >= 0
                  ? styles.creditAmount
                  : styles.debitAmount,
                fonts.semiBold,
              ]}
            >
              {currencyFormat.format(Math.abs(data?.closingBalance))}
            </Text>
          </View>
        </>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  verticleLine: {
    height: '40%',
    width: 1,
    backgroundColor: '#A1A3B4',
  },
  heading: {
    fontSize: 12,
    color: '#A1A3B4',
    marginBottom: 8,
  },
  Balance: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 18,
    textAlignVertical: 'top',
  },
  creditAmount: {
    fontSize: 18,
    color: '#1EC17F',
    textAlign: 'center',
    lineHeight: 18,
    textAlignVertical: 'top',
  },
  debitAmount: {
    fontSize: 18,
    color: '#E85B49',
    textAlign: 'center',
    lineHeight: 18,
    textAlignVertical: 'top',
  },
  container: {
    backgroundColor: '#21222B',
    borderRadius: 6,
    width: '100%',
    height: '100%',
    // marginVertical:'1%'
  },
  flex: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  rupeeSign: { fontSize: 12, lineHeight: 10, color: '#FFFFFF' },
  alignment: { alignItems: 'center' },
});

export default LedgerSummaryCard;
