import React from 'react';
import { FlatList, View } from 'react-native';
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
  useDivisionData,
  ScreenWrapper,
  Divider,
} from '@zonofi/zono-app';
import { isIos } from '@zonofi/common';

export const AssignDivisionScreen: React.FC<
  CustomerStackNavProps<'AssignDivisionScreen'>
> = ({ navigation, route }) => {
  const { data } = route?.params ?? {};
  const { subHeaderText } = useGetHeaderText();

  const {
    cfaDivisionData,
    onDivisionPress,
    onRemovePress,
    onShowDivisionPress,
    onAddCustomer,
    isLoading,
  } = useDivisionData(data);

  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <TopHeader
        headerText={Strings.ASSIGN_DIVISION}
        onGoBack={onGoBack}
        subHeaderText={subHeaderText}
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
          {`${getMetricValue(cfaDivisionData?.length)} ${Strings.CFAS}`}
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
          isIos() ? globalStyles.posBottom0 : globalStyles.posBottom20,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={onAddCustomer}
          text={Strings.ADD_CUSTOMER}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={cfaDivisionData?.length === 0}
          isLoading={isLoading}
        />
      </View>
    </ScreenWrapper>
  );
};
