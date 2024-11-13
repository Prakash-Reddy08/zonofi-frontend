import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, FlatList } from 'react-native';
import {
  ACTUAL_WIDTH,
  CFAPreviewItem,
  EmptyStateView,
  ErrorVariants,
  GradientButton,
  SVGS,
  Strings,
  Text,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import {
  CreateCustomerRequest,
  dispatch,
  getSellerCustomerDetail,
  getWorkspaceId,
  showToast,
  updateSellerCustomerDetails,
  useAppSelector,
  useCreateCustomerMutation,
  useLazySearchCustomerQuery,
  Location,
  DivisionDaum,
  updateAllSelectedItem,
  updateSelectedCfaWithDivisions,
  getSelectedCfaWithDivisions,
  removeCfaItem,
  updateShowDivisionIdsData,
} from '@zonofi/seller-rtk-store';
import { isEmpty, isNull, isUndefined } from 'lodash';
import moment from 'moment';
import { CustomerStackNavProps } from '../../../navigation';

export const CustomerCFAsPreviewScreen: React.FC<
  CustomerStackNavProps<'CustomerCFAsPreviewScreen'>
> = ({ navigation, route }) => {
  //@ts-ignore
  const { data, isFromAddProduct } = route.params ?? {};
  const [allCFAsDivisionData, setAllCFAsDivisionData] = useState<Location[]>(
    []
  );
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedCfaDivisions = useAppSelector(getSelectedCfaWithDivisions);

  const [getCustomerDetails] = useLazySearchCustomerQuery();
  const [createCustomerAPI, createCustomerAPIResponse] =
    useCreateCustomerMutation();

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setAllCFAsDivisionData(data);
  }, [data]);

  useEffect(() => {
    if (createCustomerAPIResponse.isSuccess && createCustomerAPIResponse.data) {
      getCustomerDetails({
        workspaceId: workspaceId,
        inviteId: String(getSellerCustomer?.inviteId),
        includeInactive: true,
        includeCFA: true,
      })
        .unwrap()
        .then((data) => {
          dispatch(updateSellerCustomerDetails(data));
          dispatch(updateAllSelectedItem({}));
          navigation.navigate(ZONOAPPROUTES.CUSTOMER_FIRM_DETAILS_SCREEN, {
            initialPage: 2,
          });
          setIsLoading(false);
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [createCustomerAPIResponse]);

  const onDivisionPress = (cfa: Location, division: DivisionDaum) => {
    dispatch(
      updateSelectedCfaWithDivisions({
        cfa,
        division,
        type: 'single',
      })
    );
  };

  const onRemovePress = (item: any) => {
    const updatedData = allCFAsDivisionData.filter(
      (cfa) => cfa?.id !== item?.id
    );
    dispatch(removeCfaItem(item));
    dispatch(updateAllSelectedItem(item));
    setAllCFAsDivisionData(updatedData);
  };

  const onShowDivisionPress = (item: Location) => {
    dispatch(updateShowDivisionIdsData({ idToCheck: item.id }));
  };

  const onAddCFAsPress = () => {
    setIsLoading(true);

    if (isFromAddProduct) {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
        screen: ZONOAPPROUTES.ADD_PRODUCT_SCREEN,
      });
      return;
    }
    const newCfaData = selectedCfaDivisions.map((cfa) => ({
      cfaCode: cfa.fulfillmentLocationCode,
      divisionCodes: cfa.division
        .filter((division) => division.id !== '0' && division.code !== '')
        .map((division) => ({
          code: division.code,
        })),
    }));

    if (newCfaData.length > 0) {
      const newCustomer: CreateCustomerRequest = {
        senderWorkspaceId: workspaceId,
        phone: getSellerCustomer?.invite?.phone as string,
        ...(!isEmpty(getSellerCustomer?.invite?.phone2)
          ? { phone2: getSellerCustomer?.invite?.phone2 }
          : {}),
        customerDetails: {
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
          id: getSellerCustomer?.id,
          inviteId: getSellerCustomer?.inviteId,
          distributorCode: getSellerCustomer?.distributorCode ?? '',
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
            (getSellerCustomer?.stateDetails?.stateCode as string) ?? '',
          countryCode: 'IN',
          cityName: getSellerCustomer?.cityName ?? '',
          grossCreditLimit: Number(getSellerCustomer?.grossCreditLimit),
          creditLimitPeriod: Number(getSellerCustomer?.creditLimitPeriod),
        },
        cfa: newCfaData,
      };

      createCustomerAPI({
        workspaceId: workspaceId,
        body: newCustomer,
      });
    } else {
      setIsLoading(false);
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.PLEASE_SELECT_DIVISIONS,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  };

  const onGoBack = () => {
    const itemsToRemove = selectedCfaDivisions.filter((selectedItem) =>
      allCFAsDivisionData.some((cfaItem) => cfaItem.id === selectedItem.id)
    );
    if (itemsToRemove.length > 0) {
      dispatch(removeCfaItem(itemsToRemove));
    }

    dispatch(updateAllSelectedItem({}));
    if (isFromAddProduct) {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
        screen: ZONOAPPROUTES.ADD_PRODUCT_SCREEN,
      });
    } else {
      navigation.navigate(ZONOAPPROUTES.CUSTOMER_FIRM_DETAILS_SCREEN, {
        initialPage: 2,
      });
    }
  };

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.PREVIEW_ADD_CFA}
        onGoBack={onGoBack}
        truncateText={false}
        headerTextWidth={ACTUAL_WIDTH * 0.8}
      />
      <View
        style={[
          globalStyles.flexRowAlCenter,
          globalStyles.pV7,
          globalStyles.pH12,
          globalStyles.bottomBorderR10,
          {
            backgroundColor: colors['lightTheme'].paleBlue,
            elevation: 5,
          },
        ]}
      >
        <SVGS.InfoIconBlue />
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            globalStyles.mL16,
            {
              color: colors['lightTheme'].cobaltBlue,
            },
          ]}
        >
          {Strings.SELECT_DIVISIONS}
        </Text>
      </View>
      <View style={[globalStyles.mT5]} />
      <FlatList
        data={allCFAsDivisionData}
        renderItem={({ item, index }) => (
          <CFAPreviewItem
            item={item}
            index={index}
            onDivisionPress={onDivisionPress}
            onRemovePress={onRemovePress}
            handleShowDivisionPress={onShowDivisionPress}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={() => (
          <EmptyStateView
            icon={<SVGS.NoProduct />}
            headerText={Strings.NO_CFAS}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          globalStyles.pH12,
          globalStyles.pT8,
          globalStyles.pB80,
        ]}
      />

      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom10,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={onAddCFAsPress}
          text={Strings.ADD_CFAs}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          isLoading={isLoading}
          disabled={selectedCfaDivisions.length === 0}
        />
      </View>
    </SafeAreaView>
  );
};
