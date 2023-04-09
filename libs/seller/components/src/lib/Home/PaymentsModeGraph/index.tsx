import React, { useContext, useEffect, useState } from 'react';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Cell, PieChart, Pie, ResponsiveContainer, Legend } from 'recharts';
import { View, Text, ActivityIndicator } from 'react-native';
import _ from 'lodash';
import {
  getUserPreferencesState,
  useAppSelector,
  SelectedDateFilterType,
} from '@zonofi/seller-store';
import { EmptyStateView } from '../../ZonoMoneyCustomers';
import { SVGS } from '../../Assets';
import { currencyFormat } from '@zonofi/seller-helpers';
import moment from 'moment';
import { ThemeContext } from '@zonofi/shared';

interface PaymentsModeGraphProps {
  workspaceID: string;
  paymentModeData: any;
}

interface Response {
  countTransactions: number;
  valueTransactions: number;
  paymentMode: string;
}

const PaymentsModeGraph: React.FC<PaymentsModeGraphProps> = ({
  workspaceID,
  paymentModeData,
}) => {
  const theme1 = useTheme() as any;
  const { fonts, fontSize, colors } = theme1;
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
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
  const RADIAN = Math.PI / 180;

  const getData = async () => {
    let payloadObj = {
      endDate: date?.endDate,
      startDate: date?.startDate,
      workspaceId: workspaceID,
    };
    const response = await paymentModeData(payloadObj);
    setIsLoading(false);
    if (response?.status === 200) {
      setData(
        response?.data?.map((item) => {
          return { value: item.valueTransactions, name: item.paymentMode };
        })
      );
    }
  };
  useEffect(() => {
    if (workspaceID) {
      getData();
    }
  }, [workspaceID, date]);
  const [height, setHeight] = useState(0);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    let width = window.innerWidth;
    setWidth(width);
  }, [window.innerWidth]);

  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    const value = percent * 100;
    return (
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={RFPercentage(0.8)}
        fontFamily="Fira Sans-semibold"
        fill={theme.text.primary}
      >
        {value > 2 && `${value.toFixed(1)}%`}
      </text>
    );
  };

  const renderLegendText = (value: string) => {
    let result = data.filter((item) => value === item.name && item.value);
    return (
      <>
        <span
          style={{
            color: theme.text.primary,
            fontSize: RFPercentage(0.6),
            fontFamily: 'Fira Sans',
            lineHeight: RFPercentage(0.1),
            paddingRight: window.innerWidth * 0.06,
          }}
        >
          {`${value}`}
        </span>
        <span
          style={{
            color: theme.text.primary,
            fontSize: RFPercentage(0.6),
            fontFamily: 'Fira Sans',
            float: 'right',
            lineHeight: RFPercentage(0.13),
            display: 'flex',
            fontWeight: 'bold',
          }}
        >
          {`${currencyFormat.format(result[0]?.value)}`}
        </span>
      </>
    );
  };
  const COLORS = ['#46917C', '#BC5B50', '#4557A3', '#755F98'];
  return (
    <View
      style={[styles.container, { backgroundColor: theme.background.primary }]}
    >
      <View style={[styles.heading, { backgroundColor: theme.header.primary }]}>
        <Text
          style={[
            fontSize.p1,
            fonts.medium,
            { color: theme.text.primary, marginLeft: '3%', fontWeight: 'bold' },
          ]}
        >
          Mode Of Payment
        </Text>
      </View>
      {!isLoading ? (
        !_.isEmpty(data) ? (
          data && (
            <ResponsiveContainer width="100%" height="80%">
              <PieChart width={800} height={400}>
                <Pie
                  data={data}
                  cx={window.innerWidth * 0.06}
                  innerRadius={window.innerWidth * 0.03}
                  outerRadius={window.innerWidth * 0.05}
                  dataKey="value"
                  label={renderCustomizedLabel}
                  isAnimationActive={false}
                  labelLine={false}
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Legend
                  layout="vertical"
                  verticalAlign="bottom"
                  align="right"
                  iconType={'circle'}
                  iconSize={10}
                  formatter={renderLegendText}
                  width={window.innerWidth * 0.14}
                  wrapperStyle={{
                    display: 'flex',
                    // backgroundColor: theme.background.primary,
                    // paddingLeft: 10,
                    // borderColor: '#292A31',
                    borderWidth: 1,
                    borderRadius: 6,
                    left: window.innerWidth * 0.123,
                    right: 15,
                    bottom: 30,
                    top: 40,
                    alignItems: 'center',
                    fontFamily: 'Fira Sans',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          )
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
    display: 'flex',
    // backgroundColor: '#1A1B23',
    borderRadius: 6,
    width: '49.2%',
    height: '100%',
    marginRight: '1.5%',
    minHeight: '200rem',
  },
  heading: {
    width: '100%',
    height: '17%',
    // backgroundColor: '#2D2F39',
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

export default PaymentsModeGraph;
