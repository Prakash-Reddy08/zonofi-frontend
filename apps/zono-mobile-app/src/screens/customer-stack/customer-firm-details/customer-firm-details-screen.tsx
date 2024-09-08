import React, { useCallback, useEffect, useState } from 'react';
import { SafeAreaView, Animated as RNAnimated } from 'react-native';
import {
  ACTUAL_WIDTH,
  CustomerCFAsDivisionSelectionModal,
  CustomerFirmAddressView,
  CustomerFirmCFAsDivisionView,
  CustomerFirmDetailsView,
  ErrorVariants,
  FirmDetailsFieldErrors,
  FloatingButton,
  Strings,
  TabView,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  useGetIsUserPermitted,
} from '@zonofi/zono-app';
import {
  CreateCustomerRequest,
  getSellerCustomerDetail,
  getWorkspaceId,
  useAppSelector,
  useCreateCustomerMutation,
  useLazySearchCustomerQuery,
  updateErrorMessage,
  dispatch,
  updateSellerCustomerDetails,
  showToast,
  useLazyGetDivisionsQuery,
  updateSelectedCfaWithDivisions,
  updateShowDivisionIdsData,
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
  const [isLoading, setIsLoading] = useState({
    saveFirmDetails: false,
    remove: false,
    save: false,
  });

  const workspaceId = useAppSelector(getWorkspaceId);
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
  const [createCustomerAPI, createCustomerAPIResponse] =
    useCreateCustomerMutation();
  const [getCustomerDetails] = useLazySearchCustomerQuery();
  const [divisionsAPI] = useLazyGetDivisionsQuery();

  const { cfa = [] } = getSellerCustomer ?? {};

  useEffect(() => {
    divisionsAPI({
      workspaceId,
    });
  }, []);

  useEffect(() => {
    if (!isEmpty(cfa)) {
      //@ts-ignore
      dispatch(updateShowDivisionIdsData({ items: cfa }));
      cfa?.forEach((cfaItem) => {
        const cfaObj = {
          id: cfaItem.id,
          supplierName: cfaItem.name,
          fulfillmentLocationCode: cfaItem.cfaCode,
        };

        cfaItem.divisions.forEach((divisionItem) => {
          const division = {
            id: divisionItem.id,
            name: divisionItem.name,
            code: divisionItem.code,
          };

          dispatch(updateSelectedCfaWithDivisions({ cfa: cfaObj, division }));
        });
      });
    }
  }, [cfa]);

  const isUserAllowedToEditCustomer = useGetIsUserPermitted(['customer_write']);

  //@ts-ignore
  const initialPage = route?.params?.initialPage || 0;

  const firmList = [
    { key: 'first', title: Strings.DETAILS },
    { key: 'second', title: Strings.ADDRESS },
    { key: 'third', title: Strings.CFA_DIVISION },
  ];

  const isValidCode = (str: string) => {
    return /^[A-Z0-9]+$/.test(str);
  };
  const isValidPhone = (str: string) => {
    return /^\d{13}$/.test(str);
  };

  const setErrorMessage = (key: string, msg: string) => {
    dispatch(updateErrorMessage({ key, msg }));
    return false;
  };

  useEffect(() => {
    if (createCustomerAPIResponse.isSuccess && createCustomerAPIResponse.data) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.CUSTOMER_EDITED,
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
      getCustomerDetails({
        workspaceId: workspaceId,
        inviteId: String(getSellerCustomer?.inviteId),
        includeInactive: true,
        includeCFA: true,
      })
        .unwrap()
        .then((data) => {
          setIsLoading({
            saveFirmDetails: false,
            remove: false,
            save: false,
          });
          dispatch(updateSellerCustomerDetails(data));
        });
    } else if (createCustomerAPIResponse.isError) {
      setIsLoading({
        saveFirmDetails: false,
        remove: false,
        save: false,
      });
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: createCustomerAPIResponse.error?.data?.message,
          responseStatus: 'ERROR',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [createCustomerAPIResponse]);

  const handleSavePress = useCallback(
    (section: 'details' | 'address' | 'savecfa' | 'removecfa', data: any) => {
      const handleValue = (value: string) => (value === 'N.A.' ? '' : value);

      const AvailableCfaData =
        getSellerCustomer?.cfa?.map((cfaData) => ({
          cfaCode: cfaData?.cfaCode,
          divisionCodes: cfaData?.divisions?.map((division) => ({
            code: division?.code,
          })),
        })) ?? [];

      const newCustomer: CreateCustomerRequest = {
        senderWorkspaceId: workspaceId,
        phone:
          section === 'details'
            ? '091' + handleValue(data.companyPhone1)
            : (getSellerCustomer?.invite?.phone as string),
        ...(section === 'details'
          ? !isEmpty(data.companyPhone2)
            ? { phone2: '091' + handleValue(data.companyPhone2) }
            : {}
          : !isEmpty(getSellerCustomer?.invite?.phone2)
          ? { phone2: getSellerCustomer?.invite?.phone2 }
          : {}),
        customerDetails: {
          ...(section === 'details'
            ? {
                name: handleValue(data.spaceName),
                companyName: handleValue(data.companyName),
                telephone: '091' + handleValue(data.companyPhone1),
                email: handleValue(data.companyEmail),
                CSTNumber: handleValue(data.cstnumber),
                gstin: handleValue(data.gstin),
                dlNumber: handleValue(data.dlNumber),
                dlExpiry: handleValue(data.dlExpiry),
                distributorCode: handleValue(data.customerCode.toUpperCase()),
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
                distributorCode:
                  getSellerCustomer?.distributorCode.toUpperCase() ?? '',
              }),
          id: getSellerCustomer?.id,
          inviteId: getSellerCustomer?.inviteId,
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
                stateCode: '',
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
                  state:
                    (getSellerCustomer?.stateDetails?.name as string) ?? '',
                  countryCode: 'IN',
                  pincode: getSellerCustomer?.postalCode ?? '',
                },
                postalCode: getSellerCustomer?.postalCode ?? '',
                stateCode:
                  (getSellerCustomer?.stateDetails?.stateCode as string) ?? '',
                countryCode: 'IN',
                cityName: getSellerCustomer?.cityName ?? '',
              }),
          grossCreditLimit: Number(getSellerCustomer?.grossCreditLimit),
          creditLimitPeriod: Number(getSellerCustomer?.creditLimitPeriod),
        },
        cfa:
          section === 'savecfa' || section === 'removecfa'
            ? data
            : AvailableCfaData,
      };

      if (isValidate(newCustomer)) {
        if (section === 'savecfa')
          setIsLoading({ saveFirmDetails: false, remove: false, save: true });
        else if (section === 'removecfa')
          setIsLoading({ saveFirmDetails: false, save: false, remove: true });
        else setIsLoading({ saveFirmDetails: true, save: false, remove: true });

        createCustomerAPI({
          workspaceId: workspaceId,
          body: newCustomer,
        });
      }
    },
    [createCustomerAPI, getSellerCustomer, workspaceId]
  );

  const isValidate = (newCustomer: CreateCustomerRequest) => {
    if (isEmpty(newCustomer.customerDetails.companyName)) {
      return setErrorMessage(
        Strings.COMPANY_NAME,
        FirmDetailsFieldErrors.NAME_EMPTY
      );
    } else if (isEmpty(newCustomer.customerDetails.name)) {
      return setErrorMessage(
        Strings.CUSTOMER_NAME_LABEL,
        FirmDetailsFieldErrors.CUSTOMER_NAME
      );
    } else if (isEmpty(newCustomer.customerDetails.distributorCode)) {
      return setErrorMessage(
        Strings.CUSTOMER_DETAILCODE,
        FirmDetailsFieldErrors.CUSTOMER_CODE
      );
    } else if (!isValidCode(newCustomer.customerDetails.distributorCode)) {
      return setErrorMessage(
        Strings.CUSTOMER_DETAILCODE,
        FirmDetailsFieldErrors.CUSTOMER_INVALID_CODE
      );
    } else if (isEmpty(newCustomer.phone)) {
      return setErrorMessage(
        Strings.COMPANY_PHONE1,
        FirmDetailsFieldErrors.PHONE_EMPTY
      );
    } else if (!isValidPhone(newCustomer.phone)) {
      return setErrorMessage(
        Strings.COMPANY_PHONE1,
        FirmDetailsFieldErrors.PHONE_INVALID
      );
    } else if (isEmpty(newCustomer.customerDetails.gstin)) {
      return setErrorMessage(Strings.GST_IN, FirmDetailsFieldErrors.GST_EMPTY);
    } else if (
      !isEmpty(newCustomer.customerDetails.postalCode) &&
      newCustomer.customerDetails.postalCode.length < 6
    ) {
      return setErrorMessage(
        Strings.POST_CODE,
        FirmDetailsFieldErrors.POST_INVALID
      );
    } else {
      return true;
    }
  };

  const FirstRoute = () => {
    return (
      <CustomerFirmDetailsView
        onFirmSaveDetails={(firmDetails) => {
          handleSavePress('details', firmDetails);
        }}
        loading={isLoading}
      />
    );
  };

  const SecondRoute = () => {
    return (
      <CustomerFirmAddressView
        onAddressSaveDetails={(addressDetails) => {
          handleSavePress('address', addressDetails);
        }}
        loading={isLoading}
      />
    );
  };

  const ThirdRoute = () => {
    return (
      <>
        <CustomerFirmCFAsDivisionView
          onCfasDivisionSave={(cfasDivisionSave) => {
            handleSavePress('savecfa', cfasDivisionSave);
          }}
          onCfasDivisionRemove={(onCfasDivisionRemove) => {
            handleSavePress('removecfa', onCfasDivisionRemove);
          }}
          loading={isLoading}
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
        {isUserAllowedToEditCustomer && (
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
        )}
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
