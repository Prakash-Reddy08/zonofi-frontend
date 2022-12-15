import { Button } from '@zonofi/seller-design-system';
import {
  getAddCustomerData,
  getMobileNumber,
  getWorkspaceId,
  useAddCustomerDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { StyleSheet, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import CustomerAddressDetails from '../customer-address-details/customer-address-details';
import CustomerBusinessDetails from '../customer-business-details/customer-business-details';
import CustomerCompanyDetails from '../customer-company-details/customer-company-details';
import CustomerRepresentativeDetails from '../customer-representative-details/customer-representative-details';

/* eslint-disable-next-line */
export interface AddCustomerProps {}

export const AddCustomer: React.FC<AddCustomerProps> = () => {
  const [post, submitResponse] = useAddCustomerDetailsMutation();
  const mobileNumber = useAppSelector(getMobileNumber);
  const workspaceId = useAppSelector(getWorkspaceId);
  const customerDetails = useAppSelector(getAddCustomerData);
  const addCustomer = () => {
    post({
      phone: `091${mobileNumber}`,
      senderWorkspaceId: workspaceId,
      inviteDetails: customerDetails,
      inviteStatus: 'sent',
    });
    console.warn(submitResponse, 'submitResponse');
  };
  return (
    <View>
      <KeyboardAwareScrollView>
        <CustomerCompanyDetails />
        <CustomerRepresentativeDetails />
        <CustomerBusinessDetails />
        <CustomerAddressDetails />
        <Button
          variant={'gradient'}
          text={'Add Customer'}
          outerStyle={{ marginVertical: hp(3) }}
          onPress={addCustomer}
        />
      </KeyboardAwareScrollView>
    </View>
  );
};

export default AddCustomer;

const styles = StyleSheet.create({});
