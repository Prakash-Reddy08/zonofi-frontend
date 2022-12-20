import { Button } from '@zonofi/seller-design-system';
import {
  getAddCustomerData,
  getMobileNumber,
  getWorkspaceId,
  showToast,
  updateAddCustomerData,
  useAddCustomerDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { ErrorVariants, useAppSelector } from '@zonofi/seller-utilities';
import { navigationRef } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import CustomerAddressDetails from '../customer-address-details/customer-address-details';
import CustomerBusinessDetails from '../customer-business-details/customer-business-details';
import CustomerCompanyDetails from '../customer-company-details/customer-company-details';
import CustomerRepresentativeDetails from '../customer-representative-details/customer-representative-details';

/* eslint-disable-next-line */
export interface AddCustomerProps {
  navigation: () => void;
}

export const AddCustomer: React.FC<AddCustomerProps> = ({ navigation }) => {
  const [post, submitResponse] = useAddCustomerDetailsMutation();
  const mobileNumber = useAppSelector(getMobileNumber);
  const workspaceId = useAppSelector(getWorkspaceId);
  const customerDetails = useAppSelector(getAddCustomerData);
  console.warn(customerDetails);
  const dispatch = useDispatch();
  const addCustomer = () => {
    post({
      phone: `091${mobileNumber}`,
      senderWorkspaceId: workspaceId,
      inviteDetails: customerDetails,
      inviteStatus: 'sent',
    });
  };

  useEffect(() => {
    if (submitResponse?.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Customer Added Successfully',
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
      navigation();
      dispatch(
        updateAddCustomerData({
          name: '',
          gstin: '',
          businessPAN: '',
          distributorCode: '',
          companyName: '',
          physicalAddress: {
            address1: '',
            address2: '',
          },
          postalCode: '',
          stateId: '',
          countryId: '',
          cityName: '',
        })
      );
    } else if (submitResponse?.isError) {
      if (_.isEmpty(customerDetails?.companyName) || _.isEmpty(mobileNumber)) {
        dispatch(
          showToast({
            canDisplay: true,
            //@ts-ignore
            message: 'Company or Trade Name and Mobile Number are mandatory',
            responseStatus: 'ERROR',
            type: ErrorVariants.DANGER,
          })
        );
      } else {
        dispatch(
          showToast({
            canDisplay: true,
            //@ts-ignore
            message: submitResponse?.error?.data?.message,
            responseStatus: 'ERROR',
            type: ErrorVariants.DANGER,
          })
        );
      }
    }
  }, [submitResponse]);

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
