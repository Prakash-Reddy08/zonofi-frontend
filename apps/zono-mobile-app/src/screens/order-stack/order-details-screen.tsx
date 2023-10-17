import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { OrderStackNavProps } from '../../navigation';
import {
  IconButtonGroup,
  InvoiceDownloadModal,
  ListInputItemOptions,
  OrderInformationDetailsCard,
  OrderedProductsListItem,
  RNSmartFilter,
  SearchModal,
  Strings,
  SvgStepperElement,
  colors,
  downloadCSVFile,
  getSelectedFilterIds,
  globalStyles,
  titleTruncate,
  useGetSearchedData,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import _ from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BlurView } from '@react-native-community/blur';
import {
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  getSelectedPrincipalAccount,
  updateSearchKey,
  useAppSelector,
  useGetOrderDetailsMutation,
  useLazyDownloadOrderDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';

const svgPaths = [
  {
    d: 'M12,4a8.027,8.027,0,1,0,7.149,4.43l-.9.9a6.855,6.855,0,1,1-1.645-2.315l.848-.848A7.961,7.961,0,0,0,12,4Zm6.188,2.795a.6.6,0,0,0-.413.181L11,13.752,9.424,12.176a.6.6,0,1,0-.849.849l2,2a.6.6,0,0,0,.848,0l7.2-7.2a.6.6,0,0,0-.436-1.03Z',
    enabledColor: '#4dcf9c',
    enabledBackgroundColor: '#DAF5EB',
  },
  {
    d: 'M8.665,6a.667.667,0,1,0,0,1.333h.217v.889a6.17,6.17,0,0,0,3.913,5.741v.073a6.17,6.17,0,0,0-3.913,5.741v.888H8.665a.667.667,0,1,0,0,1.333H21.273a.667.667,0,1,0,0-1.333h-.217v-.889a6.17,6.17,0,0,0-3.913-5.741v-.073a6.17,6.17,0,0,0,3.913-5.741V7.333h.217a.667.667,0,1,0,0-1.333Zm1.521,1.333h9.566v.889a4.867,4.867,0,0,1-3.444,4.691.669.669,0,0,0-.47.64v.895a.669.669,0,0,0,.47.64,4.867,4.867,0,0,1,3.444,4.691v.888H18.169a3.247,3.247,0,0,0-6.4,0H10.185v-.889a4.867,4.867,0,0,1,3.444-4.691.669.669,0,0,0,.47-.64v-.895a.669.669,0,0,0-.47-.64,4.868,4.868,0,0,1-3.444-4.689Zm3.044,3.111a1.652,1.652,0,0,0,.833,1.543,1.808,1.808,0,0,0,1.813,0,1.652,1.652,0,0,0,.833-1.543Z',
    enabledColor: '#f08943',
    enabledBackgroundColor: '#FDF2EB',
  },
  {
    d: 'M14.1,4a3.81,3.81,0,1,0,3.8,3.81A3.81,3.81,0,0,0,14.1,4Zm0,1.143a2.658,2.658,0,1,1-1.891.777A2.667,2.667,0,0,1,14.1,5.143Zm4.19,6.476a4.19,4.19,0,1,0,4.19,4.19,4.19,4.19,0,0,0-4.19-4.19ZM9.714,13.143A1.716,1.716,0,0,0,8,14.857v.29a3.239,3.239,0,0,0,1.024,2.365A7.16,7.16,0,0,0,14.1,19.238c.209,0,.409-.008.6-.019a4.976,4.976,0,0,1-.807-1.129A5.962,5.962,0,0,1,9.8,16.676a2.092,2.092,0,0,1-.66-1.528v-.29a.572.572,0,0,1,.571-.571h3.861a4.911,4.911,0,0,1,.542-1.143Zm10.857.762a.381.381,0,0,1,.269.65L17.793,17.6a.381.381,0,0,1-.539,0L15.73,16.076a.381.381,0,1,1,.539-.539l1.254,1.254L20.3,14.016a.38.38,0,0,1,.271-.116Z',
    enabledColor: '#00c17f',
    enabledBackgroundColor: '#DAF5EB',
  },
  {
    d: 'M9.714,4A1.716,1.716,0,0,0,8,5.714v11.81a1.716,1.716,0,0,0,1.714,1.714H14.72A4.977,4.977,0,0,1,13.9,18.1H9.714a.572.572,0,0,1-.571-.571V5.714a.572.572,0,0,1,.571-.571H14.1V8.381A1.716,1.716,0,0,0,15.81,10.1h3.238v.827a4.891,4.891,0,0,1,1.143.318V9.524a.57.57,0,0,0-.167-.4L15.071,4.167a.569.569,0,0,0-.4-.167Zm5.524,1.951,3,3H15.81a.572.572,0,0,1-.571-.571Zm3.048,5.668a4.19,4.19,0,1,0,4.19,4.19,4.19,4.19,0,0,0-4.19-4.19ZM11.619,12a.572.572,0,0,0,0,1.143h2.5A4.823,4.823,0,0,1,15.124,12Zm8.952,1.9a.381.381,0,0,1,.269.65L17.793,17.6a.381.381,0,0,1-.539,0L15.73,16.076a.381.381,0,1,1,.539-.539l1.254,1.254L20.3,14.016A.38.38,0,0,1,20.571,13.9Zm-8.952.762a.571.571,0,0,0,0,1.143h1.714a4.913,4.913,0,0,1,.133-1.143Z',
    enabledColor: '#f08943',
    enabledBackgroundColor: '#FDF2EB',
  },
  {
    d: 'M11.513,5a.624.624,0,0,0-.23.043L9.474,5.73,7.865,5.049a.649.649,0,0,0-.587.043A.585.585,0,0,0,7,5.583v12.1a2.207,2.207,0,0,0,2.256,2.146h8.615a1.409,1.409,0,0,0,.184-.008,2.488,2.488,0,0,1-.266-.554,1.24,1.24,0,0,1-.05-.609H9.256a1,1,0,0,1-1.026-.976V6.485l.981.413a.638.638,0,0,0,.48.008l1.821-.691,1.821.691a.624.624,0,0,0,.46,0l1.821-.691,1.821.691a.638.638,0,0,0,.48-.008l.981-.413v7.153a2.255,2.255,0,0,1,.234-.137,1.39,1.39,0,0,1,1-1.03V5.583a.585.585,0,0,0-.279-.492.649.649,0,0,0-.587-.043l-1.608.678-1.809-.687a.624.624,0,0,0-.46,0l-1.821.691-1.821-.691A.624.624,0,0,0,11.513,5ZM10.077,9.681a.586.586,0,1,0,0,1.171h6.974a.586.586,0,1,0,0-1.171Zm0,3.512a.586.586,0,1,0,0,1.171h3.692a.586.586,0,1,0,0-1.171Zm6.154,0a.586.586,0,1,0,0,1.171h.821a.586.586,0,1,0,0-1.171Zm4.308,0a.6.6,0,0,0-.615.585v.257a1.883,1.883,0,0,0-1.436,1.786,1.912,1.912,0,0,0,1.955,1.86h.6a.689.689,0,1,1,.006,1.377l-.755.007a.575.575,0,0,1-.552-.384.622.622,0,0,0-.772-.383.58.58,0,0,0-.4.734,1.768,1.768,0,0,0,1.353,1.161v.218a.616.616,0,0,0,1.231,0v-.193a1.856,1.856,0,1,0-.11-3.709h-.6a.69.69,0,1,1-.01-1.379l.337-.005a.572.572,0,0,1,.553.388.622.622,0,0,0,.768.389.581.581,0,0,0,.409-.731A1.762,1.762,0,0,0,21.154,14v-.221a.6.6,0,0,0-.616-.586ZM10.077,15.534a.586.586,0,1,0,0,1.171h3.692a.586.586,0,1,0,0-1.171Zm6.154,0a.586.586,0,1,0,0,1.171h.821a.586.586,0,1,0,0-1.171Z',
    enabledColor: '#00c17f',
    enabledBackgroundColor: '#DAF5EB',
  },
  {
    d: 'M2.545,10a.55.55,0,0,0,0,1.1H8A.55.55,0,0,0,8,10Zm7.636,0a.55.55,0,1,0,0,1.1h1.091a.54.54,0,0,1,.545.55v6.783H7.74a1.993,1.993,0,0,0-3.844,0h-.26a.54.54,0,0,1-.545-.55V17.15a.552.552,0,0,0-.16-.4.545.545,0,0,0-.931.4v.733a1.652,1.652,0,0,0,1.636,1.65H3.9a1.993,1.993,0,0,0,3.844,0h4.52a1.993,1.993,0,0,0,3.844,0h.26A1.652,1.652,0,0,0,18,17.883V15.55a1.663,1.663,0,0,0-.141-.669h0l-1.072-2.433h0a1.638,1.638,0,0,0-1.5-.98h-2.4A1.645,1.645,0,0,0,11.273,10ZM2.545,12.2a.55.55,0,1,0,0,1.1h4a.55.55,0,1,0,0-1.1Zm10.364.367h2.382a.541.541,0,0,1,.5.327l.664,1.507H12.909ZM2.545,14.4a.55.55,0,0,0,0,1.1H5.091a.55.55,0,0,0,0-1.1Zm10.364,1.1h4v2.383a.54.54,0,0,1-.545.55H16.1a2.012,2.012,0,0,0-1.922-1.467,1.977,1.977,0,0,0-1.273.466ZM5.818,18.067a.9.9,0,0,1,.9.866.555.555,0,0,0,0,.1.9.9,0,0,1-1.808,0,.555.555,0,0,0,0-.1.9.9,0,0,1,.908-.866Zm8.364,0a.917.917,0,1,1-.909.917.906.906,0,0,1,.909-.917Z',
    enabledColor: '#f08943',
    enabledBackgroundColor: '#FDF2EB',
  },
  {
    d: 'M14,5.016a2.411,2.411,0,0,0-1.443.472h0L7.271,9.437A3.1,3.1,0,0,0,6,11.919v7.622a1.527,1.527,0,0,0,1.556,1.475H20.444A1.527,1.527,0,0,0,22,19.541V11.919a3.1,3.1,0,0,0-1.271-2.482L15.443,5.488A2.411,2.411,0,0,0,14,5.016Zm0,1.261a1.032,1.032,0,0,1,.618.2L19.9,10.43a1.861,1.861,0,0,1,.762,1.489v7.622a.207.207,0,0,1-.222.211H19.333V16.6a1.527,1.527,0,0,0-1.556-1.475H17.11V12.383a1.527,1.527,0,0,0-1.556-1.475h-3.11a1.527,1.527,0,0,0-1.556,1.475v2.739h-.667A1.527,1.527,0,0,0,8.667,16.6v3.155H7.556a.207.207,0,0,1-.222-.211V11.919a1.861,1.861,0,0,1,.762-1.49l5.286-3.948a1.032,1.032,0,0,1,.618-.2Zm-1.556,5.9h3.111a.207.207,0,0,1,.222.211v2.739H12.222V12.383a.207.207,0,0,1,.222-.211Zm-2.222,4.214h3.111v3.366H10V16.6a.207.207,0,0,1,.222-.214Zm4.444,0h3.111A.207.207,0,0,1,18,16.6v3.155H14.667Z',
    enabledColor: '#00c17f',
    enabledBackgroundColor: '#DAF5EB',
  },
  {
    d: 'M9.714,4A1.716,1.716,0,0,0,8,5.714v11.81a1.716,1.716,0,0,0,1.714,1.714h5A4.96,4.96,0,0,1,13.9,18.1H9.714a.572.572,0,0,1-.571-.571V5.714a.572.572,0,0,1,.571-.571H14.1V8.381A1.716,1.716,0,0,0,15.81,10.1h3.238v.827a4.924,4.924,0,0,1,1.143.315V9.523a.568.568,0,0,0-.167-.4L15.071,4.167a.57.57,0,0,0-.4-.167Zm5.524,1.951,3,3H15.81a.572.572,0,0,1-.571-.571Zm3.048,5.668a4.19,4.19,0,1,0,4.19,4.19,4.19,4.19,0,0,0-4.19-4.19ZM11.619,12a.572.572,0,0,0,0,1.143h2.5a4.975,4.975,0,0,1,1-1.143Zm4.762,1.524a.38.38,0,0,1,.269.112l1.635,1.635,1.635-1.635a.381.381,0,1,1,.539.539L18.824,15.81l1.635,1.635a.381.381,0,1,1-.539.539l-1.635-1.635L16.65,17.984a.381.381,0,1,1-.539-.539l1.635-1.635-1.635-1.635a.381.381,0,0,1,.269-.65Zm-4.762,1.143a.571.571,0,0,0,0,1.143h1.714a4.958,4.958,0,0,1,.138-1.143Z',
    enabledColor: '#f08943',
    enabledBackgroundColor: '#FDF2EB',
  },
  {
    d: 'M7.773,2a3.636,3.636,0,1,0,3.636,3.636A3.636,3.636,0,0,0,7.773,2Zm0,1.091a2.537,2.537,0,1,1-1.8.743,2.545,2.545,0,0,1,1.8-.743ZM14.318,10a4,4,0,1,0,4,4A4,4,0,0,0,14.318,10Zm-10.464.727A1.4,1.4,0,0,0,2.5,12.174v.553a3.378,3.378,0,0,0,1.737,2.919,6.835,6.835,0,0,0,3.536.9,7.7,7.7,0,0,0,2.356-.36,4.7,4.7,0,0,1-.387-1.021,6.653,6.653,0,0,1-1.969.29c-2.014,0-4.182-.853-4.182-2.727v-.553c0-.193.12-.356.263-.356h6.273a4.734,4.734,0,0,1,.785-1.091ZM12.5,11.818a.362.362,0,0,1,.257.107l1.561,1.561,1.561-1.561a.364.364,0,1,1,.514.514L14.832,14l1.561,1.561a.364.364,0,1,1-.514.514l-1.561-1.561-1.561,1.561a.364.364,0,0,1-.514-.514L13.8,14l-1.561-1.561a.364.364,0,0,1,.257-.621Z',
    enabledColor: '#00c17f',
    enabledBackgroundColor: '#DAF5EB',
  },
];

export const OrderDetailsScreen: React.FC<
  OrderStackNavProps<'OrderDetailsScreen'>
> = ({ route, navigation }) => {
  const orderId = route?.params?.id;

  // ref
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const filterModalRef = React.useRef<BottomSheetModal>(null);
  const downloadInvoiceModalRef = React.useRef<BottomSheetModal>(null);
  const searchModalRef = React.useRef<BottomSheetModal>(null);

  // variables
  const snapPoints = React.useMemo(() => ['50%', '90%'], []);

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const handleCloseModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.close();
  }, []);
  const handleSheetChanges = React.useCallback((index: number) => {
    console.log('handleSheetChanges', index);
  }, []);

  const showInvoiceDownloadModal = React.useCallback(() => {
    downloadInvoiceModalRef?.current?.present();
  }, []);

  const hideInvoiceDownloadModal = React.useCallback(() => {
    downloadInvoiceModalRef?.current?.close();
  }, []);

  const showFilterModal = React.useCallback(() => {
    filterModalRef.current?.present();
  }, []);

  const showSearchModal = () => {
    searchModalRef?.current?.present();
  };
  const hideSearchModal = () => {
    searchModalRef?.current?.dismiss();
  };

  const handleInnerFilter = () => {
    filterModalRef.current?.present();
    searchModalRef?.current?.dismiss();
  };

  const [checked, setChecked] = React.useState(true);

  const BlurBackground = () => {
    return (
      <TouchableOpacity
        style={styles.absolute}
        activeOpacity={1}
        onPress={() => {}}
      >
        <BlurView
          style={styles.absolute}
          blurType="dark"
          blurAmount={7}
          reducedTransparencyFallbackColor="white"
        />
      </TouchableOpacity>
    );
  };

  const handleCheckboxPress = () => {
    setChecked((prev) => {
      return !prev;
    });
  };

  const [fetch, response] = useGetOrderDetailsMutation();
  const [downloadSummary, downloadSummaryResponse] =
    useLazyDownloadOrderDetailsQuery();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchTerm = useAppSelector(getSearchKey);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = selectedPrincipal?.principalWorkspaceId;
  const cfaView = false;

  const [sortBy, setSortBy] = useState('pts');
  const [sortDirection, setSortDirection] = useState('DESC');

  useFocusEffect(
    useCallback(() => {
      const selectedScheme = getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.scheme
      )[0];
      const selectedInvoice = getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.invoice
      )[0];
      const divisionIds = getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.divisions
      );

      const filter = {
        ...(selectedScheme ? { scheme: selectedScheme } : {}),
        ...(selectedInvoice ? { invoice: selectedInvoice } : {}),
        divisionIds,
      };

      const body = {
        filter,
        includeInvoice: true,
        includeTax: true,
        includeCustomer: cfaView,
        includePromotions: true,
        sortBy,
        sortDirection,
        customerId: selectedPrincipal?.inviteId,
      };

      fetch({
        workspaceId,
        orderId,
        dispatchFilters: Object.keys(appliedFilters).length === 0,
        body,
      });
    }, [selectedPrincipal, appliedFilters, orderId])
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
        dispatch(updateSearchKey(''));
      };
    }, [])
  );

  const initialSearchData = useMemo(() => {
    return response?.data?.lines?.map((line) => {
      return {
        ...line,
        matchKeys: [
          line?.productVariant?.sku,
          line?.productVariant?.translations[0]?.name,
        ],
      };
    });
  }, [response?.data?.lines]);

  const { searchedData } = useGetSearchedData(initialSearchData, searchTerm);

  const downloadOrderSummary = () => {
    downloadSummary({
      workspaceId: selectedPrincipal?.principalWorkspaceId,
      orderId: orderId.toString(),
      customerId: selectedPrincipal?.inviteId,
    });
  };

  useEffect(() => {
    if (downloadSummaryResponse?.isSuccess && downloadSummaryResponse?.data) {
      downloadCSVFile(
        `${response?.data?.refOrderNumber}`,
        downloadSummaryResponse?.data
      );
    }
  }, [downloadSummaryResponse]);

  return (
    <ScrollView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].brightGray },
      ]}
    >
      <OrderInformationDetailsCard
        summary={response?.data}
        navigation={navigation}
      />
      <IconButtonGroup
        firstItemDisabled={true}
        onFirstItemPress={handlePresentModalPress}
        onSecondItemPress={showInvoiceDownloadModal}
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
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pH12]}
        >
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pB8]}
          >
            <Text
              style={[
                globalStyles.poppinBold16,
                { color: colors['lightTheme'].black },
              ]}
            >
              {Strings.ORDERED_PRODUCTS}
            </Text>
            <View style={[globalStyles.flexRowAlCenter]}>
              <TouchableOpacity
                style={[globalStyles.mR12]}
                onPress={showSearchModal}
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
        </View>
        <Divider style={[globalStyles.divider, globalStyles.mT10]} />
        <View style={[globalStyles.pH12]}>
          {response?.data?.lines?.map((item, index) => (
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
              showDivider={index !== response?.data?.lines?.length - 1}
            />
          ))}
        </View>
      </View>
      <BottomSheetModal
        ref={bottomSheetModalRef}
        index={1}
        snapPoints={snapPoints}
        onChange={handleSheetChanges}
        backdropComponent={BlurBackground}
      >
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.flex1]}
        >
          <TouchableOpacity
            onPress={handleCloseModalPress}
            style={[globalStyles.flex1, globalStyles.pL20]}
          >
            <Icon
              type="feather"
              name="x"
              color={colors['lightTheme'].grey}
              size={30}
            />
          </TouchableOpacity>

          <View style={[globalStyles.flex1]}>
            <Text style={[{ textAlign: 'center' }]}>Hello</Text>
          </View>

          <View style={[globalStyles.flex1, globalStyles.pR20]} />
        </View>
        <View
          style={[
            globalStyles.flexColumnAlFlexStart,
            globalStyles.pH24,
            globalStyles.mB20,
          ]}
        >
          {svgPaths.map((val, index) => (
            <Pressable onPress={handleCheckboxPress}>
              <SvgStepperElement
                stepped={checked}
                d={val.d}
                enabledColor={val.enabledColor}
                enabledBackgroundColor={val.enabledBackgroundColor}
                showBar={index !== svgPaths.length - 1}
                containerHeigthPercentage={0.7}
                numberOfElements={svgPaths.length}
              />
            </Pressable>
          ))}
        </View>
      </BottomSheetModal>
      <InvoiceDownloadModal
        ref={downloadInvoiceModalRef}
        onClose={hideInvoiceDownloadModal}
        invoices={response?.data?.invoiceSummary?.invoices}
        orderNo={response?.data?.refOrderNumber}
        downloadOrderSummary={downloadOrderSummary}
        orderSummaryLoading={downloadSummaryResponse?.isFetching}
      />
      <SearchModal
        ref={searchModalRef}
        onSearchClose={() => {
          hideSearchModal();
          dispatch(updateSearchKey(''));
        }}
        handleFilter={handleInnerFilter}
        searchPlaceholder={Strings.SEARCH_SKU_PROD_TITLE}
        searchList={searchedData?.map((item) => (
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
        ))}
      />
      <RNSmartFilter
        ref={filterModalRef}
        listInputItemOptions={[
          ListInputItemOptions.divisions,
          ListInputItemOptions.invoice,
          ListInputItemOptions.scheme,
        ]}
        hideSort={true}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
});
