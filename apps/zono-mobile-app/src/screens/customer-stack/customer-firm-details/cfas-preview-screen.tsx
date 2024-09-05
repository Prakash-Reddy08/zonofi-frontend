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
} from '@zonofi/seller-rtk-store';
import { isEmpty, isNull, isUndefined, uniqBy } from 'lodash';
import moment from 'moment';

interface CustomerCFAsPreviewScreenProps {
  navigation: any;
  route: any;
}

export const CustomerCFAsPreviewScreen: React.FC<
  CustomerCFAsPreviewScreenProps
> = ({ navigation, route }) => {
  //@ts-ignore
  const { data } = route.params;

  const [allCFAsDivisionData, setAllCFAsDivisionData] = useState<Location[]>(
    []
  );
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getCustomerDetails] = useLazySearchCustomerQuery();
  const [createCustomerAPI, createCustomerAPIResponse] =
    useCreateCustomerMutation();

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const updatedData = data.map((item: { divisionData: any }) => {
      const uniqueDivisions = uniqBy(item.divisionData, 'id');
      const divisionsWithAll = [
        { name: Strings.ALL_DIVISIONS, id: '0', isSelected: false },
        ...uniqueDivisions.map((subItem: any) => ({
          ...subItem,
          showDivision: false,
          isSelected: false,
        })),
      ];
      return { ...item, divisionData: divisionsWithAll };
    });
    setAllCFAsDivisionData(updatedData);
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

  const onDivisionPress = (
    item: DivisionDaum,
    index: number,
    cfaIndex: number
  ) => {
    setAllCFAsDivisionData((prevData) =>
      prevData.map((cfa, prevCfaIndex) => {
        if (prevCfaIndex === cfaIndex) {
          if (item?.id === '0') {
            const updatedDivisions =
              cfa?.divisionData &&
              cfa.divisionData.map((division: DivisionDaum) => ({
                ...division,
                isSelected: !item.isSelected,
              }));
            return { ...cfa, divisionData: updatedDivisions };
          } else {
            const updatedDivisions =
              cfa?.divisionData &&
              cfa.divisionData.map((division: DivisionDaum, divIndex: number) =>
                divIndex === index
                  ? { ...division, isSelected: !division.isSelected }
                  : division
              );
            return { ...cfa, divisionData: updatedDivisions };
          }
        }
        return cfa;
      })
    );
  };

  const onAddCFAsPress = () => {
    setIsLoading(true);
    const CfaData = allCFAsDivisionData
      ?.map((cfa) => ({
        cfaCode: cfa?.fulfillmentLocationCode,
        divisionCodes:
          cfa?.divisionData &&
          cfa.divisionData
            .filter((division) => division?.id !== '0' && division?.isSelected)
            .map((division) => ({ code: division?.code })),
      }))
      .filter((cfa) => cfa?.divisionCodes && cfa.divisionCodes.length > 0);

    const AvailableCfaData =
      getSellerCustomer?.cfa?.map((cfa) => ({
        cfaCode: cfa?.cfaCode,
        divisionCodes: cfa?.divisions?.map((division) => ({
          code: division?.code,
        })),
      })) ?? [];

    if (CfaData.length > 0) {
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
        cfa: [...AvailableCfaData, ...CfaData],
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
          message: `Please select the divisions required from a CFA`,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  };

  const onRemovePress = (item: any) => {
    const updatedData = allCFAsDivisionData.filter(
      (cfa) => cfa?.id !== item?.id
    );
    setAllCFAsDivisionData(updatedData);
    dispatch(updateAllSelectedItem(item));
  };

  const onShowDivisionPress = (index: number) => {
    setAllCFAsDivisionData((prevCfaData) =>
      prevCfaData.map((cfa, idx) => ({
        ...cfa,
        showDivision: idx === index ? !cfa.showDivision : false,
      }))
    );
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
        onGoBack={() => {
          navigation.navigate(ZONOAPPROUTES.CUSTOMER_FIRM_DETAILS_SCREEN, {
            initialPage: 2,
          });
        }}
        truncateText={false}
        headerTextWidth={ACTUAL_WIDTH * 0.8}
      />
      <View
        style={[
          globalStyles.flexRowAlCenter,
          globalStyles.pV7,
          globalStyles.pH16,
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
          globalStyles.pH16,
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
        />
      </View>
    </SafeAreaView>
  );
};
