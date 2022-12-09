import { CustomerStackNavProps } from '../../../navigation';
import React from 'react';
import { Button, GradientView } from '@zonofi/shared';
import { AddCustomer } from '@zonofi/seller-customer-stack';
import { StyleSheet } from 'react-native';
export const AddCustomerScreen: React.FC<
  CustomerStackNavProps<'AddCustomerScreen'>
> = ({ navigation }) => {
  return (
    <GradientView>
      <AddCustomer />
    </GradientView>
  );
};

const styles = StyleSheet.create({});
