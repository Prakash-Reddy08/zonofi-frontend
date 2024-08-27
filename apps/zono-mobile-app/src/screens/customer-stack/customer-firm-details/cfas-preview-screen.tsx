import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, FlatList } from 'react-native';
import {
  ACTUAL_WIDTH,
  CFAPreviewItem,
  EmptyStateView,
  GradientButton,
  SVGS,
  Strings,
  Text,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { uniqBy } from 'lodash';

interface CustomerCFAsPreviewScreenProps {
  navigation: any;
  route: any;
}

interface DivisionItem {
  id: number;
  name: string;
  isSelected: boolean;
}

interface CfaData {
  id: number;
  supplierName: string;
  divisionsWithAll: DivisionItem[];
}

export const CustomerCFAsPreviewScreen: React.FC<
  CustomerCFAsPreviewScreenProps
> = ({ navigation, route }) => {
  //@ts-ignore
  const { data } = route.params;

  const [allCFAsDivisionData, setAllCFAsDivisionData] = useState<CfaData[]>([]);

  useEffect(() => {
    const updatedData = data.map((item: { divisionData: any }) => {
      const uniqueDivisions = uniqBy(item.divisionData, 'id');
      const divisionsWithAll = [
        { name: Strings.ALL_DIVISIONS, id: 0, isSelected: false },
        ...uniqueDivisions.map((subItem: any) => ({
          ...subItem,
          isSelected: false,
        })),
      ];
      return { ...item, divisionsWithAll };
    });
    setAllCFAsDivisionData(updatedData);
  }, [data]);

  const onDivisionPress = (
    item: DivisionItem,
    index: number,
    cfaIndex: number
  ) => {
    setAllCFAsDivisionData((prevData) =>
      prevData.map((cfa, prevCfaIndex) => {
        if (prevCfaIndex === cfaIndex) {
          if (item.id === 0) {
            const updatedDivisions = cfa.divisionsWithAll.map(
              (division: any) => ({
                ...division,
                isSelected: !item.isSelected,
              })
            );
            return { ...cfa, divisionsWithAll: updatedDivisions };
          } else {
            const updatedDivisions = cfa.divisionsWithAll.map(
              (division: { isSelected: any }, divIndex: number) =>
                divIndex === index
                  ? { ...division, isSelected: !division.isSelected }
                  : division
            );
            return { ...cfa, divisionsWithAll: updatedDivisions };
          }
        }
        return cfa;
      })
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
        contentContainerStyle={[globalStyles.pH16, globalStyles.pV8]}
      />

      <View style={[globalStyles.pV10, globalStyles.pH16]}>
        <GradientButton
          onPress={() => {}}
          text={Strings.ADD_CFAs}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
        />
      </View>
    </SafeAreaView>
  );
};
