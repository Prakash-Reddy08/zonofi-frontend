import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  useLazyGetLedgerSummaryQuery,
  useLazyGetLedgerTransactionsQuery,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount, getFormattedDate } from '@zonofi/seller-utilities';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  LoadingSpinner,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { Strings } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  VictoryBar,
  VictoryChart,
  VictoryTheme,
  VictoryLabel,
  VictoryAxis,
} from 'victory-native';

/* eslint-disable-next-line */
export interface LedgerChartViewProps {
  workspaceId: string;
  partyWorkspaceId: string;
  range: { startDate: Date; endDate: Date };
}

export const LedgerChartView: React.FC<LedgerChartViewProps> = ({
  workspaceId,
  partyWorkspaceId,
  range,
}) => {
  const [fetchTrxns, responseTraxns] = useLazyGetLedgerTransactionsQuery();
  React.useEffect(() => {
    if (workspaceId && partyWorkspaceId) {
      fetchTrxns({
        workspaceId: workspaceId,
        params: {
          partyWorkspaceId: partyWorkspaceId,
          fromDate: getFormattedDate(range.startDate, 'slashed'),
          toDate: getFormattedDate(range.startDate, 'slashed'),
        },
      });
    }
  }, [workspaceId, partyWorkspaceId, range]);

  const [fetch, response] = useLazyGetLedgerSummaryQuery();
  React.useEffect(() => {
    if (workspaceId && partyWorkspaceId) {
      fetch({
        workspaceId: workspaceId,
        params: {
          partyWorkspaceId: partyWorkspaceId,
          fromDate: getFormattedDate(range.startDate, 'slashed'),
          toDate: getFormattedDate(range.startDate, 'slashed'),
        },
      });
    }
  }, [workspaceId, partyWorkspaceId, range]);

  let data = [
    {
      x: 1,
      y: response.data?.PD !== 0 ? response.data?.PD : response.data?.PR,
    },
    { x: 2, y: response.data?.CN },
    { x: 3, y: response.data?.DN },
    {
      x: 4,
      y: response.data?.SI !== 0 ? response.data?.SI : response.data?.PI,
    },
  ];

  return response.isFetching ? (
    <LoadingSpinner size={'large'} />
  ) : (
    <View style={styles.container}>
      {responseTraxns.data && response.data ? (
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
              tickLabels: { fontSize: 12, fill: colors.white.color },
              axis: { stroke: colors.onyx.color },
            }}
            tickFormat={['Payment', 'Credit Note', 'Debit Note', 'Invoice']}
          />
          <VictoryAxis
            dependentAxis
            style={{
              grid: { stroke: colors.onyx.color },
              tickLabels: { fill: colors.white.color },
              axis: { stroke: 'transparent' },
              ticks: { stroke: colors.onyx.color },
            }}
            // tickFormat specifies how ticks should be displayed
            tickFormat={(x) => `${x / 1000}k`}
          />
          <VictoryBar
            data={data}
            barWidth={40}
            alignment="middle"
            labels={({ datum }) =>
              datum.y !== 0 ? getFormattedAmount(datum.y) : ''
            }
            labelComponent={<VictoryLabel dy={0} />}
            horizontal
            style={{
              data: {
                fill: ({ index }) =>
                  !_.isUndefined(index) && +index % 2 === 0
                    ? colors.venetianRed.color
                    : colors.jade.color,
              },
              labels: {
                fill: colors.white.color,
                stroke: colors.pastelRed.color,
              },
            }}
            cornerRadius={4}
          />
        </VictoryChart>
      ) : (
        <Text style={styles.text}>{Strings.NO_TRANSACTIONS}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginTop: -hvp(50),
    marginLeft: -wvp(18),
  },
  text: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
  },
});

export default LedgerChartView;
