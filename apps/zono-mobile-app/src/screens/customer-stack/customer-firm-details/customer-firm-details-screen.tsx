import React, { useEffect } from 'react';
import { SafeAreaView, Animated as RNAnimated } from 'react-native';
import {
  ACTUAL_WIDTH,
  CustomerCFAsDivisionSelectionModal,
  CustomerFirmAddressView,
  CustomerFirmCFAsDivisionView,
  CustomerFirmDetailsView,
  FloatingButton,
  Strings,
  TabView,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import {
  CreateCustomerRequest,
  getSellerCustomerDetail,
  getWorkspaceId,
  useAppSelector,
  useCreateCustomerMutation,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { isEmpty, isNull, isUndefined } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { CustomerStackNavProps } from '../../../navigation';
import moment from 'moment';

const SLIDER_MARGIN = 25;
const SLIDER_HEIGHT = 36;
const SAFE_MARGINS = SLIDER_MARGIN * 2;
export const CustomerFirmDetailsScreen: React.FC<
  CustomerStackNavProps<'CustomerFirmDetailsScreen'>
> = ({ navigation, route }) => {
  const headerTransparentOnScroll = new RNAnimated.Value(0);
  const customerCFAsSelectionModalRef = React.useRef<BottomSheetModal>(null);
  const workspaceId = useAppSelector(getWorkspaceId);
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
  const [createCustomerAPI, createCustomerAPIResponse] =
    useCreateCustomerMutation();
  const [getCustomerDetails] = useLazySearchCustomerQuery();

  //@ts-ignore
  const initialPage = route?.params?.initialPage || 0;

  const firmList = [
    { key: 'first', title: Strings.DETAILS },
    { key: 'second', title: Strings.ADDRESS },
    { key: 'third', title: Strings.CFA_DIVISION },
  ];

  useEffect(() => {
    if (createCustomerAPIResponse.isSuccess && createCustomerAPIResponse.data) {
      getCustomerDetails({
        workspaceId: workspaceId,
        inviteId: String(getSellerCustomer?.inviteId),
        includeInactive: true,
        includeCFA: true,
      });
    }
  }, [createCustomerAPIResponse]);

  const handleSavePress = (
    section: 'details' | 'address' | 'cfa',
    data: any
  ) => {
    const handleValue = (value: string) => (value === 'N.A.' ? '' : value);

    const AvailableCfaData =
      getSellerCustomer?.cfa?.map((cfa) => ({
        cfaCode: cfa?.cfaCode,
        divisionCodes: cfa?.divisions?.map((division) => ({
          code: division?.code,
        })),
      })) ?? [];

    const newCustomer: CreateCustomerRequest = {
      senderWorkspaceId: workspaceId,
      phone:
        section === 'details'
          ? '091' + handleValue(data.companyPhone1.slice(4))
          : (getSellerCustomer?.invite?.phone as string),
      ...(section === 'details'
        ? !isEmpty(data.companyPhone2)
          ? { phone2: '091' + handleValue(data.companyPhone2.slice(4)) }
          : {}
        : !isEmpty(getSellerCustomer?.invite?.phone2)
        ? { phone2: getSellerCustomer?.invite?.phone2 }
        : {}),
      customerDetails: {
        ...(section === 'details'
          ? {
              name: handleValue(data.spaceName),
              companyName: handleValue(data.companyName),
              telephone: '091' + handleValue(data.companyPhone1.slice(4)),
              email: handleValue(data.companyEmail),
              CSTNumber: handleValue(data.cstnumber),
              gstin: handleValue(data.gstin),
              dlNumber: handleValue(data.dlNumber),
              dlExpiry: handleValue(data.dlExpiry),
            }
          : {
              name: getSellerCustomer?.name as string,
              companyName: getSellerCustomer?.companyName as string,
              telephone: isNull(getSellerCustomer?.telephone)
                ? getSellerCustomer?.invite?.phone
                : getSellerCustomer?.telephone,
              email: (getSellerCustomer?.email as string) ?? '',
              CSTNumber: getSellerCustomer?.CSTNumber ?? '',
              gstin: getSellerCustomer?.gstin ?? '',
              ...(!isEmpty(getSellerCustomer?.dlNumber)
                ? { dlNumber: getSellerCustomer?.dlNumber }
                : {}),
              ...(!isEmpty(getSellerCustomer?.dlExpiry) &&
              !isNull(getSellerCustomer?.dlExpiry) &&
              !isUndefined(getSellerCustomer?.dlExpiry)
                ? {
                    dlExpiry: moment(getSellerCustomer?.dlExpiry).format(
                      'YYYY-MM-DD'
                    ),
                  }
                : {}),
            }),
        id: getSellerCustomer?.id,
        inviteId: getSellerCustomer?.inviteId,
        distributorCode: getSellerCustomer?.distributorCode ?? '',

        ...(section === 'address'
          ? {
              physicalAddress: {
                address1: handleValue(data.physicalAddress.address1),
                address2: handleValue(data.physicalAddress.address2),
              },
              shippingAddress: {
                shippingAddress1: handleValue(
                  data.physicalShippingAddress.address1
                ),
                shippingAddress2: handleValue(
                  data.physicalShippingAddress.address2
                ),
                city: handleValue(data.shippingCity),
                state: handleValue(data.shippingState),
                countryCode: 'IN',
                pincode: handleValue(data.shippingPostcode),
              },
              postalCode: handleValue(data.postcode),
              stateCode: handleValue(data.state),
              countryCode: 'IN',
              cityName: handleValue(data.city),
            }
          : {
              physicalAddress: {
                address1: getSellerCustomer?.physicalAddress?.address1 ?? '',
                address2: getSellerCustomer?.physicalAddress?.address2 ?? '',
              },
              shippingAddress: {
                shippingAddress1:
                  getSellerCustomer?.shippingAddress?.shippingAddress1 ?? '',
                shippingAddress2:
                  getSellerCustomer?.shippingAddress?.shippingAddress2 ?? '',
                city: getSellerCustomer?.cityName ?? '',
                state: (getSellerCustomer?.stateDetails?.name as string) ?? '',
                countryCode: 'IN',
                pincode: getSellerCustomer?.postalCode ?? '',
              },
              postalCode: getSellerCustomer?.postalCode ?? '',
              stateCode:
                (getSellerCustomer?.stateDetails?.name as string) ?? '',
              countryCode: 'IN',
              cityName: getSellerCustomer?.cityName ?? '',
            }),
        grossCreditLimit: Number(getSellerCustomer?.grossCreditLimit),
        creditLimitPeriod: Number(getSellerCustomer?.creditLimitPeriod),
      },
      cfa: section === 'cfa' ? data : AvailableCfaData,
    };

    console.log('newCustomer------------->', newCustomer);
    // createCustomerAPI({
    //   workspaceId: workspaceId,
    //   body: newCustomer,
    // });
  };

  const FirstRoute = () => {
    return (
      <CustomerFirmDetailsView
        onFirmSaveDetails={(firmDetails) => {
          handleSavePress('details', firmDetails);
        }}
      />
    );
  };

  const SecondRoute = () => {
    return (
      <CustomerFirmAddressView
        onAddressSaveDetails={(addressDetails) => {
          handleSavePress('address', addressDetails);
        }}
      />
    );
  };

  const ThirdRoute = () => {
    return (
      <>
        <CustomerFirmCFAsDivisionView
          onCfasDivisionSave={(cfasDivisionSave) => {
            handleSavePress('cfa', cfasDivisionSave);
          }}
          onCfasDivisionRemove={(onCfasDivisionRemove) => {
            handleSavePress('cfa', onCfasDivisionRemove);
          }}
        />
        <CustomerCFAsDivisionSelectionModal
          ref={customerCFAsSelectionModalRef}
          onBackdropPress={() => customerCFAsSelectionModalRef.current?.close()}
          onClose={() => customerCFAsSelectionModalRef.current?.close()}
          onPreviewButtonPress={(selectedItems) => {
            customerCFAsSelectionModalRef.current?.close();
            navigation.navigate(ZONOAPPROUTES.CUSTOMER_CFA_PREVIEW_SCREEN, {
              data: selectedItems,
            });
          }}
        />
        <FloatingButton
          iconComponent={
            <Icon
              type={'entypo'}
              name={'plus'}
              color={colors['lightTheme'].white}
              size={22}
            />
          }
          title={Strings.ADD}
          onFloatingButtonPress={() => {
            customerCFAsSelectionModalRef.current?.present();
          }}
        />
      </>
    );
  };

  const renderFirm = (route: { key: any }) => {
    switch (route.key) {
      case 'first':
        return <FirstRoute />;
      case 'second':
        return <SecondRoute />;
      case 'third':
        return <ThirdRoute />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].grey97Opacity },
      ]}
    >
      <TabView
        currScreenName={ZONOAPPROUTES.CUSTOMER_FIRM_DETAILS_SCREEN}
        SceneList={firmList}
        renderScene={renderFirm}
        tabBarConfig={{
          height: SLIDER_HEIGHT,
          safeMargins: SAFE_MARGINS,
          tabContainerStyle: { marginTop: 20 },
          tabsTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabsTextColor,
          tabSliderTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderTextColor,
          tabViewBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewBackgroundColor,
          tabSliderBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderBackgroundColor,
          tabViewTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewTextColor,
          internalItemPaddingHorizontal: 20,
          showHeader: true,
        }}
        headerProps={{
          headerText: Strings.CUSTOMER_FIRM_DETAILS,
          showNavigator: true,
          headerTextWidth: ACTUAL_WIDTH * 0.7,
          truncateText: false,
        }}
        viewBackgroundColor={colors['lightTheme'].background}
        headerTransparentOnScroll={headerTransparentOnScroll}
        initialPagePosition={initialPage}
      />
    </SafeAreaView>
  );
};
