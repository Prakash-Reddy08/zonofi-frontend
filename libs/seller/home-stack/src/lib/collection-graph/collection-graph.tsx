import {
  Canvas,
  Path,
  SkFont,
  Skia,
  Text,
  useComputedValue,
} from '@shopify/react-native-skia';
import React from 'react';
import { StyleSheet, View, Text as RNText } from 'react-native';
import * as d3 from 'd3';
import {
  getWorkspace,
  useLazyGetCollectionByTeamMembersQuery,
} from '@zonofi/seller-rtk-store';
import {
  getCurrentFinancialYearDates,
  getFormattedAmount,
  useAppSelector,
} from '@zonofi/seller-utilities';
import moment from 'moment';
import {
  colors,
  fontConfig,
  Strings,
  LoadingSpinner,
  titleTruncate,
} from '@zonofi/shared';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  EmptyCheckWrapper,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface CollectionGraphProps {
  font: SkFont;
  fontLight: SkFont;
}

interface DataPoint {
  label: string;
  value: number;
}

const GRAPH_MARGIN = wp(5);
const GRAPH_BAR_WIDTH = wp(3);
const LABEL_WIDTH = wp(6);
const CanvasHeight = hp(40);
const CanvasWidth = wp(80);
const graphHeight = CanvasHeight;
const graphWidth = CanvasWidth - 2 * GRAPH_MARGIN - LABEL_WIDTH;

export const CollectionGraph: React.FC<CollectionGraphProps> = ({
  font,
  fontLight,
}) => {
  const workspaceId = useAppSelector(getWorkspace).id;
  const [fetch, response] = useLazyGetCollectionByTeamMembersQuery();
  React.useEffect(() => {
    fetch({
      workspaceId: workspaceId,
      startDate: getCurrentFinancialYearDates('YYYY-MM-DD').fiscalStart,
      endDate: moment().format('YYYY-MM-DD'),
    });
  }, [workspaceId]);

  const data = response.data?.records?.slice(0, 8).map((item) => {
    return { label: item.teamMemberName, value: item.amount };
  });

  const xDomain = data?.map((dataPoint: DataPoint) => dataPoint.label) ?? [];
  const xRange = [0, graphHeight];
  const x = d3.scalePoint().domain(xDomain).range(xRange).padding(1);

  const yDomain = [
    0,
    d3.max(data ?? [], (yDataPoint: DataPoint) => yDataPoint.value) ?? 0,
  ];
  const yRange = [0, graphWidth];
  const y = d3.scaleLinear().domain(yDomain).range(yRange);

  const path = useComputedValue(() => {
    const newPath = Skia.Path.Make();

    data?.forEach((dataPoint: DataPoint) => {
      const rect = Skia.XYWHRect(
        GRAPH_MARGIN + LABEL_WIDTH,
        x(dataPoint.label) ?? 0,
        y(dataPoint.value),
        GRAPH_BAR_WIDTH
      );
      const rrect = Skia.RRectXY(rect, 8, 8);
      newPath.addRRect(rrect);
    });

    return newPath;
  }, [data]);

  const totalWidth = (dp: DataPoint) => {
    return (
      LABEL_WIDTH +
      y(dp.value) +
      fontLight.getTextWidth(getFormattedAmount(dp.value))
    );
  };

  if (!font || !fontLight) {
    return <View />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <RNText style={styles.headerCardText}>
          {Strings.COLLECTION_BY_TEAM}
        </RNText>
      </View>
      {response.isFetching ? (
        <LoadingSpinner size={'large'} containerStyle={styles.loadingSpinner} />
      ) : (
        <EmptyCheckWrapper
          check={_.isEmpty(data)}
          text={Strings.NO_CUSTOMERS}
          Component={
            <View style={{ alignItems: 'center' }}>
              <Canvas style={styles.canvas}>
                <Path path={path} color={colors.mediumAquamarine.color} />
                {data?.map((dataPoint: DataPoint) => (
                  <>
                    <Text
                      key={dataPoint.label}
                      font={font}
                      x={0}
                      y={(x(dataPoint.label) ?? 0) + GRAPH_BAR_WIDTH - 2}
                      text={titleTruncate(dataPoint.label, 8)}
                      color={colors.white.color}
                    />
                    {totalWidth(dataPoint) < graphWidth ? (
                      <Text
                        key={dataPoint.label}
                        font={fontLight}
                        x={
                          y(dataPoint.value) +
                          fontLight.getTextWidth(
                            getFormattedAmount(dataPoint.value)
                          ) +
                          10
                        }
                        y={(x(dataPoint.label) ?? 0) + GRAPH_BAR_WIDTH - 2}
                        text={getFormattedAmount(dataPoint.value)}
                        color={colors.white.color}
                      />
                    ) : (
                      <Text
                        key={dataPoint.label}
                        font={fontLight}
                        x={y(dataPoint.value) - 10}
                        y={(x(dataPoint.label) ?? 0) + GRAPH_BAR_WIDTH - 2}
                        text={getFormattedAmount(dataPoint.value)}
                        color={colors.black.color}
                      />
                    )}
                  </>
                ))}
              </Canvas>
            </View>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.darkGunmetal.primary,
    borderRadius: 6,
    justifyContent: 'center',
    marginTop: hvp(10),
  },
  card: {
    backgroundColor: colors.gunMetal.color,
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: wvp(7),
    paddingVertical: hvp(9),
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  headerCardText: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.white.color,
  },
  canvas: {
    height: CanvasHeight,
    width: CanvasWidth,
  },
  loadingSpinner: {
    paddingVertical: hvp(80),
    paddingHorizontal: wvp(60),
  },
});

export default CollectionGraph;
