import { SectionList, View } from 'react-native';
import {
  AllContactsData,
  OrganizedContactsData,
  dispatch,
  getSelectedCustomerIds,
  getWorkspaceId,
  updatedCustomerIds,
  useAppSelector,
  useBulkCustomersUploadMutation,
} from '@zonofi/seller-rtk-store';
import { NextActionButton, Text } from '../common';
import { colors, globalStyles } from '../styles';
import { CustomerItemView } from './customer-item-view';
import { Strings } from '../constants';

interface ContactToCustomerListComponent {
  AllContactsToCustomerData: OrganizedContactsData[];
}

export const ContactToCustomerListComponent: React.FC<
  ContactToCustomerListComponent
> = ({ AllContactsToCustomerData = [] }) => {
  const selectedCustomerIds = useAppSelector(getSelectedCustomerIds);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [bulkCustomersUploadApi, bulkCustomersUploadApiResponse] =
    useBulkCustomersUploadMutation();

  const onCustomerPress = (id: string) => {
    dispatch(updatedCustomerIds(id));
  };

  const onAddingBulkCustomersPress = () => {
    const filteredCustomers = AllContactsToCustomerData.flatMap((section) =>
      section.data
        .filter((item) => selectedCustomerIds.includes(item.id))
        .map((item) => ({
          phone: item.phone,
          customerDetails: item.customerDetails,
        }))
    );

    const payload = {
      sellerWorkspaceId: workspaceId,
      customers: filteredCustomers,
    };

    // bulkCustomersUploadApi(payload);
  };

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
              selectedCustomerIds?.length > 9
                ? Strings.CUSTOMERS
                : Strings.CUSTOMER
            }`}
            onNextActionPress={onAddingBulkCustomersPress}
          />
        </View>
      )}
    </>
  );
};
