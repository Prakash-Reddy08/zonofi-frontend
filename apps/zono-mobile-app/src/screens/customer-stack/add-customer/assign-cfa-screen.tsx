import { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import {
  getNewCustomerData,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  Location,
  dispatch,
  updateAllSelectedItem,
  getDivisionListData,
  getAllSelectedItems,
  updateShowDivisionIdsData,
} from '@zonofi/seller-rtk-store';
import {
  CustomerStackNavProps,
  TopHeader,
  colors,
  globalStyles,
  useGetHeaderText,
  Text,
  GradientButton,
  Strings,
  EmptyStateView,
  SVGS,
  CfaItemView,
  MODAL_TYPES,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { upperCase } from 'lodash';

export const AssignCfaScreen: React.FC<
  CustomerStackNavProps<'AssignCfaScreen'>
> = ({ navigation, route }) => {
  const { subHeaderText } = useGetHeaderText();
  const newCustomerInfo = useAppSelector(getNewCustomerData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchedKey = useAppSelector(getSearchKey) ?? '';
  const divisionData = useAppSelector(getDivisionListData);
  const allSelectedItems = useAppSelector(getAllSelectedItems);

  const [fetchCFAsLoaction, fetchCFAsLoactionResponse] =
    useLazyGetAllLocationsQuery();

  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const [cfasData, setCfasData] = useState<Location[]>([]);

  useEffect(() => {
    const params = {
      workspaceId,
      isNoCache: true,
      ...(searchedKey?.length > 2 && { searchKey: searchedKey }),
    };

    fetchCFAsLoaction(params);
  }, [searchedKey]);

  useEffect(() => {
    if (
      fetchCFAsLoactionResponse.isSuccess &&
      fetchCFAsLoactionResponse.data?.cfas
    ) {
      const cfasData = fetchCFAsLoactionResponse.data?.cfas;
      setCfasData(cfasData);
    }
  }, [fetchCFAsLoactionResponse, searchedKey]);

  const onItemPress = (item: Location) => {
    dispatch(updateAllSelectedItem(item));
  };

  const onAssignCfasPress = () => {
    const selectedCfaDivisionsData = allSelectedItems.map(
      (item: {
        id: string;
        supplierName: string;
        fulfillmentLocationCode: string;
      }) => {
        return {
          id: item.id,
          supplierName: item.supplierName,
          fulfillmentLocationCode: item.fulfillmentLocationCode,
          divisionData: divisionData.divisions.map((division) => ({
            ...division,
            isActive: division.isActive ?? true,
          })),
        };
      }
    );

    navigation.navigate(ZONOAPPROUTES.ASSIGN_DIVISION_SCREEN, {
      data: selectedCfaDivisionsData,
    });
    dispatch(updateShowDivisionIdsData({ items: allSelectedItems }));
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={'Assign CFA'}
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
          {`${upperCase('Assign CFA')}s`}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.mB16,
            { color: colors['lightTheme'].davysGrey },
          ]}
        >
          {`There is no default CFA, please select a CFA for this customer`}
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >{` ${newCustomerInfo?.contactName}. `}</Text>
        </Text>

        <FlatList
          data={cfasData}
          renderItem={({ item, index }) => (
            <CfaItemView
              item={item}
              index={index}
              isLast={index === cfasData?.length - 1}
              type={MODAL_TYPES.CFA_DIVISION}
              onItemPress={onItemPress}
              numberOfDivisions={divisionData?.totalRecords}
            />
          )}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[globalStyles.pB100]}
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
          onPress={onAssignCfasPress}
          text={`Assign ${allSelectedItems?.length} CFAs`}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={allSelectedItems?.length === 0}
          isLoading={false}
        />
      </View>
    </View>
  );
};
