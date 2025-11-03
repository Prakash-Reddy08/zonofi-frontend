import { ReactNode } from 'react';
import { FlatList, StyleProp, View, ViewStyle } from 'react-native';
import {
  CampaignAudienceType,
  getSelectedItemsIds,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { EmptyStateView, Text, TouchableEvent } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { SVGS } from '../../../assets';
import { Strings } from '../../../locales';
import { ActivityIndicator } from 'react-native-paper';
import { CampaignAudienceItem } from '../campiagn-audience-item';
import { CampaignCustomerLoader } from '../campiagn-customer-loader';
import { useCampaignAudience } from '../../campiagn-hooks';
import { AddCampaignCustomerModal } from '../add-campaign-customer-modal';

interface CampaignAudienceViewProps {
  campaignId: string;
}

interface ActionButtonsProps {
  loader: boolean;
  icon: ReactNode;
  title: string;
  onPress: () => void;
  titleColor?: string;
  viewStyle?: StyleProp<ViewStyle>[];
}

const ActionButtons = ({
  loader,
  icon,
  title,
  onPress,
  titleColor = colors['lightTheme'].white,
  viewStyle = [],
}: ActionButtonsProps) => {
  return (
    <TouchableEvent
      style={[
        globalStyles.borderRd12,
        globalStyles.flexRowAlCenterJcCenter,
        ...viewStyle,
        { width: '48%' },
      ]}
      onPress={onPress}
    >
      {loader ? (
        <ActivityIndicator size={20} color={titleColor} />
      ) : (
        <>
          {icon}
          <Text style={[globalStyles.ttHovesMedium16, { color: titleColor }]}>
            {title}
          </Text>
        </>
      )}
    </TouchableEvent>
  );
};

export const CampaignAudienceView: React.FC<CampaignAudienceViewProps> = ({
  campaignId,
}) => {
  const selectedAudienceItems = useAppSelector(getSelectedItemsIds);

  const {
    audienceType,
    campaignAudience,
    isSelectedAll,
    deleteAudienceId,
    onAudiencePress,
    onSelectAllPress,
    onDeletePress,
    onResendPress,
    handleEndReached,
    onClearAllPress,
    isLoading,
    pageLoading,
    deleteLoader,
    publishLoader,
    addCustomerLoader,
    onAddCampaignCustomer,
    localSelectedCustomerIds,
    setLocalSelectedCustomerIds,
    onAddCustomerPress,
    handleCustomerPress,
    handleModalClose,
    addCustomerModalRef,
    totalCount,
  } = useCampaignAudience(campaignId);

  return (
    <>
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
            {audienceType === CampaignAudienceType.CUSTOMER
              ? Strings.LATEST_CUSTOMER_WISE_SUMMARY
              : `${totalCount} ${Strings.SEGMENTS}`}
          </Text>

          {audienceType === CampaignAudienceType.CUSTOMER && (
            <TouchableEvent onPress={onAddCustomerPress}>
              <SVGS.AddBlackBackground />
            </TouchableEvent>
          )}
        </View>

        <View
          style={[
            globalStyles.mH10,
            globalStyles.borderRd12,
            { backgroundColor: colors['lightTheme'].white },
            !isLoading && [
              globalStyles.pL20,
              globalStyles.pR16,
              globalStyles.pV20,
            ],
          ]}
        >
          {isLoading ? (
            <CampaignCustomerLoader
              containerStyle={{ ...globalStyles.borderRdTop12 }}
            />
          ) : (
            <View>
              {campaignAudience.length > 0 && (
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
                        {audienceType === CampaignAudienceType.CUSTOMER
                          ? Strings.SELECT_ALL
                          : Strings.SEGMENT_NAME}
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
                      <TouchableEvent onPress={onClearAllPress}>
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
              )}
              <FlatList
                data={campaignAudience}
                renderItem={({ item }) => (
                  <CampaignAudienceItem
                    audience={item}
                    onAudiencePress={onAudiencePress}
                    onDeletePress={() => onDeletePress('single', item)}
                    deleteLoading={deleteAudienceId === item?.customerId}
                    isSelectedAll={isSelectedAll}
                    campaignAudienceType={audienceType}
                  />
                )}
                keyExtractor={(item) => item.id.toString()}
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
                  paddingBottom: campaignAudience.length > 12 ? 160 : 0,
                }}
                onEndReachedThreshold={0.3}
                onEndReached={handleEndReached}
                ListEmptyComponent={() => (
                  <EmptyStateView
                    headerText={
                      audienceType === CampaignAudienceType.CUSTOMER
                        ? Strings.NO_CUSTOMERS_FOUND
                        : Strings.NO_SEGMENT
                    }
                    icon={<SVGS.NoCustomerColored />}
                  />
                )}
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
            <ActionButtons
              title={Strings.REMOVE}
              loader={deleteLoader}
              icon={<SVGS.RemoveThread />}
              onPress={() => onDeletePress('multi')}
              titleColor={colors['lightTheme'].red70Opacity}
              viewStyle={[
                deleteLoader ? globalStyles.pV14 : globalStyles.pV10,
                globalStyles.borderWidth2,
                { borderColor: colors['lightTheme'].red70Opacity },
              ]}
            />

            <ActionButtons
              title={Strings.RESEND}
              loader={publishLoader}
              icon={<SVGS.Resend />}
              onPress={onResendPress}
              viewStyle={[
                globalStyles.pV16,
                globalStyles.gap4,
                { backgroundColor: colors['lightTheme'].black },
              ]}
            />
          </View>
        )}
      </View>

      <AddCampaignCustomerModal
        ref={addCustomerModalRef}
        closeModal={handleModalClose}
        onAddCampaignCustomer={onAddCampaignCustomer}
        showLoader={addCustomerLoader}
        selectedCustomerIds={localSelectedCustomerIds}
        onCustomerPress={(item) => handleCustomerPress(item?.id)}
        onClearAllPress={() => setLocalSelectedCustomerIds([])}
      />
    </>
  );
};
