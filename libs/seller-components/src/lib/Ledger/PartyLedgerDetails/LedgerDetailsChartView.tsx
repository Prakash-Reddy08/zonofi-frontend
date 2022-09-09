import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';
//todo
import {
  VictoryBar,
  VictoryChart,
  VictoryTheme,
  VictoryLabel,
  VictoryAxis,
} from 'victory-native';

const LedgerDetailsChartView = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const { summaryData, ledgerItems } = props;
  let data = [
    { x: 1, y: summaryData?.PD !== 0 ? summaryData?.PD : summaryData?.PR },
    { x: 2, y: summaryData?.CN },
    { x: 3, y: summaryData?.DN },
    { x: 4, y: summaryData?.SI !== 0 ? summaryData?.SI : summaryData?.PI },
  ];

  return (
    <View
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        marginTop: -50,
        marginLeft: -18,
      }}
    >
      {ledgerItems?.length ? (
        <VictoryChart
          width={350}
          padding={{ left: 80, top: 50, bottom: 50, right: 55 }}
          theme={VictoryTheme.material}
          domainPadding={30}
        >
          <VictoryAxis
            // tickValues specifies both the number of ticks and where
            // they are placed on the axis
            style={{
              grid: { stroke: 'transparent' },
              tickLabels: { fontSize: 12, fill: 'white' },
              axis: { stroke: '#34353d' },
            }}
            tickFormat={['Payment', 'Credit Note', 'Debit Note', 'Invoice']}
          />
          <VictoryAxis
            dependentAxis
            style={{
              grid: { stroke: '#34353d' },
              tickLabels: { fill: 'white' },
              axis: { stroke: 'transparent' },
              ticks: { stroke: '#34353d' },
            }}
            // tickFormat specifies how ticks should be displayed
            tickFormat={(x) => `${x / 1000}k`}
          />
          <VictoryBar
            data={data}
            barWidth={40}
            alignment="middle"
            labels={({ datum }) =>
              datum.y !== 0
                ? `₹${datum.y
                    .toFixed(2)
                    .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')}`
                : ''
            }
            labelComponent={<VictoryLabel dy={0} />}
            horizontal
            style={{
              data: {
                fill: ({ index }) => (+index % 2 === 0 ? '#e85b49' : '#64e6ba'),
              },
              labels: { fill: 'white', stroke: 'red' },
            }}
            cornerRadius={4}
          />
        </VictoryChart>
      ) : (
        <Text style={[fonts.regular, { color: colors.white }]}>
          There are no transactions in the given dates
        </Text>
      )}
    </View>
  );
};

export default LedgerDetailsChartView;
