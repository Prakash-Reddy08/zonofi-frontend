import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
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
import { isEmpty } from 'lodash';
import { colors, globalStyles } from '../../../styles';
import { Dropdown } from 'react-native-element-dropdown';
import moment from 'moment';
import { ACTUAL_WIDTH } from 'libs/zono-app/src/constants';

interface CampaignCustomerStatsProps {
  campaignId: string;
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
    </View>
  );
};
