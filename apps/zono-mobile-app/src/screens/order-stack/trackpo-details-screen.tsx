import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { OrderStackNavProps } from '../../navigation';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  AppliedFilters,
  HeaderWithSub,
  IconButtonGroup,
  InvoiceDownloadModal,
  InvoiceLedgerAccordion,
  ListInputItemOptions,
  OrderLedgerDetails,
  OrderedProductsListItem,
  PoLinesList,
  RNSmartFilter,
  SearchBar,
  Strings,
  Toast,
  colors,
  getSelectedFilterIds,
  globalStyles,
  titleTruncate,
  useGetSearchedData,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import React, { useCallback, useMemo } from 'react';
import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import {
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  getSelectedPrincipalAccount,
  updateSearchKey,
  useAppSelector,
  useGetTrackPODetailsMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useFocusEffect } from '@react-navigation/native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import _ from 'lodash';

export const TrackPODetailsScreen: React.FC<
  OrderStackNavProps<'TrackPODetailsScreen'>
> = ({ route }) => {
  const poFileId = route?.params?.id;
  const [searchMode, setSearchMode] = React.useState(false);
  const [fetch, response] = useGetTrackPODetailsMutation();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchKey = useAppSelector(getSearchKey);
  const downloadInvoiceModalRef = React.useRef<BottomSheetModal>(null);

  const showInvoiceDownloadModal = React.useCallback(() => {
    downloadInvoiceModalRef?.current?.present();
  }, []);

  const workspaceId = selectedPrincipal?.principalWorkspaceId;
  const filterModalRef = React.useRef<BottomSheetModal>(null);

  const initialSearchData = useMemo(() => {
    return response?.data?.lines?.map((line) => {
      return {
        ...line,
        matchKeys: [
          line?.productVariant?.sku,
          line?.productVariant?.translations[0]?.name,
          line?.refOrderNumberL,
          line?.erpOrderNumber,
        ],
      };
    });
  }, [response?.data?.lines]);

  const { searchedData } = useGetSearchedData(initialSearchData, searchKey);

  useFocusEffect(
    useCallback(() => {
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
            sortBy: 'pts',
            sortDirection: 'ASC',
          },
          dispatchFilters: Object.keys(appliedFilters)?.length === 0,
        });
      }
    }, [workspaceId, poFileId, appliedFilters])
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
        dispatch(updateSearchKey(''));
      };
    }, [])
  );

  const showFilterModal = React.useCallback(() => {
    filterModalRef.current?.present();
  }, []);

  return (
    <View style={[globalStyles.flex1]}>
      <AppliedFilters
        openFilters={() => {
          showFilterModal();
        }}
      />
      <ScrollView
        scrollEnabled={!searchMode}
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
          <View style={[globalStyles.flexRowAlCenter]}>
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
                header={Strings.NO_OF_ORDERS}
                sub={response?.data?.skuCount}
                subFontStyle={globalStyles.poppinMedium16}
              />
              <TouchableOpacity
                style={[globalStyles.flexRowAlCenter, globalStyles.mT4]}
              >
                <Text
                  style={[
                    globalStyles.poppinSemiBold10,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {Strings.VIEW_ORDERS}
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
                onPress={() => {
                  setSearchMode(true);
                }}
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
          <PoLinesList data={response?.data?.lines} />
        </View>
      </ScrollView>
      {searchMode && (
        <Animated.View
          style={{
            position: 'absolute',
            height: ACTUAL_HEIGHT,
            width: ACTUAL_WIDTH,
            backgroundColor: colors['lightTheme'].brightGray,
          }}
          entering={SlideInDown}
          exiting={SlideOutDown}
        >
          <ScrollView
            style={[
              {
                backgroundColor: colors['lightTheme'].brightGray,
              },
            ]}
          >
            <View
              style={[
                globalStyles.borderRd8,
                globalStyles.pV16,
                globalStyles.mT8,
              ]}
            >
              <SearchBar
                placeholder={Strings.SEARCH_SKU_PROD_TITLE}
                crossIcon
                onCrossIconPress={() => {
                  setSearchMode(false);
                  dispatch(updateSearchKey(''));
                }}
                containerStyle={[
                  globalStyles.elevatedBackdrop,
                  globalStyles.mH12,
                ]}
                placeHolderStyle={[globalStyles.poppinMedium10]}
              />
              <Divider style={[globalStyles.divider, globalStyles.mV12]} />
              {searchedData?.map((item) => (
                <View
                  style={[
                    {
                      backgroundColor: colors['lightTheme'].secondary,
                    },
                    globalStyles.borderRd8,
                    globalStyles.mV5,
                    globalStyles.pH8,
                    globalStyles.mH12,
                  ]}
                >
                  <OrderedProductsListItem
                    code={item.productVariant?.sku}
                    gstPercent={
                      item.taxLines && !_.isEmpty(item.taxLines)
                        ? Number(item.taxLines[0]?.taxCategory.split('-')[1])
                        : 0
                    }
                    gstPrice={
                      Number(item.linePriceWithTax) - Number(item.linePrice)
                    }
                    orderedAmt={Number(item.proratedLinePriceWithTax)}
                    invoicedAmt={Number(item?.invoiceLineSummary?.totalAmount)}
                    name={titleTruncate(
                      item?.productVariant?.translations[0]?.name ?? '-',
                      20
                    )}
                    pts={Number(item.unitPrice)}
                    qty={item.quantity}
                    tag={item.divisionName}
                    promotionId={item.promotionIds}
                    promotionPrice={Number(item.discountedLinePrice)}
                    invoicedItems={item?.invoiceLineSummary?.totalQty}
                  />
                </View>
              ))}
            </View>
          </ScrollView>
        </Animated.View>
      )}
      <InvoiceDownloadModal
        ref={downloadInvoiceModalRef}
        invoices={response?.data?.invoiceSummary?.invoices}
        orderNo={`PO ${response?.data?.poNumber}`}
        summaryFileName={response?.data?.pofileId}
        variant="po"
        selectedId={response?.data?.pofileId}
      />
      <RNSmartFilter
        ref={filterModalRef}
        listInputItemOptions={[
          ListInputItemOptions.divisions,
          ListInputItemOptions.orderStatus,
          ListInputItemOptions.invoice,
          ListInputItemOptions.scheme,
        ]}
      />
      <Toast />
    </View>
  );
};
