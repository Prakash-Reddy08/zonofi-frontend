/* eslint-disable-next-line */
import {
    View,
    StyleSheet,
    ScrollView,
    Text,
    Image,
    TouchableOpacity,
    ActivityIndicator,
  } from 'react-native';
  import React, { useContext, useState } from 'react';
  import { Divider } from 'react-native-paper';
  import {
    colors,
    DetailsItem,
    currencyFormat,
    ThemeContext,
  } from '@zonofi/shared';
  import { Invoice, CustomerInviteResponse } from '@zonofi/seller-rtk-store';
  import InvoiceDetailsSection from './invoiceDetailsSection';
  import moment from 'moment';
  import { Z_SVGS } from '@zonofi/seller-design-system';
  import Icon from 'react-native-easy-icon';
  import { Loaders } from './invoiceDetailsDrawer';
  
  export interface InvoiceDetailsProps {
    invoiceDetails: Invoice;
    paymentData: CustomerInviteResponse;
    handleDownload: (id: string) => void;
    loaders: Loaders;
  }
  
  export const InvoiceDetails: React.FC<InvoiceDetailsProps> = ({}) => {
    return (
        <View>
            
        </View>
    )
  }

