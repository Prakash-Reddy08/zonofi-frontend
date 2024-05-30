import {
  ACTUAL_HEIGHT,
  HeaderWithSub,
  InvoiceInfoCard,
  OrderedProductsListItem,
  Strings,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { QuickLinksStackNavProps } from '../../navigation';
import React from 'react';
import {
  Invoice,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useLazyGetInvoiceDetailsQuery,
} from '@zonofi/seller-rtk-store';

import Icon from 'react-native-easy-icon';
import moment from 'moment';
import { Divider } from 'react-native-paper';
import { padStart } from 'lodash';

export const InvoiceDetailsScreen: React.FC<
  QuickLinksStackNavProps<'InvoiceDetailsScreen'>
> = ({ navigation, route }) => {
  const [fetchInvoiceDetails, invoiceDetailsRes] =
    useLazyGetInvoiceDetailsQuery();

  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const workspaceId = getWorkspaceId(store.getState());
  const [isAccordionOpen, setIsAccordionOpen] = React.useState(false);
  const toggleAccordion = () => {
    setIsAccordionOpen((prev) => !prev);
  };
  React.useEffect(() => {
    const invoiceId = route.params.id;
    if (invoiceId) {
      fetchInvoiceDetails({
        inviteId: invoiceId,
        workspaceId: selectedPrincipal.principalWorkspaceId || workspaceId,
      });
    }
  }, [route.params.id, selectedPrincipal, workspaceId, fetchInvoiceDetails]);

  const invoicedProducts = React.useMemo(
    () => invoiceDetailsRes.data?.lines || [],
    [invoiceDetailsRes]
  );

  return (
    <View style={globalStyles.flex1}>
      <TopHeader
        headerText={Strings.INVOICE_DETAILS}
        subHeaderText={selectedPrincipal?.spaceName || ''}
        onGoBack={() => navigation.goBack()}
      />
      <ScrollView>
        {invoiceDetailsRes.isLoading ? (
          <ActivityIndicator />
        ) : (
          <View
            style={[
              globalStyles.borderRd16,
              globalStyles.m16,

              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            <InvoiceInfoCard item={invoiceDetailsRes.data} />
            <HeaderWithSub
              containerStyle={[
                globalStyles.pH16,
                globalStyles.pB16,
                globalStyles.mTMinus30,
              ]}
              header={Strings.CO_NUMBER}
              sub={invoiceDetailsRes.data?.docNumber}
            />
            {isAccordionOpen && (
              <>
                <Divider style={[globalStyles.divider]} />
                <LRDetailsCard item={invoiceDetailsRes.data} />
              </>
            )}
            <Divider style={[globalStyles.divider]} />
            <TouchableOpacity
              style={[
                globalStyles.flexRowAlCenterJcCenter,
                globalStyles.gap8,
                globalStyles.pH16,
                globalStyles.pV16,
              ]}
              onPress={toggleAccordion}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {isAccordionOpen ? Strings.VIEW_LESS : Strings.VIEW_ALL}
              </Text>
              <Icon
                name={isAccordionOpen ? 'up' : 'down'}
                type="antdesign"
                color={colors['lightTheme'].brandiesBlue}
                size={16}
              />
            </TouchableOpacity>
          </View>
        )}
        <View style={[globalStyles.pH16]}>
          {invoicedProducts.length > 0 && (
            <Text
              style={[
                globalStyles.letterSpaceOneAndtwoTenth,
                globalStyles.pV12,
                globalStyles.ttHovesDemiBold10,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {Strings.X_PRODUCTS_INVOICED.replace(
                'X',
                String(
                  invoiceDetailsRes.data?.lines.length !== 0
                    ? padStart(
                        invoiceDetailsRes.data?.lines?.length?.toString(),
                        2,
                        '0'
                      )
                    : 0
                )
              )}
            </Text>
          )}
          {invoicedProducts.map((item, index) => (
            <OrderedProductsListItem
              code={item.sku}
              gstPercent={0}
              index={index}
              gstPrice={Number(item?.CGSTAmount)}
              orderedAmt={Number(item?.lineTotalWithTax)}
              invoicedAmt={Number(item?.lineTotalWithTax)}
              name={item?.productTitle || '-'}
              pts={Number(item.PTS)}
              qty={item.orderedQuantity}
              invoicedItems={item?.invoicedQuantity}
              lineTax={String(item?.taxApplied)}
              discountedLinePrice={String(item?.ptrDiscAmt || '0')}
              linePrice={String(item?.listPrice)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

interface LRDetailsProps {
  item: Invoice;
}

const LRDetailsCard: React.FC<LRDetailsProps> = ({ item }) => {
  return (
    <View style={[globalStyles.pH16]}>
      <Text
        style={[
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.pV12,
          globalStyles.ttHovesDemiBold10,
          { color: colors['lightTheme'].primaryTextBlack },
        ]}
      >
        {Strings.LR_DETAILS}
      </Text>
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <HeaderWithSub header={Strings.LR_NUMBER} sub={item?.LRNumber} />
        <HeaderWithSub
          header={Strings.LR_Date}
          sub={
            item?.LRDate ? moment(item?.LRDate).format('MMMM DD, YYYY') : '-'
          }
        />
        <HeaderWithSub header={Strings.NO_BOXES} sub={'-'} />
      </View>
      <HeaderWithSub header={Strings.GOODS_RECIEVED_ON} sub={'-'} />
      <HeaderWithSub header={Strings.VEHICLE_DETAILS} sub={'-'} />
    </View>
  );
};
