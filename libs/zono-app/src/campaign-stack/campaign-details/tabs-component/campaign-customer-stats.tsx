import React from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { Text } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { Dropdown } from 'react-native-element-dropdown';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../../constants';
import { CampaignCustomersStatsItem } from '../campaign-customers-stats-item';
import { Strings } from '../../../locales';
import { useCampaignCustomersStats } from '../../campiagn-hooks';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

interface CampaignCustomerStatsProps {
  campaignId: string;
}

const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const CampaignCustomersStats: React.FC<CampaignCustomerStatsProps> = ({
  campaignId,
}) => {
  const {
    campaignCustomers,
    formattedAttempts,
    attemptId,
    setAttemptId,
    resetPageNo,
    handleEndReached,
    setCampaignCustomers,
    loading,
    pageLoading,
  } = useCampaignCustomersStats(campaignId);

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
              setCampaignCustomers([]);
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

      <View style={[globalStyles.pH16, globalStyles.mV16]}>
        {loading ? (
          Array(6)
            .fill(0)
            .map((_, index) => (
              <ShimmerView
                key={index}
                height={ACTUAL_HEIGHT * 0.1}
                width={ACTUAL_WIDTH * 0.88}
                visible={false}
                shimmerStyle={[globalStyles.borderRd8, globalStyles.mT10]}
              />
            ))
        ) : (
          <>
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.mB12,
                { color: colors['lightTheme'].black },
              ]}
            >
              {Strings.CUSTOMERS}
            </Text>
            <FlatList
              data={campaignCustomers}
              renderItem={({ item }) => (
                <CampaignCustomersStatsItem customer={item} />
              )}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={
                pageLoading ? (
                  <ActivityIndicator
                    size={'small'}
                    color={colors['lightTheme'].secondaryBlack}
                  />
                ) : null
              }
              contentContainerStyle={{
                paddingBottom: campaignCustomers.length > 10 ? 160 : 0,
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
