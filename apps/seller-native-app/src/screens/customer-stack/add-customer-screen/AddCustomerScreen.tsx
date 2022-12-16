import { CustomerStackNavProps } from '../../../navigation';
import React from 'react';
import { Button, GradientView } from '@zonofi/shared';
import { AddCustomer } from '@zonofi/seller-customer-stack';
import { StyleSheet } from 'react-native';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
export const AddCustomerScreen: React.FC<
  CustomerStackNavProps<'AddCustomerScreen'>
> = ({ navigation }) => {
  const navigateToCustomerProfileScreen = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.CUSTOMER_PROFILE_SCREEN);
  };
  return (
    <GradientView>
      <AddCustomer navigation={navigateToCustomerProfileScreen} />
    </GradientView>
  );
};

const styles = StyleSheet.create({});
