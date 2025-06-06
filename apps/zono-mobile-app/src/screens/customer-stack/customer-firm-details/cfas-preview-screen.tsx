import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import {
  ACTUAL_WIDTH,
  CFAPreviewItem,
  EmptyStateView,
  GradientButton,
  SVGS,
  ScreenWrapper,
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
  useLazySearchCustomerQuery,
  Location,
  DivisionDaum,
  updateAllSelectedItem,
  updateSelectedCfaWithDivisions,
  getSelectedCfaWithDivisions,
  removeCfaItem,
  updateShowDivisionIdsData,
  ErrorVariants,
  useOrgsUpdateCustomersMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { CustomerStackNavProps } from '@zonofi/zono-app';

export const CustomerCFAsPreviewScreen: React.FC<
  CustomerStackNavProps<'CustomerCFAsPreviewScreen'>
> = ({ navigation, route }) => {
  //@ts-ignore
  const { data } = route.params ?? {};
  const [allCFAsDivisionData, setAllCFAsDivisionData] = useState<Location[]>(
    []
  );
  const getCustomer = useAppSelector(getSellerCustomerDetail);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedCfaDivisions = useAppSelector(getSelectedCfaWithDivisions);

  const [getCustomerDetails] = useLazySearchCustomerQuery();
  const [updateCustomerAPI, updateCustomerResponse] =
    useOrgsUpdateCustomersMutation();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setAllCFAsDivisionData(data);
  }, [data]);

  useEffect(() => {
    if (updateCustomerResponse.isSuccess && updateCustomerResponse.data) {
      getCustomerDetails({
        workspaceId: workspaceId,
        inviteId: String(getCustomer?.inviteId),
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
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else if (updateCustomerResponse.isError) {
      setIsLoading(false);
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SOMETHING_WENT_WRONG,
          responseStatus: 'ERROR',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [updateCustomerResponse]);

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
    const newCfaData = selectedCfaDivisions.map((cfa) => ({
      cfaCode: cfa.fulfillmentLocationCode,
      divisionCodes: cfa.division
        .filter((division) => division.id !== '0' && division.code !== '')
        .map((division) => ({
          code: division.code,
        })),
    }));
    console.log('newCfaData-=-=-=-=-=-=-<>>>>>1', newCfaData);
    console.log('getCustomer-=-=-=-=-=-=-<>>>>>1', getCustomer);

    const existingCfaCodes = getCustomer?.cfa?.map((cfa) => cfa?.cfaCode);
    console.log('existingCfaCodes-=-=-=-=-=-=-<>>>>>2', existingCfaCodes);

    const hasNewCfa = newCfaData?.some(
      (cfa) => !existingCfaCodes?.includes(cfa?.cfaCode)
    );
    console.log('hasNewCfa-=-=-=-=-=-=-<>>>>>3', hasNewCfa);

    if (hasNewCfa) {
      const newCustomer: CreateCustomerRequest = {
        senderWorkspaceId: workspaceId,
        phone: getCustomer?.invite?.phone as string,
        inviteId: String(getCustomer?.inviteId),
        ...(!isEmpty(getCustomer?.invite?.phone2)
          ? { phone2: getCustomer?.invite?.phone2 }
          : {}),
        customerDetails: {
          shippingAddress: {
            countryCode: 'IN',
          },
        },
        cfa: newCfaData,
      };

      updateCustomerAPI({
        workspaceId: workspaceId,
        body: newCustomer,
        inviteId: String(getCustomer?.inviteId),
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
    navigation.navigate(ZONOAPPROUTES.CUSTOMER_FIRM_DETAILS_SCREEN, {
      initialPage: 2,
    });
  };

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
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
    </ScreenWrapper>
  );
};
