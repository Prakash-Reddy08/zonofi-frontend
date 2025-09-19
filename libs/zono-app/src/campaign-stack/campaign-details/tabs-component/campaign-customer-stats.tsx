import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, ScrollView, View } from 'react-native';
import {
  ListFilterKeys,
  MobileSiftScreen,
  useAppSelector,
  useLazyGetCampaignAttemptsQuery,
  getMobileAppliedFilterByScreen,
  getWorkspaceId,
  getSelectedPrincipalAccount,
  getSearchKey,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';
import { usePagination } from '../../../helpers';
import { Text } from '../../../common';
import { isEmpty, throttle, uniqBy } from 'lodash';
import { colors, globalStyles } from '../../../styles';
import { Dropdown } from 'react-native-element-dropdown';
import moment from 'moment';
import { ACTUAL_WIDTH } from '../../../constants';
import { CampaignCustomerWithStat } from '../../../types';
import { CampaignCustomersStatsItem } from '../campaign-customers-stats-item';
import { Strings } from 'libs/zono-app/src/locales';
import { SVGS } from 'libs/zono-app/src/assets';
import { CampaignCustomerLoader } from '../campiagn-customer-loader';

interface CampaignCustomerStatsProps {
  campaignId: string;
}

const statsHeader = [
  {
    key: 0,
    icon: <SVGS.BlueTick />,
    label: Strings.SEEN,
  },
  {
    key: 1,
    icon: <SVGS.ImpressionBlue />,
    label: Strings.IMPRESSION,
  },
  {
    key: 2,
    icon: <SVGS.EngagedPurple />,
    label: Strings.ENGAGED,
  },
  {
    key: 3,
    icon: <SVGS.OrderedGreen />,
    label: Strings.ORDERED,
  },
];

export const CampaignCustomersStats: React.FC<CampaignCustomerStatsProps> = ({
  campaignId,
}) => {
  const headerScrollRef = useRef<ScrollView>(null);
  const rowScrollRefs = useRef<Map<string, ScrollView>>(new Map());

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CAMPAIGN_CUSTOMERS_STATS)
  );

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const [fetchCampaignAttempt, campaignAttemptResponse] =
    useLazyGetCampaignAttemptsQuery();

  const [attemptId, setAttemptId] = useState<string>('');
  const [formattedAttempts, setFormattedAttempts] = useState<
    { label: string; value: string }[]
  >([]);
  const [campaignCustomers, setCampaignCustomers] = useState<
    CampaignCustomerWithStat[]
  >([]);

  useEffect(() => {
    resetPageNo();
  }, [searchKey]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        resetPageNo();
      };
    }, [])
  );

  useFocusEffect(
    useCallback(() => {
      if (campaignId) {
        const campaignStatus =
          appliedFilters?.listFilter?.[ListFilterKeys.CampaignStatus] || [];

        fetchCampaignAttempt({
          campaignId: campaignId,
          workspaceId: workspaceId,
          sellerWorkspaceId: sellerWorkspaceId,
          pageNo,
          pageSize: 20,
          ...(campaignStatus?.length > 0
            ? { campaignStatusList: [campaignStatus[0]?.id] }
            : {}),
          ...(attemptId ? { attemptId } : {}),
        });
      }
    }, [pageNo, campaignId, attemptId])
  );

  useEffect(() => {
    if (
      campaignAttemptResponse?.isSuccess &&
      campaignAttemptResponse?.data?.data?.attemptsSummary &&
      formattedAttempts.length === 0
    ) {
      const attempts = campaignAttemptResponse.data.data.attemptsSummary.map(
        (item: { id: string; attemptDate: string }) => {
          const date = moment(item.attemptDate);
          let label = date.format('D MMM, hh:mm A');

          if (date.isSame(moment(), 'day')) {
            label = `${date.format('D MMM, hh:mm A')} - Today`;
          } else if (date.isSame(moment().subtract(1, 'day'), 'day')) {
            label = `${date.format('D MMM, hh:mm A')} - Yesterday`;
          }
          return { label, value: item.id };
        }
      );

      setFormattedAttempts(attempts);
    }
  }, [campaignAttemptResponse, formattedAttempts]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      campaignAttemptResponse?.isSuccess &&
      campaignAttemptResponse?.data?.data?.attempts
    ) {
      const { customers } = campaignAttemptResponse.data.data.attempts;

      const mappedCustomers = customers.map((cust: any) => {
        const stats = [
          { key: 'sent', value: !!cust.stats?.MESSAGE_SENT },
          { key: 'impression', value: !!cust.stats?.MESSAGE_SEEN },
          { key: 'engaged', value: !!cust.stats?.engaged },
          { key: 'ordered', value: !!cust.stats?.orderedCount },
        ];

        return {
          id: cust.id,
          customerInfo: {
            name: cust?.firstName,
            firmName: cust?.firmName,
            code: cust?.customerCode,
          },
          stats,
        };
      });

      setCampaignCustomers((prev) =>
        uniqBy([...prev, ...mappedCustomers], 'id')
      );
    }
  }, [campaignAttemptResponse, pageNo, config]);

  useEffect(() => {
    paginate(
      campaignAttemptResponse,
      campaignAttemptResponse?.data?.data?.attempts?.customers,
      () => {}
    );
  }, [campaignAttemptResponse]);

  const handleEndReached = () => {
    const attempts = campaignAttemptResponse?.data?.data?.attempts;
    if (
      attempts &&
      !isEmpty(attempts.customers) &&
      pageNo <= attempts.totalPages
    ) {
      nextPage();
    }
  };

  const syncScroll = useCallback(
    throttle((x: number, source: 'header' | string) => {
      const headerContentWidth = ACTUAL_WIDTH * 0.18 * statsHeader.length;
      const rowContentWidth = ACTUAL_WIDTH * 0.14 * statsHeader.length + 2 * 26;
      const visibleWidth = ACTUAL_WIDTH * 0.5;

      const headerMaxX = Math.max(
        0,
        headerContentWidth - (ACTUAL_WIDTH - visibleWidth)
      );
      const rowMaxX = Math.max(
        0,
        rowContentWidth - (ACTUAL_WIDTH - visibleWidth)
      );

      if (source === 'header') {
        const ratio = headerMaxX > 0 ? x / headerMaxX : 0;
        const mappedX = ratio * rowMaxX;

        rowScrollRefs.current.forEach((ref) => {
          ref?.scrollTo({ x: mappedX, animated: false });
        });
      } else {
        const ratio = rowMaxX > 0 ? x / rowMaxX : 0;
        const mappedX = ratio * headerMaxX;

        headerScrollRef.current?.scrollTo({ x: mappedX, animated: false });
        rowScrollRefs.current.forEach((ref, key) => {
          if (key !== source) {
            ref?.scrollTo({ x, animated: false });
          }
        });
      }
    }, 30),
    []
  );

  return (
    <View style={[globalStyles.pV12, globalStyles.pH9]}>
      <View
        style={[
          globalStyles.mL8,
          globalStyles.flexRowAlCenter,
          globalStyles.gap8,
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesRegular14,
            { color: colors['lightTheme'].black },
          ]}
        >
          {`Published Date`}
        </Text>

        <View
          style={[
            globalStyles.borderRd8,
            globalStyles.borderWidth1,
            {
              width: ACTUAL_WIDTH * 0.6,
              borderColor: colors['lightTheme'].mistGray,
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <Dropdown
            data={formattedAttempts}
            labelField="label"
            valueField="value"
            value={attemptId}
            onChange={(item) => {
              resetPageNo();
              setAttemptId(item.value);
            }}
            style={[globalStyles.pH8, { height: 36 }]}
            itemTextStyle={{
              fontFamily: globalStyles.ttHovesRegular14.fontFamily,
              color: colors['lightTheme'].black,
            }}
            selectedTextStyle={{
              fontFamily: globalStyles.ttHovesRegular14.fontFamily,
              color: colors['lightTheme'].jetBlack,
            }}
            activeColor={colors['lightTheme'].snowColor}
            containerStyle={{
              ...globalStyles.borderRd8,
              backgroundColor: colors['lightTheme'].white,
            }}
            placeholder={formattedAttempts?.[0]?.label}
            placeholderStyle={{
              fontFamily: globalStyles.ttHovesRegular14.fontFamily,
              color: colors['lightTheme'].jetBlack,
            }}
          />
        </View>
      </View>

      <View
        style={[
          globalStyles.pV20,
          globalStyles.pL16,
          globalStyles.borderRd12,
          globalStyles.mT12,
          globalStyles.mB16,
          { backgroundColor: colors['lightTheme'].white, overflow: 'hidden' },
        ]}
      >
        {pageNo === 1 && config.loading ? (
          <CampaignCustomerLoader
            length={8}
            containerStyle={{ ...globalStyles.borderRdTop12 }}
          />
        ) : (
          <>
            <View style={[globalStyles.mB16, globalStyles.flexRowAlCenter]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  {
                    color: colors['lightTheme'].black,
                    width: ACTUAL_WIDTH * 0.5,
                  },
                ]}
              >
                {Strings.CUSTOMERS}
              </Text>

              <ScrollView
                ref={headerScrollRef}
                horizontal
                showsHorizontalScrollIndicator={false}
                scrollEventThrottle={16}
                onScroll={(e) =>
                  syncScroll(e.nativeEvent.contentOffset.x, 'header')
                }
                bounces={false}
              >
                {statsHeader.map((stat) => (
                  <View
                    key={stat.key}
                    style={[
                      globalStyles.alCentJcCenter,
                      { width: ACTUAL_WIDTH * 0.18 },
                    ]}
                  >
                    {stat.icon}
                    <Text
                      style={[
                        globalStyles.ttHovesRegular14,
                        { color: colors['lightTheme'].dimGray },
                      ]}
                    >
                      {stat.label}
                    </Text>
                  </View>
                ))}
              </ScrollView>
            </View>
            <FlatList
              data={campaignCustomers}
              renderItem={({ item }) => (
                <CampaignCustomersStatsItem
                  customer={item}
                  rowScrollRefs={rowScrollRefs}
                  onRowScroll={(x) => syncScroll(x, item.id)}
                />
              )}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={
                pageNo !== 1 && config.paginatedLoading ? (
                  <ActivityIndicator
                    size={'small'}
                    color={colors['lightTheme'].secondaryBlack}
                    style={{ ...globalStyles.pV10 }}
                  />
                ) : null
              }
              contentContainerStyle={{
                paddingBottom: campaignCustomers.length > 10 ? 50 : 0,
              }}
              onEndReachedThreshold={0.3}
              onEndReached={handleEndReached}
            />
          </>
        )}
      </View>
    </View>
  );
};
