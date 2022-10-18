import { colors, fontConfig } from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  EmptyCheckWrapper,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import {
  DueCustomerSegments,
  useSellerAppSelector,
} from '@zonofi/seller-utilities';
import {
  DueTodayByCustomersResponse,
  getWorkspaceId,
  useLazyGetDueTodayByCustomersQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { LoadingSpinner } from '@zonofi/zono-money-design-system';

interface SliceDiceMapProps {}

export const SliceDiceMap: React.FC<SliceDiceMapProps> = () => {
  const workspaceId = useSellerAppSelector((state) => getWorkspaceId(state));
  const [fetch, response] = useLazyGetDueTodayByCustomersQuery();
  const [data, setData] = React.useState<DueTodayByCustomersResponse[]>([]);
  React.useEffect(() => {
    if (workspaceId) {
      fetch({
        workspaceId: workspaceId,
        endDate: '',
        startDate: '',
      });
    }
  }, [workspaceId]);

  React.useEffect(() => {
    if (response.isSuccess) {
      if (!_.isEmpty(response.data)) {
        const segmentData = response.data.map((val) => {
          return {
            ...val,
            color: colorAdditionToSegementArray(val.segment),
          };
        });
        setData(segmentData);
      }
    }
  }, [response]);

  const colorAdditionToSegementArray = (segment: string) => {
    switch (segment) {
      case DueCustomerSegments.MORETHAN21:
        return colors.fuzzyWuzzyRed.color;
      case DueCustomerSegments.BETWEEN15AND21:
        return colors.fuzzyWuzzyRed.primaryShadeDark;
      case DueCustomerSegments.BETWEEN8AND15:
        return colors.fuzzyWuzzyRed.secondaryShadeDark;
      case DueCustomerSegments.BETWEEN1AND7:
        return colors.fuzzyWuzzyRed.tertiaryShadeDark;
      default:
        return colors.fuzzyWuzzyRed.color;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.headerCardText}>{Strings.DUE_TODAY_BY_CUST}</Text>
      </View>

      {response.isFetching ? (
        <LoadingSpinner size={'large'} containerStyle={styles.loadingSpinner} />
      ) : (
        <EmptyCheckWrapper
          check={_.isEmpty(data)}
          text={Strings.NO_CUSTOMERS}
          Component={data.map((val, i) => (
            <View
              style={[
                styles.segmentContainer,
                {
                  backgroundColor: val.color,
                  borderBottomLeftRadius: i === data.length - 1 ? 6 : 0,
                  borderBottomRightRadius: i === data.length - 1 ? 6 : 0,
                },
              ]}
            >
              <View>
                <Text style={styles.fontRegular12}>{Strings.DUE_DAYS}</Text>
                <Text style={styles.fontRegular14}>
                  {Strings.RANGE_DAYS.replace('X', val.segment)}
                </Text>
              </View>
              <View>
                <Text style={styles.fontMedium14}>
                  {Strings.AMOUNT_RUPPES.replace(
                    'X',
                    val.amount.toLocaleString()
                  )}
                </Text>
                <Text style={styles.fontRegular12}>
                  {Strings.X_CUSTOMERS.replace(
                    'X',
                    val.countOfCustomers.toString()
                  )}
                </Text>
              </View>
            </View>
          ))}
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
  segmentContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wvp(7),
    paddingVertical: hvp(9),
  },
  fontRegular12: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.white.color,
  },
  fontRegular14: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
  },
  fontMedium14: {
    ...fontConfig.default.medium,
    fontSize: 14,
    color: colors.white.color,
  },
  loadingSpinner: {
    paddingVertical: hvp(80),
    paddingHorizontal: wvp(60),
  },
});
