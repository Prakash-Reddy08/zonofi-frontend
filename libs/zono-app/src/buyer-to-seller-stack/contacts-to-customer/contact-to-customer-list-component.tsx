import { useEffect } from 'react';
import { SectionList, View } from 'react-native';
import {
  AllContactsData,
  ErrorVariants,
  OrganizedContactsData,
  dispatch,
  getBuyerSelectedIds,
  getWorkspaceId,
  showToast,
  updatedBuyerSelectedIds,
  useAppSelector,
  useBulkCustomersUploadMutation,
} from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../../styles';
import { NextActionButton, Text } from '../../common';
import { CustomerItemView } from './customer-item-view';
import { ZONOAPPROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import { Strings } from '../../locales';
interface ContactToCustomerListComponent {
  AllContactsToCustomerData: OrganizedContactsData[];
}

export const ContactToCustomerListComponent: React.FC<
  ContactToCustomerListComponent
> = ({ AllContactsToCustomerData = [] }) => {
  const navigation = useNavigation();
  const selectedCustomerIds = useAppSelector(getBuyerSelectedIds);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [bulkCustomersUploadApi, bulkCustomersUploadApiResponse] =
    useBulkCustomersUploadMutation();

  const onCustomerPress = (item: AllContactsData) => {
    dispatch(updatedBuyerSelectedIds({ id: item?.id }));
  };

  const onAddingBulkCustomersPress = () => {
    const filteredCustomers = AllContactsToCustomerData.flatMap((section) =>
      section.data
        .filter((item) => selectedCustomerIds.includes(item.id))
        .map((item) => ({
          phone: item.phone,
          senderWorkspaceId: workspaceId,
          customerDetails: {
            ...item.customerDetails,
            email: String(item.customerDetails?.email),
          },
        })),
    );

    const payload = {
      sellerWorkspaceId: workspaceId,
      customers: filteredCustomers,
    };
    bulkCustomersUploadApi(payload);
  };

  useEffect(() => {
    if (
      bulkCustomersUploadApiResponse.isSuccess &&
      bulkCustomersUploadApiResponse.data?.statusCode === 200
    ) {
      dispatch(updatedBuyerSelectedIds(null));
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.BUYER_TO_SELLER_STACK, {
        screen: ZONOAPPROUTES.CREATE_CAMPAIGN_SCREEN,
        params: {
          isNewCampaign: true,
        },
      });
    } else if (bulkCustomersUploadApiResponse.data?.statusCode === 400) {
      dispatch(
        showToast({
          canDisplay: true,
          message: bulkCustomersUploadApiResponse.data.message,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        }),
      );
    }
  }, [bulkCustomersUploadApiResponse]);

  return (
    <>
      <SectionList
        sections={AllContactsToCustomerData}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 10, paddingBottom: 20 }}
        renderSectionHeader={({ section: { title } }) => (
          <Text
            style={[
              globalStyles.ttHovesDemiBold10,
              globalStyles.mL16,
              globalStyles.mT12,
              globalStyles.mB8,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {title}
          </Text>
        )}
        renderItem={({
          item,
          index,
          section,
        }: {
          item: AllContactsData;
          index: number;
          section: OrganizedContactsData;
        }) => {
          const sectionLength = section.data.length;
          return (
            <CustomerItemView
              item={item}
              index={index}
              datalength={sectionLength}
              onCustomerPress={onCustomerPress}
              showSelection
              containerStyle={{ elevation: 2, marginHorizontal: 16 }}
            />
          );
        }}
      />
      {selectedCustomerIds?.length > 0 && (
        <View style={[globalStyles.pB16]}>
          <NextActionButton
            rightActionText={`${Strings.ADD} ${
              selectedCustomerIds?.length > 9
                ? selectedCustomerIds?.length
                : `0${selectedCustomerIds?.length}`
            } ${
              selectedCustomerIds?.length > 1
                ? Strings.CUSTOMERS
                : Strings.CUSTOMER
            }`}
            onNextActionPress={onAddingBulkCustomersPress}
            showLoader={bulkCustomersUploadApiResponse.isLoading}
          />
        </View>
      )}
    </>
  );
};
