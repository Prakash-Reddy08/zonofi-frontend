import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import {
  Invoice,
  dispatch,
  getAllSelectedItems,
  updateAllSelectedItem,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { InvoiceInfoCard } from '../../quick-links-stack';
import { upperCase } from 'lodash';
import { Strings } from '../../locales';

interface InvoiceSelectionSectionProps {
  onPress: () => void;
}

export const InvoiceSelectionSection: React.FC<InvoiceSelectionSectionProps> =
  React.memo(({ onPress }) => {
    const allSelectedInvoiceItems: Invoice[] =
      useAppSelector(getAllSelectedItems);

    return (
      <View style={[globalStyles.mT24]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {upperCase(Strings.SELECT_INVOICES)}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.mT4,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {Strings.LINK_PAYMENT_TO_INVOICES}
        </Text>

        <TouchableOpacity
          activeOpacity={0.7}
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.p16,
            globalStyles.borderRd12,
            globalStyles.mT20,
            { backgroundColor: colors['lightTheme'].white },
          ]}
          onPress={onPress}
        >
          <View style={[globalStyles.flexRowAlCenterJcCenter]}>
            <SVGS.InvoicesBlack />
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                globalStyles.mL8,
                { color: colors['lightTheme'].black },
              ]}
            >
              {Strings.SELECT_INVOICES}
            </Text>
          </View>

          <SVGS.ArrowForwardBlack />
        </TouchableOpacity>
        {allSelectedInvoiceItems?.map((item, index) => (
          <InvoiceInfoCard
            key={`${item?.id}-${index}`}
            item={item}
            onPaymentInvoicePress={() => {}}
            needDelete
            onDeletePress={(item: Invoice) => {
              dispatch(updateAllSelectedItem(item));
            }}
          />
        ))}
      </View>
    );
  });
