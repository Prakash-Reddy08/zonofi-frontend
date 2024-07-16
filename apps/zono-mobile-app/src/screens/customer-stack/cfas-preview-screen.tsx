import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import {
  EmptyStateView,
  GradientButton,
  SVGS,
  Strings,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { uniqBy } from 'lodash';

interface CustomerCFAsPreviewScreenProps {
  navigation: any;
}

interface Division {
  id: number;
  name: string;
  isSelected: boolean;
}

interface CFA {
  id: number;
  supplierName: string;
  divisionsWithAll: Division[];
}

export const CustomerCFAsPreviewScreen: React.FC<
  CustomerCFAsPreviewScreenProps
> = (props) => {
  const { navigation } = props;
  const route = useRoute();
  //@ts-ignore
  const { data } = route.params;

  const [allCFAsDivisionData, setAllCFAsDivisionData] = useState([]);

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

  const onDivisionPress = (item: Division, index: number, cfaIndex: number) => {
    setAllCFAsDivisionData((prevData) =>
      prevData.map((cfa, prevCfaIndex) => {
        if (prevCfaIndex === cfaIndex) {
          if (item.id === 0) {
            const updatedDivisions = cfa.divisionsWithAll.map(
              (division: any) => ({
                ...division,
                isSelected: !division.isSelected,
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

  const renderDivisionItem = (division: Division[], cfaindex: number) => {
    return (
      <>
        {division.map((item, index) => (
          <TouchableOpacity
            key={item?.name}
            activeOpacity={0.7}
            style={globalStyles.m4}
            onPress={() => {
              onDivisionPress(item, index, cfaindex);
            }}
          >
            <View
              style={[
                globalStyles.pH8,
                globalStyles.pV6,
                globalStyles.borderRd6,
                globalStyles.flexRowAlCenter,
                {
                  backgroundColor: item?.isSelected
                    ? colors['lightTheme'].background
                    : colors['lightTheme'].cerulean,
                },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium13,
                  {
                    color: item?.isSelected
                      ? colors['lightTheme'].secondaryTextBlack
                      : colors['lightTheme'].brandiesBlue,
                  },
                ]}
              >
                {item?.name}
              </Text>
              <View style={globalStyles.mL5}>
                <Icon
                  type="feather"
                  name={item?.isSelected ? 'x-circle' : 'plus-circle'}
                  color={
                    item?.isSelected
                      ? colors['lightTheme'].secondaryTextBlack
                      : colors['lightTheme'].brandiesBlue
                  }
                  size={14}
                />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </>
    );
  };

  const renderItem = ({ item, index }: { item: CFA; index: number }) => {
    return (
      <View key={item?.id} style={[globalStyles.mB8]}>
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.p16,
            globalStyles.pT20,
            globalStyles.borderRdTop12,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <View style={globalStyles.flexRowAlCenter}>
            <Icon
              type="feather"
              name="map-pin"
              color={colors['lightTheme'].secondaryTextBlack}
              size={16}
            />
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                globalStyles.mL8,
                { color: colors['lightTheme'].secondaryTextBlack },
              ]}
            >
              {item?.supplierName}
            </Text>
          </View>
        </View>
        <Divider style={globalStyles.divider} />
        <View
          style={[
            globalStyles.pV16,
            globalStyles.flexRow,
            globalStyles.flexWrap,
            globalStyles.pH12,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          {renderDivisionItem(item?.divisionsWithAll, index)}
        </View>
        <Divider style={globalStyles.divider} />

        <View
          style={[
            globalStyles.borderRdBottom12,
            globalStyles.p16,
            {
              backgroundColor: colors['lightTheme'].white,
              alignItems: 'flex-end',
            },
          ]}
        >
          <TouchableOpacity activeOpacity={0.7}>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].red70Opacity },
              ]}
            >
              {Strings.REMOVE_CFA}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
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
        renderItem={renderItem}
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
