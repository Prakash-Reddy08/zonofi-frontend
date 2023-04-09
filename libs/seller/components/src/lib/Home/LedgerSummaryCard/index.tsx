import { currencyFormat } from '@zonofi/seller-helpers';
import { ThemeContext } from '@zonofi/shared';
import moment from 'moment';
import React, { useContext, useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import SummaryCardItem from '../SummaryCardItem';

interface LedgerSummaryCardProps {
  linkedWorkspaceID?: string;
  ledgerBalance?: any;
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
  ledgerBalance,
  workSpaceId,
}) => {
  // const theme = useTheme() as any;
  // const { fonts } = theme;

  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  const [data, setData] = useState<Response>(null);
  const [loading, setLoading] = useState(false);

  const getBalance = async () => {
    setLoading(true);
    const response = await ledgerBalance({
      workspaceId: workSpaceId,
      partyWorkspaceId: linkedWorkspaceID,
      fromDate: getCurrentFinancialYearDates()?.thisFiscalStart,
      toDate: getCurrentFinancialYearDates()?.thisFiscalEnd,
    });
    setData(response?.data);
    setLoading(false);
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

  const SummaryList = [
    {
      heading: 'Opening Balance',
      amount: currencyFormat.format(Math.abs(data?.openingBalance)),
      icon: <Icon type="feather" name="file" color={'#808285'} size={20} />,
      color: '#E2E9F0',
      backgroundColor: '#F5F8FB',
    },
    {
      heading: 'Credited',
      amount: currencyFormat.format(data?.creditAmount),
      icon: (
        <Icon
          type="feather"
          name="arrow-up"
          color={theme.icon.teritiary}
          size={24}
        />
      ),
      color: theme.icon.teritiary20,
      backgroundColor: '#5AAD3C',
    },
    {
      heading: 'Debited',
      amount: currencyFormat.format(data?.debitAmount),
      icon: (
        <Icon type="feather" name="arrow-down" color={'#D05959'} size={24} />
      ),
      color: '#D0595933',
      backgroundColor: theme.card.teritiary,
    },
    {
      heading: data?.closingBalance >= 0 ? 'To Receive' : 'To Pay',
      amount: currencyFormat.format(Math.abs(data?.closingBalance)),
      icon: (
        <Icon type="font-awesome" name="rupee" color={'#808285'} size={20} />
      ),
      color: '#E2E9F0',
      backgroundColor: '#F5F8FB',
    },
  ];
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
          {/* <View style={styles.alignment}>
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
          </View> */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              width: '24%',
            }}
          >
            {SummaryList.map((item) => (
              <View style={{ margin: '2%', width: '100%' }}>
                <SummaryCardItem
                  heading={item.heading}
                  amount={item.amount}
                  icon={item.icon}
                  color={item.color}
                  backgroundColor={item.backgroundColor}
                />
              </View>
            ))}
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
    // backgroundColor: '#21222B',
    borderRadius: 6,
    width: '100%',
    height: '100%',
    // marginVertical:'1%'
  },
  flex: {
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'space-evenly',
  },
  rupeeSign: { fontSize: 12, lineHeight: 10, color: '#FFFFFF' },
  alignment: { alignItems: 'center' },
});

export default LedgerSummaryCard;
