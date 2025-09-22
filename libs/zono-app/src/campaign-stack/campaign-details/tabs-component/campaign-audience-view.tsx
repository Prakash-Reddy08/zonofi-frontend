import { useCallback, useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import {
  CampaignAudienceData,
  clearSelectedItemIds,
  dispatch,
  ErrorVariants,
  getCampaignAudienceType,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  showToast,
  updateSelectedItemIds,
  useAppSelector,
  useDeleteCampaignAudienceMutation,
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
import { useFocusEffect } from '@react-navigation/native';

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
  const audienceType = useAppSelector(getCampaignAudienceType);

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const [fetchCampaignAudience, campaignAudienceResponse] =
    useLazyGetCampaignAudienceQuery();
  const [deleteCampaignAudience, deleteCampaignAudienceResponse] =
    useDeleteCampaignAudienceMutation();

  const [campaignAudience, setCampaignAudience] = useState<
    CampaignAudienceData[]
  >([]);
  const [isSelectedAll, setIsSelectedAll] = useState(false);
  const [deleteAudienceId, setDeleteAudienceId] = useState<string>('');

  useEffect(() => {
    resetPageNo();
    setCampaignAudience([]);
  }, [searchKey]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearSelectedItemIds());
      };
    }, [])
  );

  const fetchCampaignAudienceApi = () => {
    fetchCampaignAudience({
      id: campaignId,
      ...(searchKey ? { searchKey } : {}),
      workspaceId: workspaceId,
      pageNo,
      pageSize: 20,
      sellerWorkspaceId: sellerWorkspaceId,
    });
  };

  useEffect(() => {
    if (!campaignId) return;

    fetchCampaignAudienceApi();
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

  const onAudiencePress = (item: CampaignAudienceData) => {
    dispatch(updateSelectedItemIds(item.customerId as string));
  };

  const onSelectAllPress = useCallback(() => {
    setIsSelectedAll((prev) => !prev);

    campaignAudience.forEach((item) => {
      dispatch(updateSelectedItemIds(item.id));
    });
  }, [campaignAudience]);

  const onDeletePress = (item: CampaignAudienceData) => {
    setDeleteAudienceId(item.customerId as string);
    const customerIds = [item.customerId];

    deleteCampaignAudience({
      campaignId,
      workspaceId: workspaceId,
      body: {
        audienceType: audienceType === 'Customers' ? 'static' : 'dynamic',
        ...(audienceType === 'Customers' ? { customerIds } : {}),
      },
    });
  };

  useEffect(() => {
    if (
      deleteCampaignAudienceResponse.isSuccess &&
      deleteCampaignAudienceResponse.data
    ) {
      setDeleteAudienceId('');
      dispatch(
        showToast({
          message: `${audienceType} Removed Successfully`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      fetchCampaignAudienceApi();
    } else if (deleteCampaignAudienceResponse.isError) {
      setDeleteAudienceId('');
    }
  }, [deleteCampaignAudienceResponse]);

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
          <View
            style={[
              isSelectedAll && globalStyles.flexRowAlCenter,
              globalStyles.mB6,
            ]}
          >
            <TouchableEvent
              style={[globalStyles.flexRowAlCenter]}
              onPress={onSelectAllPress}
            >
              {isSelectedAll ? (
                <SVGS.SelectedMinusBox />
              ) : (
                <SVGS.SquareUnselected />
              )}

              {!isSelectedAll && (
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    globalStyles.mL16,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {Strings.SELECT_ALL}
                </Text>
              )}
            </TouchableEvent>
            {isSelectedAll && (
              <View
                style={[
                  globalStyles.flexRowAlCenter,
                  globalStyles.mL16,
                  globalStyles.gap4,
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].black },
                  ]}
                >{`${campaignAudience.length} ${Strings.SELECTED_U} ${Strings.DOT_SEPERATOR_M}`}</Text>
                <TouchableEvent
                  onPress={() => {
                    setIsSelectedAll(false);
                    dispatch(clearSelectedItemIds());
                  }}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesMedium14,
                      { color: colors['lightTheme'].red70Opacity },
                    ]}
                  >
                    {Strings.CLEAR_ALL}
                  </Text>
                </TouchableEvent>
              </View>
            )}
          </View>
          <FlatList
            data={campaignAudience}
            renderItem={({ item }) => (
              <CampaignAudienceItem
                audience={item}
                onAudiencePress={onAudiencePress}
                onDeletePress={onDeletePress}
                deleteLoading={deleteAudienceId === item?.customerId}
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
