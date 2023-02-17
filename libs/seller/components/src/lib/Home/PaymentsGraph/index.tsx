import React, { useEffect, useState } from 'react';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from 'recharts';
import { View, Text, ActivityIndicator } from 'react-native';
import _ from 'lodash';
import { EmptyStateView } from '../../ZonoMoneyCustomers';
import { SVGS } from '../../Assets';
import {
  getUserPreferencesState,
  useAppSelector,
  SelectedDateFilterType,
} from '@zonofi/seller-store';
import { currencyFormat } from '@zonofi/seller-helpers';
import moment from 'moment';
import { useLazyGetCustomerTransactionsGraphDataQuery } from '@zonofi/seller-rtk-store';

interface PaymentsGraphProps {
  workspaceID: string;
  // paymentData: any;
}
const PaymentsGraph: React.FC<PaymentsGraphProps> = ({
  workspaceID,
  // paymentData,
}) => {
  const theme = useTheme() as any;
  const { fonts, fontSize, colors } = theme;
  const [data, setData] = useState([]);
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date = userPreferencesData?.selectedDateFilters
    ? userPreferencesData?.selectedDateFilters[SelectedDateFilterType.HOME]
    : {
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: 'Today',
    };
  const [isLoading, setIsLoading] = useState(true);
  const [fetch] = useLazyGetCustomerTransactionsGraphDataQuery()

  const getPaymentsData = async () => {
    setIsLoading(true);
    const payloadObj = {
      endDate: date?.endDate,
      startDate: date?.startDate,
      workspaceId: workspaceID,
    };

    try {
      const response = await fetch(payloadObj).unwrap();

      const items = response?.map((item) => {
        return {
          duration: item?.xAxis ?? '',
          Payments: item?.valueTransactions ?? 0,
          count: item?.countTransactions ?? 0,
          labelData: `${currencyFormat.format(item?.valueTransactions)} (${item?.countTransactions ?? 0
            })`,
        };
      });
      setData(items);

      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }

  };
  useEffect(() => {
    if (workspaceID) {
      getPaymentsData();
    }
  }, [workspaceID, date]);
  const renderCustomizedLabel = (props) => {
    const { x, y, width, height, value } = props;
    return (
      <g>
        <text
          x={x}
          y={y}
          fontSize={RFPercentage(0.5)}
          fontFamily="Fira Sans"
          fill="#ffffff"
          textAnchor="left"
          dy={-4}
        >
          {currencyFormat.format(value)}
        </text>
      </g>
    );
  };
  const customTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div
          style={{
            borderRadius: 3,
            borderWidth: 1,
            padding: 3,
            backgroundColor: '#373A46',
            borderColor: '#ffffff',
          }}
        >
          <text
            style={{
              color: '#ffffff',
              fontFamily: 'Fira Sans',
              fontSize: RFPercentage(0.5),
            }}
          >
            {payload[0].name} : {currencyFormat.format(payload[0].value)}
          </text>
        </div>
      );
    }

    return null;
  };
  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text
          style={[
            fontSize.p1,
            fonts.medium,
            { color: colors.white, marginLeft: '3%', fontWeight: 'bold' },
          ]}
        >
          Payments
        </Text>
      </View>
      {!isLoading ? (
        !_.isEmpty(data) ? (
          <ResponsiveContainer width="100%" height="80%">
            <BarChart
              width={500}
              height={300}
              data={data}
              margin={{
                top: 20,
                right: 30,
                left: 0,
              }}
            >
              <Tooltip
                content={customTooltip}
                cursor={false}
                wrapperStyle={{ visibility: 'visible' }}
                isAnimationActive={true}
              />
              <CartesianGrid strokeDasharray="0.05" vertical={false} />
              <XAxis
                dataKey="duration"
                tickLine={false}
                axisLine={false}
                type="category"
                interval={0}
                fontSize={RFPercentage(0.5)}
                stroke="#ffffff"
                fontFamily="Fira Sans"
                tick={{ width: 120 }}
              />
              <YAxis
                tickLine={false}
                dataKey="Payments"
                fontSize={RFPercentage(0.5)}
                stroke="#ffffff"
                fontFamily="Fira Sans"
                axisLine={false}
                type="number"
                interval={0}
              />

              <Bar
                dataKey="Payments"
                fill="#46917C"
                barSize={16}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="Payments"
                  position="top"
                  content={renderCustomizedLabel}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <View style={styles.emptyState}>
            <EmptyStateView
              link={SVGS.WarningSymbol}
              title={'At this moment, there is no data.'}
            />
          </View>
        )
      ) : (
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
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    backgroundColor: '#1A1B23',
    borderRadius: 6,
    width: '49.2%',
    height: '100%',
    marginLeft: '1.5%',
    minHeight: '200rem',
  },
  heading: {
    width: '100%',
    height: '17%',
    backgroundColor: '#2D2F39',
    justifyContent: 'center',
    alignContent: 'flex-start',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  emptyState: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '84%',
  },
});

export default PaymentsGraph;
