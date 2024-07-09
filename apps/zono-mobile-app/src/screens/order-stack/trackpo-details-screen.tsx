import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { OrderStackNavProps } from '../../navigation';
import {
  AppliedFilters,
  HeaderWithSub,
  IconButtonGroup,
  InvoiceLedgerAccordion,
  OrderDetailsModalGroup,
  OrderDetailsModalGroupRefObject,
  OrderLedgerDetails,
  OrderVariants,
  OrderedProductsListItem,
  PoLinesList,
  Strings,
  Toast,
  colors,
  globalStyles,
  titleTruncate,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import React, { useCallback, useEffect } from 'react';
import {
  ListInputItemOptions,
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  getSelectedPrincipalAccount,
  updateSearchKey,
  useAppSelector,
  useGetTrackPODetailsMutation,
  getSelectedFilterIds,
  hideToast,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useFocusEffect } from '@react-navigation/native';
import _ from 'lodash';

export const TrackPODetailsScreen: React.FC<
  OrderStackNavProps<'TrackPODetailsScreen'>
> = ({ route }) => {
  const poFileId = route?.params?.id;
  const [fetch, response] = useGetTrackPODetailsMutation();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const orderDetailsModalGroupRef =
    React.useRef<OrderDetailsModalGroupRefObject>();

  const showInvoiceDownloadModal = React.useCallback(() => {
    orderDetailsModalGroupRef?.current?.showDownloadModal();
  }, []);

  const showSearchModal = React.useCallback(() => {
    orderDetailsModalGroupRef?.current?.showSearchModal();
  }, []);

  const showFilterModal = React.useCallback(() => {
    orderDetailsModalGroupRef?.current?.showFilterModal();
  }, []);

  const workspaceId = selectedPrincipal?.principalWorkspaceId;

  useEffect(() => {
    if (workspaceId && poFileId) {
      fetch({
        workspaceId,
        body: {
          pofileId: poFileId,
          includeInvoice: true,
          includePromotion: true,
          includeTax: true,
          filter: {
            divisionIds: getSelectedFilterIds(
              appliedFilters,
              ListInputItemOptions.divisions
            ),
            status: getSelectedFilterIds(
              appliedFilters,
              ListInputItemOptions.orderStatus
            ),
            scheme:
              getSelectedFilterIds(
                appliedFilters,
                ListInputItemOptions.scheme
              )?.[0] ?? '',
            invoice:
              getSelectedFilterIds(
                appliedFilters,
                ListInputItemOptions.invoice
              )?.[0] ?? '',
          },
          sortBy: 'sequence',
          sortDirection: 'ASC',
        },
        dispatchFilters: Object.keys(appliedFilters)?.length === 0,
      });
    }
  }, [workspaceId, poFileId, appliedFilters]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
        dispatch(updateSearchKey(''));
      };
    }, [])
  );

  return (
    <View style={[globalStyles.flex1]}>
      <AppliedFilters
        openFilters={() => {
          showFilterModal();
        }}
      />
      <ScrollView
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].brightGray },
        ]}
      >
        <View
          style={[
            globalStyles.borderRd8,
            globalStyles.mH12,
            globalStyles.pV16,
            globalStyles.pH12,
            globalStyles.mV12,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <View style={[globalStyles.flexRowAlFlexStart]}>
            <View style={[globalStyles.flex1]}>
              <HeaderWithSub
                header={Strings.ORDER_DATE_X.replace(
                  'X',
                  response?.data?.uploadedDate
                    ? moment(response?.data?.uploadedDate).format('DD/MM/YYYY')
                    : '-'
                )}
                sub={response?.data?.poNumber || '-'}
                subColor={colors['lightTheme'].crayolaBlue}
                subFontStyle={globalStyles.poppinSemiBold16}
              />
              <View style={[globalStyles.flexRowAlCenter, globalStyles.mT4]}>
                <Text
                  style={[
                    globalStyles.poppinMedium10,
                    { color: colors['lightTheme'].grey },
                  ]}
                >
                  {Strings.ORDER_BY}
                </Text>

                <TouchableOpacity
                  style={[globalStyles.flexRowAlCenter, globalStyles.mL4]}
                >
                  <Text
                    style={[
                      globalStyles.poppinSemiBold10,
                      { color: colors['lightTheme'].brandiesBlue },
                    ]}
                  >
                    {titleTruncate(response?.data?.userName || '-', 17)}
                  </Text>
                  <Icon
                    name="right"
                    type="antdesign"
                    size={10}
                    color={colors['lightTheme'].brandiesBlue}
                    style={globalStyles.mL2}
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={[globalStyles.flex1]}>
              <HeaderWithSub
                header={Strings.SKU_COUNT}
                sub={response?.data?.skuCount}
                subFontStyle={globalStyles.poppinMedium16}
              />
            </View>
          </View>
          <Divider
            style={[globalStyles.divider, globalStyles.mT20, globalStyles.mB20]}
          />
          <OrderLedgerDetails
            legderData={{
              totalOrderValue:
                Number(response?.data?.totalWithTax) -
                Number(response?.data?.tax) +
                Number(response?.data?.discount),
              schemeSavings: Number(response?.data?.discount),
              grossOrderValue:
                Number(response?.data?.totalWithTax) -
                Number(response?.data?.tax),
              netOrderValue: Number(response?.data?.totalWithTax),
              tax: Number(response?.data?.tax),
              skuCount: Number(response.data?.skuCount),
            }}
          />
          <InvoiceLedgerAccordion
            legderData={{
              totalOrderValue:
                Number(response?.data?.invoiceSummary?.totalAmount) +
                Number(response?.data?.invoiceSummary?.discount),
              schemeSavings: Number(response?.data?.invoiceSummary?.discount),
              grossOrderValue: Number(
                response?.data?.invoiceSummary?.totalAmount
              ),
              netOrderValue:
                Number(response?.data?.invoiceSummary?.totalAmount) +
                Number(response?.data?.invoiceSummary?.taxAmount),
              tax: Number(response?.data?.invoiceSummary?.taxAmount),
            }}
            source={response?.data?.importSource}
          />
        </View>
        <IconButtonGroup
          onSecondItemPress={showInvoiceDownloadModal}
          firstItemDisabled={true}
          type={
            response?.data?.invoiceSummary?.invoices?.length > 0
              ? OrderVariants.INVOICES
              : OrderVariants.PO
          }
        />
        <View
          style={[
            globalStyles.borderRd8,
            globalStyles.mH12,
            globalStyles.pV16,
            globalStyles.mV12,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.pH12,
              globalStyles.pB14,
            ]}
          >
            <Text
              style={[
                globalStyles.poppinBold16,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.PURCHASE_ORDER_DETAILS}
            </Text>
            <View style={[globalStyles.flexRowAlCenter]}>
              <TouchableOpacity
                onPress={showSearchModal}
                style={[globalStyles.mR12]}
              >
                <Icon
                  type="evilicon"
                  name="search"
                  size={28}
                  color={colors['lightTheme'].grey}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={showFilterModal}>
                <Icon
                  name="sliders"
                  type="font-awesome"
                  size={25}
                  color={colors['lightTheme'].grey}
                />
              </TouchableOpacity>
            </View>
          </View>
          <PoLinesList
            data={response?.data?.lines || []}
            importSource={response?.data?.importSource || ''}
          />
        </View>
      </ScrollView>
      <OrderDetailsModalGroup
        ref={orderDetailsModalGroupRef}
        variant="po"
        data={response?.data?.lines || []}
        status={response?.data?.status}
        id={response?.data?.pofileId}
        invoices={response?.data?.invoiceSummary?.invoices}
        orderNumber={`PO ${response?.data?.poNumber}`}
        orderFileName={response?.data?.pofileId}
        renderSearchItem={(item) => (
          <OrderedProductsListItem
            code={item.productVariant?.sku}
            gstPercent={
              item.taxLines && !_.isEmpty(item.taxLines)
                ? Number(item.taxLines[0]?.taxCategory.split('-')[1])
                : 0
            }
            gstPrice={Number(item.linePriceWithTax) - Number(item.linePrice)}
            orderedAmt={Number(item.proratedLinePriceWithTax)}
            invoicedAmt={Number(item?.invoiceLineSummary?.totalAmount)}
            name={item?.productVariant?.translations[0]?.name || '-'}
            pts={Number(item.unitPrice)}
            qty={item.quantity}
            tag={item.divisionName}
            promotionId={item.promotionIds}
            promotionPrice={Number(item.discountedLinePrice)}
            invoicedItems={item?.invoiceLineSummary?.totalQty}
            linePrice={item?.linePrice}
            discountedLinePrice={item?.discountedLinePrice}
          />
        )}
      />
      <Toast onCrossPress={() => dispatch(hideToast())} />
    </View>
  );
};
