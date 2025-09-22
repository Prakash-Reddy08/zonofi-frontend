import React from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { Text } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { Dropdown } from 'react-native-element-dropdown';
import { ACTUAL_WIDTH } from '../../../constants';
import { CampaignCustomersStatsItem } from '../campaign-customers-stats-item';
import { Strings } from '../../../locales';
import { SVGS } from '../../../assets';
import { CampaignCustomerLoader } from '../campiagn-customer-loader';
import { StatsListHeader } from '../stats-list-header';
import { useCampaignCustomersStats } from '../../campiagn-hooks';
interface CampaignCustomerStatsProps {
  campaignId: string;
}

const statsHeader = [
  { key: 0, icon: <SVGS.BlueTick />, label: Strings.SEEN },
  { key: 1, icon: <SVGS.ImpressionBlue />, label: Strings.IMPRESSION },
  { key: 2, icon: <SVGS.EngagedPurple />, label: Strings.ENGAGED },
  { key: 3, icon: <SVGS.OrderedGreen />, label: Strings.ORDERED },
];

export const CampaignCustomersStats: React.FC<CampaignCustomerStatsProps> = ({
  campaignId,
}) => {
  const {
    headerScrollRef,
    rowScrollRefs,
    campaignCustomers,
    formattedAttempts,
    attemptId,
    setAttemptId,
    syncScroll,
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
        {loading ? (
          <CampaignCustomerLoader
            length={8}
            containerStyle={{ ...globalStyles.borderRdTop12 }}
          />
        ) : (
          <>
            {/* Stats header */}
            <StatsListHeader
              ref={headerScrollRef}
              statsHeader={statsHeader}
              onScroll={(x) => syncScroll(x, 'header')}
            />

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
                pageLoading ? (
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
