import { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import {
  DivisionDaum,
  dispatch,
  updateSelectedCfaWithDivisions,
  Location,
  removeCfaItem,
  updateShowDivisionIdsData,
  useAppSelector,
  getNewCustomerData,
  getWorkspaceId,
  getSelectedCfaWithDivisions,
  useAddCustomersMutation,
  showToast,
  ErrorVariants,
  useGetLoggedInUserType,
  updateAllSelectedItem,
} from '@zonofi/seller-rtk-store';
import {
  CustomerStackNavProps,
  TopHeader,
  colors,
  globalStyles,
  useGetHeaderText,
  Text,
  getMetricValue,
  CFAPreviewItem,
  EmptyStateView,
  SVGS,
  Strings,
  GradientButton,
  handleCustomerCreation,
} from '@zonofi/zono-app';

export const AssignDivisionScreen: React.FC<
  CustomerStackNavProps<'AssignDivisionScreen'>
> = ({ navigation, route }) => {
  const { data } = route?.params ?? {};
  const { subHeaderText } = useGetHeaderText();
  const newCustomerInfo = useAppSelector(getNewCustomerData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedCfaDivisions = useAppSelector(getSelectedCfaWithDivisions);
  const loggedInUserType = useGetLoggedInUserType();

  const [createCustomersAPI, createCustomersAPIResponse] =
    useAddCustomersMutation();

  const [cfaDivisionData, setCfaDivisionData] = useState<Location[]>([]);

  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  useEffect(() => {
    if (data.length > 0) {
      setCfaDivisionData(data);
    }
  }, []);

  const onDivisionPress = (cfa: Location, division: DivisionDaum) => {
    dispatch(
      updateSelectedCfaWithDivisions({
        cfa,
        division,
        type: 'single',
      })
    );
  };

  const onRemovePress = (item: Location) => {
    const updatedData = cfaDivisionData.filter((cfa) => cfa?.id !== item?.id);
    dispatch(removeCfaItem(item));
    dispatch(updateAllSelectedItem(item));
    setCfaDivisionData(updatedData);
  };

  const onShowDivisionPress = (item: Location) => {
    dispatch(updateShowDivisionIdsData({ idToCheck: item.id }));
  };

  const onAddCustomer = () => {
    const newCfaData = selectedCfaDivisions.map((cfa) => ({
      cfaCode: cfa.fulfillmentLocationCode,
      divisionCodes: cfa.division
        .filter((division) => division.id !== '0' && division.code !== '')
        .map((division) => ({
          code: division.code,
        })),
    }));
    
    const newCustomer = {
      senderWorkspaceId: workspaceId,
      phone: '091' + (newCustomerInfo?.mobile || ''),
      customerDetails: {
        name: newCustomerInfo?.contactName,
        companyName: newCustomerInfo?.firmName,
        telephone: '091' + newCustomerInfo?.mobile,
        customerCode: newCustomerInfo?.customerCode,
      },
      cfa: newCfaData,
    };

    if (
      newCfaData.length > 0 &&
      newCfaData.every((cfa) => cfa.divisionCodes.length > 0)
    ) {
      createCustomersAPI({
        sellerWorkspaceId: workspaceId,
        customers: [newCustomer],
      });
    } else {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SELECT_CFAS_DIVISION,
          responseStatus: 'ERROR',
          type: ErrorVariants.DANGER,
        })
      );
    }
  };

  useEffect(() => {
    handleCustomerCreation(
      createCustomersAPIResponse,
      navigation,
      loggedInUserType
    );
  }, [createCustomersAPIResponse]);

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={'Assign Division'}
        onGoBack={onGoBack}
        subHeaderText={subHeaderText}
      />

      <View style={[globalStyles.flex1, globalStyles.p16]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mB8,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {`${getMetricValue(cfaDivisionData?.length)} CFAs`}
        </Text>

        <FlatList
          data={cfaDivisionData}
          renderItem={({ item, index }) => (
            <CFAPreviewItem
              item={item}
              index={index}
              onDivisionPress={onDivisionPress}
              onRemovePress={onRemovePress}
              handleShowDivisionPress={onShowDivisionPress}
            />
          )}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={() => (
            <EmptyStateView
              headerText={Strings.NO_CFAS}
              icon={<SVGS.NoProduct />}
            />
          )}
        />
      </View>
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom12,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={onAddCustomer}
          text={Strings.ADD_CUSTOMER}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={cfaDivisionData?.length === 0}
          isLoading={createCustomersAPIResponse.isLoading}
        />
      </View>
    </View>
  );
};
