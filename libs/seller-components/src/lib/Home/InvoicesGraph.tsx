import React, { useEffect, useState } from 'react';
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
import moment, { ISO_8601 } from 'moment';
import _ from 'lodash';
import { getUserPreferencesState } from '../../../State/Ducks/UserPreferences/Operations';
import { useAppSelector } from '../../../Hooks/useReduxHook';
import { UserPreferenceEnum } from '../../../State/Ducks/UserPreferences/userPreferencesModel';
import { EmptyStateView } from '../ZonoMoneyCustomers/common/EmptyStateView';
import WarningIcon from '../../../Assets/warningSymbol.svg';
interface InvoicesGraphProps {
  workspaceID: string;
  InvoiceData: any;
}
const InvoicesGraph: React.FC<InvoicesGraphProps> = ({
  workspaceID,
  InvoiceData,
}) => {
  const theme = useTheme() as any;
  const { fonts, fontSize, colors } = theme;
  const [data, setData] = useState([]);
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date = userPreferencesData?.data[UserPreferenceEnum.HOME];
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
            labelData: `₹${item?.valueInvoices}
          (${item?.countInvoices ?? 0})`,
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
    console.log(value, 'caught u');
    return (
      <text
        x={x}
        y={y}
        dy={-12}
        fontSize={RFPercentage(0.5)}
        fontFamily="Fira Sans"
        fill="#ffffff"
        textAnchor="middle"
      >
        {value}
        {console.log(value, 'triggered')}
      </text>
    );
  };
  const CustomizedAxisTick = (props) => {
    const { x, y, stroke, payload } = props;
    console.log(payload, 'result found');
    return (
      <g transform={`translate(${x},${y})`}>
        <text
          x={0}
          y={0}
          dy={10}
          textAnchor="middle"
          fill="#FFFFFF"
          style={{
            color: '#ffffff',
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
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text
          style={[
            fontSize.p1,
            fonts.medium,
            { color: colors.white, marginLeft: '3%', fontWeight: 'bold' },
          ]}
        >
          Invoices
        </Text>
      </View>
      {console.log(isLoading, 'inside')}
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
              <CartesianGrid strokeDasharray="0.05" vertical={false} />
              <XAxis
                fontSize={RFPercentage(0.1)}
                stroke="#ffffff"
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
                stroke="#ffffff"
                fontFamily="Fira Sans"
                dataKey="Invoices"
                interval={0}
                tickLine={false}
                axisLine={false}
              />
              <Line
                dataKey="Invoices"
                stroke="#46917C"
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
              link={WarningIcon}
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

export default InvoicesGraph;
