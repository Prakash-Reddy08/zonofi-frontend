import React, { useContext, useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LabelList,
} from 'recharts';
import { RFPercentage } from 'react-native-responsive-fontsize';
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

interface InvoicesGraphProps {
  workspaceID: string;
  InvoiceData: any;
}
const InvoicesGraph: React.FC<InvoicesGraphProps> = ({
  workspaceID,
  InvoiceData,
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
  const getData = async () => {
    let payloadObj = {
      endDate: date?.endDate,
      startDate: date?.startDate,
      workspaceId: workspaceID,
    };
    const response = await InvoiceData(payloadObj);
    setIsLoading(false);
    if (response?.status === 200) {
      setData(
        response?.data.map((item) => {
          return {
            duration: item?.xAxis ?? '',
            Invoices: item?.valueInvoices ?? 0,
            count: item?.countInvoices ?? 0,
            labelData: `${currencyFormat.format(item?.valueInvoices)} (${
              item?.countInvoices ?? 0
            })`,
          };
        })
      );
    }
  };
  useEffect(() => {
    if (workspaceID) {
      getData();
    }
  }, [workspaceID, date]);

  const CustomizedLabel = (props) => {
    const { x, y, stroke, value } = props;
    return (
      <text
        x={x}
        y={y}
        dy={-12}
        fontSize={RFPercentage(0.5)}
        fontFamily="Fira Sans"
        fill={theme.text.primary}
        textAnchor="middle"
      >
        {value}
      </text>
    );
  };
  const CustomizedAxisTick = (props) => {
    const { x, y, stroke, payload } = props;
    return (
      <g transform={`translate(${x},${y})`}>
        <text
          x={0}
          y={0}
          dy={10}
          textAnchor="middle"
          fill={theme.text.primary}
          style={{
            color: theme.text.primary,
            fontSize: RFPercentage(0.5),
            fontFamily: 'Fira Sans',
          }}
        >
          {payload.value}
        </text>
      </g>
    );
  };
  return (
    //@ts-ignore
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
          Invoices
        </Text>
      </View>
      {!isLoading ? (
        !_.isEmpty(data) ? (
          <ResponsiveContainer width="100%" height="80%">
            <LineChart
              width={500}
              height={700}
              data={data}
              margin={{
                top: 20,
                right: 40,
                left: 0,
              }}
            >
              <CartesianGrid
                strokeDasharray="0.05"
                vertical={false}
                stroke={theme.text.primary}
              />
              <XAxis
                fontSize={RFPercentage(0.1)}
                stroke={theme.text.primary}
                fontFamily="Fira Sans"
                dataKey="duration"
                interval={0}
                textAnchor="start"
                tick={<CustomizedAxisTick />}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                fontSize={RFPercentage(0.5)}
                stroke={theme.text.primary}
                fontFamily="Fira Sans"
                dataKey="Invoices"
                interval={0}
                tickLine={false}
                axisLine={false}
              />
              <Line
                dataKey="Invoices"
                stroke={theme.secondary}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="labelData"
                  position="top"
                  content={<CustomizedLabel />}
                />
              </Line>
            </LineChart>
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
    borderRadius: 6,
    width: '49.2%',
    height: '100%',
    minHeight: '200rem',
  },
  heading: {
    width: '100%',
    height: '17%',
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

export default InvoicesGraph;
