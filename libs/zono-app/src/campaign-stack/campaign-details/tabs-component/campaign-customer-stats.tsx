import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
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
import { Avatar, Text } from '../../../common';
import { isEmpty, uniqBy } from 'lodash';
import { colors, globalStyles } from '../../../styles';
import { Dropdown } from 'react-native-element-dropdown';
import moment from 'moment';
import { ACTUAL_WIDTH } from 'libs/zono-app/src/constants';
import { Strings } from 'libs/zono-app/src/locales';

interface CampaignCustomerStatsProps {
  campaignId: string;
}

interface CampaignCustomer {
  id: string;
  customerInfo: {
    name: string;
    firmName: string;
    code: string;
  };
  sent: boolean;
  impression: boolean;
  engaged: boolean;
  ordered: boolean;
}

export const CampaignCustomersStats: React.FC<CampaignCustomerStatsProps> = ({
  campaignId,
}) => {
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
    CampaignCustomer[]
  >([]);

  useEffect(() => {
    resetPageNo();
  }, [searchKey]);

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

      const mappedCustomers = customers.map((cust: any) => ({
        id: cust.id,
        customerInfo: {
          name: cust?.firstName,
          firmName: cust?.firmName,
          code: cust?.customerCode,
        },
        sent: !!cust.stats?.MESSAGE_SENT,
        impression: !!cust.stats?.MESSAGE_SEEN,
        engaged: !!cust.stats?.engaged,
        ordered: !!cust.stats?.orderedCount,
      }));

      setCampaignCustomers((prev) =>
        uniqBy([...prev, ...mappedCustomers], 'id')
      );
    }
  }, [campaignAttemptResponse, pageNo, config]);

  useEffect(() => {
    paginate(
      campaignAttemptResponse,
      campaignAttemptResponse?.data?.data,
      () => {}
    );
  }, [campaignAttemptResponse]);

  const handleEndReached = () => {
    if (!isEmpty(campaignAttemptResponse?.data?.data)) {
      nextPage();
    }
  };

  const CampaignCustomersStatsItem: React.FC<{
    customer: CampaignCustomer;
  }> = ({ customer }) => {
    console.log('customer', customer);

    return (
      <View>
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.gap8,
            globalStyles.mB16,
          ]}
        >
          <Avatar
            id={customer.id}
            title={customer.customerInfo.name}
            styles={{ marginHorizontal: 0 }}
            size={32}
            labelStyles={{ fontSize: 12 }}
          />

          {/* Text container */}
          <View
            style={{
              flex: 1,
              maxWidth: ACTUAL_WIDTH * 0.45,
            }}
          >
            <Text
              style={[
                globalStyles.ttHovesRegular14,
                { color: colors['lightTheme'].phantomBlack },
              ]}
              numberOfLines={1}
            >
              {customer.customerInfo.name}
            </Text>

            <View
              style={[globalStyles.flexRowAlCenter, globalStyles.flexShrink1]}
            >
              <Text
                style={[
                  globalStyles.ttHovesRegular12,
                  globalStyles.flexShrink1,
                  { color: colors['lightTheme'].dimGray },
                ]}
                numberOfLines={1}
              >
                {customer.customerInfo.firmName}
              </Text>

              {customer.customerInfo.code && (
                <Text
                  style={[
                    globalStyles.ttHovesRegular12,
                    globalStyles.flexShrink1,
                    { color: colors['lightTheme'].dimGray },
                  ]}
                  numberOfLines={1}
                >
                  {` ${Strings.DOT_SEPERATOR_M} ${customer.customerInfo.code}`}
                </Text>
              )}
            </View>
          </View>
        </View>
      </View>
    );
  };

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
          {'Published Date'}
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
            onChange={(item) => setAttemptId(item.value)}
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
              borderRadius: 8,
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
        <FlatList
          data={campaignCustomers}
          renderItem={({ item }) => (
            <CampaignCustomersStatsItem customer={item} />
          )}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            pageNo !== 1 && config.paginatedLoading ? (
              <ActivityIndicator
                size={'small'}
                color={colors['lightTheme'].secondaryBlack}
              />
            ) : null
          }
          contentContainerStyle={{ ...globalStyles.pB40 }}
        />
      </View>
    </View>
  );
};
