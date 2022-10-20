import { SkFont } from '@shopify/react-native-skia';
import {
  getWorkspaceId,
  RecordsEntity,
  useLazyGetDueSellersByRoutesQuery,
} from '@zonofi/seller-rtk-store';
import {
  COLORS,
  useSellerAppSelector,
  VARIATION_COLORS,
} from '@zonofi/seller-utilities';
import {
  EmptyCheckWrapper,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { LoadingSpinner } from '@zonofi/zono-money-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import React from 'react';

import { View, StyleSheet } from 'react-native';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import { Treemap } from '../tree-map/tree-map';

/* eslint-disable-next-line */
export interface TreemapWrapperProps {
  enableScroll: () => void;
  disableScroll: () => void;
  font: SkFont;
  font_light: SkFont;
  font_light_17: SkFont;
}

export const TreemapWrapper: React.FC<TreemapWrapperProps> = ({
  disableScroll,
  enableScroll,
  font,
  font_light,
  font_light_17,
}) => {
  const workspaceId = useSellerAppSelector((state) => getWorkspaceId(state));
  const [fetch, response] = useLazyGetDueSellersByRoutesQuery();
  const [data, setData] = React.useState<RecordsEntity[]>([]);

  React.useEffect(() => {
    if (workspaceId) {
      fetch({
        workspaceId: workspaceId,
        endDate: '',
        startDate: '',
      });
    }
  }, [workspaceId]);

  const graphHeight = heightPercentageToDP(64);
  const graphWidth = widthPercentageToDP(76);

  React.useEffect(() => {
    if (response.isSuccess) {
      if (response.data) {
        if (!_.isEmpty(response.data.records) && response.data.records) {
          const sortedRecordsBydueAmount = response.data.records.sort(
            (a, b) => b.dueAmount - a.dueAmount
          );
          if (response.data.records?.length > 8) {
            const slicedData = sortedRecordsBydueAmount.slice(0, 8);
            setData(slicedData);
          } else {
            setData(sortedRecordsBydueAmount);
          }
        }
      }
    }
  }, [response]);

  return (
    <View
      onTouchStart={disableScroll}
      onTouchEnd={enableScroll}
      onTouchCancel={enableScroll}
      style={styles.alignItemsCenter}
    >
      {response.isFetching ? (
        <LoadingSpinner size={'large'} containerStyle={styles.loadingSpinner} />
      ) : (
        <EmptyCheckWrapper
          check={_.isEmpty(data)}
          text={Strings.NO_ROUTES}
          Component={
            <Treemap
              data={{
                name: 'Records',
                children: data,
              }}
              canvasHeight={graphHeight}
              canvasWidth={graphWidth}
              fontLight12={font_light}
              fontLight17={font_light_17}
              fontSemiBold={font}
              // iconSVG={route_svg}
              primaryColors={COLORS}
              secondaryColors={VARIATION_COLORS}
              tooltipHeight={100}
              tooltipWidth={100}
            />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  alignItemsCenter: { alignItems: 'center' },
  loadingSpinner: {
    paddingVertical: hvp(80),
    paddingHorizontal: wvp(60),
  },
});
