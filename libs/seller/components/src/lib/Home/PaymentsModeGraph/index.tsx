import React, { useContext, useEffect, useState } from 'react';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Cell, PieChart, Pie, ResponsiveContainer, Legend } from 'recharts';
import { View, Text, ActivityIndicator } from 'react-native';
import _ from 'lodash';
import { EmptyStateView } from '../../ZonoMoneyCustomers';
import { SVGS } from '../../Assets';
import { currencyFormat } from '@zonofi/seller-helpers';
import moment from 'moment';
import { useLazyGetPaymentModeGraphDataQuery } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

interface PaymentsModeGraphProps {
  workspaceID: string;
  date: any;
}

interface Response {
  countTransactions: number;
  valueTransactions: number;
  paymentMode: string;
}

const PaymentsModeGraph: React.FC<PaymentsModeGraphProps> = ({
  workspaceID,
  date,
}) => {
  const theme1 = useTheme() as any;
  const { fonts, fontSize, colors } = theme1;

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [data, setData] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const RADIAN = Math.PI / 180;
  const [fetch] = useLazyGetPaymentModeGraphDataQuery();

  const getData = async () => {
    const payloadObj = {
      endDate: date?.endDate,
      startDate: date?.startDate,
      workspaceId: workspaceID,
    };

    try {
      const response = await fetch(payloadObj).unwrap();
      setIsLoading(false);
      setData(
        response.map((item) => {
          return { value: item.valueTransactions, name: item.paymentMode };
        })
      );
    } catch (error) {
      console.log(error);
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
    const width = window.innerWidth;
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
    const result = data.filter((item) => value === item.name && item.value);
    return (
      <>
        <span
          style={{
            color: theme.text.primary,
            fontSize: RFPercentage(0.6),
            fontFamily: theme.fontConfig.regular.fontFamily,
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
            fontFamily: theme.fontConfig.regular.fontFamily,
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
      style={[
        styles.container,
        {
          backgroundColor: theme.graphs.background,
          borderColor: theme.graphs.border,
        },
      ]}
    >
      <View style={[styles.heading, { backgroundColor: theme.graphs.header }]}>
        <Text
          style={[
            fontSize.p1,
            {
              color: theme.text.primary,
              marginLeft: '3%',
              fontWeight: 'bold',
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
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
                    backgroundColor: theme.linearGradient.primary,
                    paddingLeft: 10,
                    borderColor: theme.graphs.legend,
                    borderWidth: 1,
                    borderRadius: 6,
                    left: window.innerWidth * 0.123,
                    right: 15,
                    bottom: 30,
                    top: 40,
                    alignItems: 'center',
                    fontFamily: theme.fontConfig.regular.fontFamily,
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
