import { useCallback, useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import {
  CampaignAudienceData,
  clearSelectedItemIds,
  dispatch,
  ErrorVariants,
  getCampaignAudienceType,
  getSearchKey,
  getSelectedItemsIds,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  showToast,
  updateSelectedItemIds,
  useAppSelector,
  useDeleteCampaignAudienceMutation,
  useLazyGetCampaignAudienceQuery,
  usePublishCampaignMutation,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../../helpers';
import { isEmpty, uniqBy } from 'lodash';
import { Text, TouchableEvent } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { SVGS } from '../../../assets';
import { Strings } from '../../../locales';
import { ActivityIndicator } from 'react-native-paper';
import { CampaignAudienceItem } from '../campiagn-audience-item';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { CampaignCustomerLoader } from '../campiagn-customer-loader';

interface CampaignAudienceViewProps {
  campaignId: string;
}

export const CampaignAudienceView: React.FC<CampaignAudienceViewProps> = ({
  campaignId,
}) => {
  const navigation = useNavigation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;
  const searchKey = useAppSelector(getSearchKey);
  const audienceType = useAppSelector(getCampaignAudienceType);
  const selectedAudienceItems = useAppSelector(getSelectedItemsIds);

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const [fetchCampaignAudience, campaignAudienceResponse] =
    useLazyGetCampaignAudienceQuery();
  const [deleteCampaignAudience, deleteCampaignAudienceResponse] =
    useDeleteCampaignAudienceMutation();
  const [publishCampaignAPI, publishCampaignAPIResponse] =
    usePublishCampaignMutation();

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

  useEffect(() => {
    if (isEmpty(selectedAudienceItems)) {
      setIsSelectedAll(false);
    }
  }, [selectedAudienceItems]);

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
    if (isSelectedAll) {
      setIsSelectedAll(false);
      dispatch(clearSelectedItemIds());
    } else {
      setIsSelectedAll(true);
      const allIds = campaignAudience.map((item) => item.customerId as string);

      allIds.forEach((id) => {
        if (!selectedAudienceItems.includes(id)) {
          dispatch(updateSelectedItemIds(id));
        }
      });
    }
  }, [isSelectedAll, campaignAudience, selectedAudienceItems]);

  const onDeletePress = (
    type: 'single' | 'multi',
    item?: CampaignAudienceData
  ) => {
    let customerIds: string[] = [];
    if (type === 'single') {
      if (item?.customerId) {
        setDeleteAudienceId(item.customerId);
        customerIds = [item.customerId];
      }
    } else if (type === 'multi') {
      customerIds = selectedAudienceItems.map(String);
    }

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
      dispatch(clearSelectedItemIds());
      fetchCampaignAudienceApi();
    } else if (deleteCampaignAudienceResponse.isError) {
      setDeleteAudienceId('');
    }
  }, [deleteCampaignAudienceResponse]);

  const onResendPress = () => {
    publishCampaignAPI({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      body: {
        campaignId: campaignId,
        customerIds: selectedAudienceItems.map(String),
        sendAll: true,
      },
    });
  };

  useEffect(() => {
    if (
      publishCampaignAPIResponse.isSuccess &&
      publishCampaignAPIResponse.data
    ) {
      dispatch(
        showToast({
          message: `You have successfully published campaign`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      navigation.goBack();
    }
  }, [publishCampaignAPIResponse]);

  return (
    <View style={[globalStyles.flex1]}>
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
          globalStyles.borderRd12,
          { backgroundColor: colors['lightTheme'].white },
          !(pageNo === 1 && config.loading) && [
            globalStyles.pL20,
            globalStyles.pR16,
            globalStyles.pV20,
          ],
        ]}
      >
        {pageNo === 1 && config.loading ? (
          <CampaignCustomerLoader
            containerStyle={{ ...globalStyles.borderRdTop12 }}
          />
        ) : (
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
                  onDeletePress={() => onDeletePress('single', item)}
                  deleteLoading={deleteAudienceId === item?.customerId}
                  isSelectedAll={isSelectedAll}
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
        )}
      </View>

      {selectedAudienceItems.length > 0 && (
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posBottom0,
            globalStyles.posLeft0,
            globalStyles.posRight0,
            globalStyles.pH12,
            globalStyles.pV8,
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.gap10,
            { backgroundColor: colors['lightTheme'].white, elevation: 10 },
          ]}
        >
          <TouchableEvent
            onPress={() => onDeletePress('multi')}
            style={[
              deleteCampaignAudienceResponse.isLoading
                ? globalStyles.pV14
                : globalStyles.pV10,
              globalStyles.borderRd12,
              globalStyles.borderWidth2,
              globalStyles.flexRowAlCenterJcCenter,
              {
                borderColor: colors['lightTheme'].red70Opacity,
                width: '48%',
              },
            ]}
          >
            {deleteCampaignAudienceResponse.isLoading ? (
              <ActivityIndicator
                size={20}
                color={colors['lightTheme'].red70Opacity}
              />
            ) : (
              <>
                <SVGS.RemoveThread />
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    { color: colors['lightTheme'].red70Opacity },
                  ]}
                >
                  {Strings.REMOVE}
                </Text>
              </>
            )}
          </TouchableEvent>

          <TouchableEvent
            onPress={onResendPress}
            style={[
              globalStyles.pV16,
              globalStyles.borderRd12,
              globalStyles.flexRowAlCenterJcCenter,
              globalStyles.width45per,
              globalStyles.gap4,
              {
                backgroundColor: colors['lightTheme'].black,
                width: '48%',
              },
            ]}
          >
            {publishCampaignAPIResponse.isSuccess ? (
              <ActivityIndicator size={20} color={colors['lightTheme'].white} />
            ) : (
              <>
                <SVGS.Resend />
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    { color: colors['lightTheme'].white },
                  ]}
                >
                  {'Resend'}
                </Text>
              </>
            )}
          </TouchableEvent>
        </View>
      )}
    </View>
  );
};
