import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  View,
  ListRenderItem,
} from 'react-native';
import { EmptyStateView, Text } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { Dropdown } from 'react-native-element-dropdown';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../../constants';
import { CampaignCustomersStatsItem } from '../campaign-customers-stats-item';
import { Strings } from '../../../locales';
import { useCampaignCustomersStats } from '../../campiagn-hooks';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { CampaignCTWAStatsCard } from '../campaign-ctwa-stats-card';
import { SVGS } from 'libs/zono-app/src/assets';

interface CampaignCustomerStatsProps {
  campaignId: string;
}

const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const CampaignCustomersStats: React.FC<CampaignCustomerStatsProps> = ({
  campaignId,
}) => {
  const {
    formattedAttempts,
    attemptId,
    setAttemptId,
    resetPageNo,
    handleEndReached,
    setCampaignCustomers,
    loading,
    pageLoading,
    isCTWAEnabled,
    flatListData,
  } = useCampaignCustomersStats(campaignId);

  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    if (!loading) {
      const timeout = setTimeout(() => setInitialLoad(false), 100);
      return () => clearTimeout(timeout);
    }
  }, [loading]);

  const showLoading = loading || initialLoad;

  const stats = useMemo(
    () => [
      {
        id: 0,
        title: Strings.ENGAGED,
        icon: <SVGS.EngagedPurple width={12} height={12} />,
      },
      {
        id: 1,
        title: Strings.ORDERED,
        icon: <SVGS.OrderedGreen width={12} height={12} />,
      },
    ],
    []
  );

  const renderItem: ListRenderItem<any> = ({ item }) =>
    isCTWAEnabled ? (
      <CampaignCTWAStatsCard ctwaData={item} />
    ) : (
      <CampaignCustomersStatsItem customer={item} />
    );

  const renderShimmerLoaders = () =>
    Array(6)
      .fill(0)
      .map((_, index) => (
        <ShimmerView
          key={index}
          height={ACTUAL_HEIGHT * 0.1}
          width={ACTUAL_WIDTH * 0.92}
          visible={false}
          shimmerStyle={[globalStyles.borderRd8, globalStyles.mT10]}
        />
      ));

  const renderHeader = () => (
    <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mB8]}>
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          { color: colors['lightTheme'].black },
        ]}
      >
        {Strings.CUSTOMERS}
      </Text>
      {isCTWAEnabled && flatListData.length > 0 && (
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.gap16,
            { marginRight: ACTUAL_WIDTH * 0.15 },
          ]}
        >
          {stats.map((item) => (
            <View key={item.id} style={[globalStyles.flexRowAlCenter]}>
              {item.icon}
              <Text
                style={[
                  globalStyles.ttHovesMedium10,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {item.title}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <View
      style={[
        formattedAttempts.length > 1 && globalStyles.pV12,
        globalStyles.pH16,
        globalStyles.flex1,
      ]}
    >
      {/* Dropdown for attempt selection */}
      {formattedAttempts.length > 1 && (
        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap8]}>
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              { color: colors['lightTheme'].black },
            ]}
          >
            {Strings.PUBLISHED_DATE}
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
                setCampaignCustomers([]);
                setAttemptId(item.value);
              }}
              style={[globalStyles.pH8, { height: 36 }]}
              itemTextStyle={{
                color: colors['lightTheme'].black,
              }}
              selectedTextStyle={{
                color: colors['lightTheme'].jetBlack,
              }}
              activeColor={colors['lightTheme'].snowColor}
              containerStyle={{
                ...globalStyles.borderRd8,
                backgroundColor: colors['lightTheme'].white,
              }}
              placeholder={formattedAttempts?.[0]?.label}
              placeholderStyle={{
                color: colors['lightTheme'].jetBlack,
              }}
            />
          </View>
        </View>
      )}

      {/* Main content area */}
      <View style={[globalStyles.mV16, globalStyles.flex1]}>
        {showLoading ? (
          renderShimmerLoaders()
        ) : flatListData.length > 0 ? (
          <>
            {renderHeader()}
            <FlatList
              data={flatListData}
              renderItem={renderItem}
              keyExtractor={(item) => item.id || item.conversationId}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={
                pageLoading ? (
                  <ActivityIndicator
                    size="small"
                    color={colors['lightTheme'].secondaryBlack}
                  />
                ) : null
              }
              contentContainerStyle={[globalStyles.pB100]}
              onEndReachedThreshold={0.3}
              onEndReached={handleEndReached}
            />
          </>
        ) : (
          <EmptyStateView
            icon={<SVGS.NoCustomerColored />}
            headerText={Strings.NO_CUSTOMERS_FOUND}
          />
        )}
      </View>
    </View>
  );
};
