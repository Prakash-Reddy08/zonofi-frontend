import { useEffect, useState } from 'react';
import { BackHandler, FlatList, View } from 'react-native';
import {
  getNewCustomerData,
  useAppSelector,
  getDivisionListData,
  getAllSelectedItems,
} from '@zonofi/seller-rtk-store';
import {
  CustomerStackNavProps,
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
  useCfaData,
  CampaignCustomerLoader,
  SearchableHeader,
  getMetricValue,
  ScreenWrapper,
  Divider,
} from '@zonofi/zono-app';
import { upperCase } from 'lodash';
import { isIos } from '@zonofi/common';

export const AssignCfaScreen: React.FC<
  CustomerStackNavProps<'AssignCfaScreen'>
> = ({ navigation, route }) => {
  const { subHeaderText } = useGetHeaderText();
  const newCustomerInfo = useAppSelector(getNewCustomerData);
  const divisionData = useAppSelector(getDivisionListData);
  const allSelectedItems = useAppSelector(getAllSelectedItems);

  const [showSearch, setShowSearch] = useState(false);

  const { cfasData, isLoading, onItemPress, onAssignCfasPress } = useCfaData();

  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  useEffect(() => {
    const backAction = () => {
      if (showSearch) {
        setShowSearch(false);
      } else {
        onGoBack();
      }
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [showSearch]);

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <SearchableHeader
        headerText={Strings.ASSIGN_CFA}
        onGoBack={onGoBack}
        subHeaderText={subHeaderText}
        onSearchClick={() => setShowSearch(!showSearch)}
        placeholder={Strings.SEARCH_CFAs}
        showSearch={showSearch}
      />
      <Divider style={{ backgroundColor: colors['lightTheme'].mistGray }} />

      <View style={[globalStyles.flex1, globalStyles.p16]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mB8,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {`${upperCase(Strings.ASSIGN_CFA)}s`}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.mB16,
            { color: colors['lightTheme'].davysGrey },
          ]}
        >
          {Strings.NO_DEFAULT_CFA}
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >{` ${newCustomerInfo?.contactName}. `}</Text>
        </Text>

        {isLoading ? (
          <CampaignCustomerLoader
            containerStyle={{ ...globalStyles.borderRdTop12 }}
          />
        ) : (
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
        )}
      </View>

      <View
        style={[
          globalStyles.posAbsolute,
          isIos() ? globalStyles.posBottom0 : globalStyles.posBottom20,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={onAssignCfasPress}
          text={`${Strings.ASSIGN} ${getMetricValue(
            allSelectedItems?.length
          )} ${Strings.CFAS}`}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={allSelectedItems?.length === 0}
          isLoading={false}
        />
      </View>
    </ScreenWrapper>
  );
};
