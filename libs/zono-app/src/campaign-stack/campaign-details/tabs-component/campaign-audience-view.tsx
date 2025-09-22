import { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import {
  CampaignAudienceData,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCampaignAudienceQuery,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../../helpers';
import { isEmpty, uniqBy } from 'lodash';
import { Text, TouchableEvent } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { SVGS } from '../../../assets';
import { Strings } from '../../../locales';
import { ActivityIndicator } from 'react-native-paper';
import { CampaignAudienceItem } from '../campiagn-audience-item';

interface CampaignAudienceViewProps {
  campaignId: string;
}

export const CampaignAudienceView: React.FC<CampaignAudienceViewProps> = ({
  campaignId,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;
  const searchKey = useAppSelector(getSearchKey);

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const [fetchCampaignAudience, campaignAudienceResponse] =
    useLazyGetCampaignAudienceQuery();

  const [campaignAudience, setCampaignAudience] = useState<
    CampaignAudienceData[]
  >([]);

  useEffect(() => {
    resetPageNo();
    setCampaignAudience([]);
  }, [searchKey]);

  useEffect(() => {
    if (!campaignId) return;

    fetchCampaignAudience({
      id: campaignId,
      ...(searchKey ? { searchKey } : {}),
      workspaceId: workspaceId,
      pageNo,
      pageSize: 20,
      sellerWorkspaceId: sellerWorkspaceId,
    });
  }, [pageNo, searchKey, campaignId]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      campaignAudienceResponse.isSuccess &&
      campaignAudienceResponse.data.data?.data
    ) {
      const audienceData = campaignAudienceResponse.data.data?.data;

      setCampaignAudience((prev) => {
        if (pageNo === 1) return audienceData;
        return uniqBy([...prev, ...audienceData], 'id');
      });
    }
  }, [campaignAudienceResponse, pageNo, config]);

  useEffect(() => {
    paginate(
      campaignAudienceResponse,
      campaignAudienceResponse?.data?.data?.data,
      () => {}
    );
  }, [campaignAudienceResponse]);

  const handleEndReached = () => {
    const audienceData = campaignAudienceResponse?.data?.data;
    if (
      audienceData &&
      !isEmpty(audienceData?.data) &&
      pageNo < audienceData.totalPages
    ) {
      nextPage();
    }
  };

  return (
    <View>
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pV12,
          globalStyles.pH16,
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].black },
          ]}
        >
          {'Latest Customer Wise Summary'}
        </Text>

        <TouchableEvent onPress={() => {}}>
          <SVGS.AddBlackBackground />
        </TouchableEvent>
      </View>

      <View
        style={[
          globalStyles.mH8,
          globalStyles.pL20,
          globalStyles.pR16,
          globalStyles.pV20,
          globalStyles.borderRd12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View>
          <TouchableEvent style={[globalStyles.flexRowAlCenter]}>
            <SVGS.SquareUnselected />

            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.mL16,
                { color: colors['lightTheme'].black },
              ]}
            >
              {Strings.SELECT_ALL}
            </Text>
          </TouchableEvent>

          <FlatList
            data={campaignAudience}
            renderItem={({ item }) => (
              <CampaignAudienceItem
                audience={item}
                onAudiencePress={() => {}}
              />
            )}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            ListFooterComponent={
              pageNo !== 1 && config.paginatedLoading ? (
                <ActivityIndicator
                  size={'small'}
                  color={colors['lightTheme'].secondaryBlack}
                />
              ) : null
            }
            contentContainerStyle={{
              paddingBottom: campaignAudience.length > 10 ? 160 : 0,
            }}
            onEndReachedThreshold={0.3}
            onEndReached={handleEndReached}
          />
        </View>
      </View>
    </View>
  );
};
