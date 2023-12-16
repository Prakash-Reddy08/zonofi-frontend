import React, {
  useContext,
  useState,
  useEffect,
  Dispatch,
  SetStateAction,
} from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  RecommendedProductsBody,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetUserV2Query,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  CustomPopUp,
  DropDownOptions,
  InputField,
  SelectDropDown,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { salesDaysList } from './constant';
interface Props {
  pageNo?: number;
  pageSize?: number;
  getProducts: (params: RecommendedProductsBody) => void;
  selectedSalesDay: DropDownOptions | undefined;
  qtyMultiplier: string;
  selectedCfa: DropDownOptions | undefined;
  selectedDivision: DropDownOptions | undefined;
  setSelectedSalesDay: Dispatch<SetStateAction<DropDownOptions | undefined>>;
  setQtyMultiplier: Dispatch<SetStateAction<string>>;
  setSelectedCfa: Dispatch<SetStateAction<DropDownOptions | undefined>>;
  setSelectedDivision: Dispatch<SetStateAction<DropDownOptions | undefined>>;
}

const QtyMultiplierPopup = () => {
  const { theme } = useContext(ThemeContext);
  const [info, setInfo] = useState(false);
  const title = 'QUANTITY MULTIPLIER';
  const details =
    'A factor to adjust inventory levels, considering factors like demand changes, supplier consistency, and seasonal trends.';
  return (
    <CustomPopUp
      icon={
        <Icon
          type={'material'}
          name={'info'}
          color={info ? colors.steelBlue.color : colors.manatee.color}
          style={{
            fontSize: 20,
          }}
        />
      }
      event="hover"
      arrow={true}
      color={theme.primary}
      onOpen={() => setInfo(true)}
      onClose={() => setInfo(false)}
      content={
        <View
          style={[
            { backgroundColor: theme.primary },
            {
              padding: 10,
              width: 250,
              shadowColor: colors.black.color,
              shadowOpacity: 0.08,
              shadowRadius: 12,
              shadowOffset: { height: 4, width: 0 },
            },
          ]}
        >
          <Text
            style={[
              {
                ...theme.fontConfig.bold,
                color: theme.filter.text,
              },
              { letterSpacing: 1, fontSize: 10 },
            ]}
          >
            {title}
          </Text>
          <Text
            style={{
              ...theme.fontConfig.regular,
              color: theme.text.primary,
              fontSize: 16,
              paddingTop: 12,
            }}
          >
            {details}
          </Text>
        </View>
      }
    />
  );
};

export const OrderGenerationForm = ({
  getProducts,
  selectedSalesDay,
  qtyMultiplier,
  selectedCfa,
  selectedDivision,
  setSelectedSalesDay,
  setQtyMultiplier,
  setSelectedCfa,
  setSelectedDivision,
}: Props) => {
  const { theme } = useContext(ThemeContext);
  const [getUserInfo, getUserInfoResponse] = useLazyGetUserV2Query();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [cfaList, setCfaList] = useState<DropDownOptions[]>([]);
  const [divisionList, setDivisionList] = useState<DropDownOptions[]>([]);

  const isDisableButton = false;

  useEffect(() => {
    getUserInfo({
      sellerWorkspaceId: selectedPrincipal?.sellerId,
      includeCFA: true,
    });
  }, []);

  useEffect(() => {
    if (getUserInfoResponse?.isSuccess) {
      setCfaList(
        getUserInfoResponse.data?.customerCFADivisions?.map((cfa) => ({
          id: cfa.id,
          mainText: cfa.name,
        })) ?? []
      );

      let temp =
        getUserInfoResponse.data?.customerCFADivisions
          ?.flatMap((cfa) => cfa.divisions)
          .map((division) => ({
            id: division.id,
            mainText: division.name,
          })) ?? [];

      setDivisionList(
        Object.values(
          temp.reduce((acc, obj) => ({ ...acc, [obj.id]: obj }), {})
        ) ?? []
      );
    }
  }, [getUserInfoResponse]);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: '#F1EFE6',
          borderColor: theme.table.highlight,
          borderBottomWidth: 2,
          borderTopWidth: 2,
        },
      ]}
    >
      <View style={styles.inputFields}>
        <Text
          numberOfLines={2}
          style={{
            color: theme.text.primary,
            fontFamily: theme.fontConfig.bold.fontFamily,
            fontSize: 16,
            width: '14%',
          }}
        >
          Get Recommended Products based on
        </Text>

        <View style={{ width: '15%' }}>
          <SelectDropDown
            backgroundColor={'#F1EFE6'}
            title={'Sales Days*'}
            optionList={salesDaysList}
            inlineView={true}
            onSelect={(id) =>
              setSelectedSalesDay(salesDaysList.find((x) => x.id === id))
            }
            inputHeight={38}
            initialValue={selectedSalesDay ? [selectedSalesDay] : null}
          />
        </View>
        <View style={{ width: '15%', marginTop: 8 }}>
          <InputField
            labelStyle={{
              backgroundColor: '#F1EFE6',
              fontSize: 16,
              ...theme.fontConfig.bold,
              color: colors.eerieBlack.teritiary,
            }}
            label="Qty Multiplier*"
            initialValue={qtyMultiplier}
            onChangeText={(text) => setQtyMultiplier(text)}
            inputHeight={38}
            isPadding={false}
            IconComponent={<QtyMultiplierPopup />}
            textStyle={{
              fontSize: 16,
            }}
          />
        </View>
        <Divider
          style={{
            backgroundColor: '#29346280',
            width: 1,
            height: 38,
          }}
        />
        <View style={{ width: '25%' }}>
          <SelectDropDown
            backgroundColor={'#F1EFE6'}
            title={selectedCfa ? 'CFA' : 'Select CFA'}
            optionList={cfaList}
            inlineView={true}
            onSelect={(id) => setSelectedCfa(cfaList.find((x) => x.id === id))}
            inputHeight={38}
          />
        </View>
        <View style={{ width: '25%' }}>
          <SelectDropDown
            backgroundColor={'#F1EFE6'}
            title={selectedDivision ? 'Division' : 'Select Division'}
            optionList={divisionList}
            inlineView={true}
            onSelect={(id) =>
              setSelectedDivision(divisionList.find((x) => x.id === id))
            }
            inputHeight={38}
          />
        </View>
      </View>

      <Button
        variant={isDisableButton ? 'plain' : 'gradient'}
        onPress={() => {
          getProducts({
            fulFillmentLocationId: selectedCfa?.id || '',
            inventoryDays: Number(selectedSalesDay?.id),
            multiplier: Number(qtyMultiplier),
            customerId: selectedPrincipal.inviteId,
            divisionIds: selectedDivision?.id ? [selectedDivision?.id] : [],
          });
        }}
        disabled={isDisableButton}
        gradientColors={Object.values(theme.gradientButton)}
        plainColor={theme.disabledButton.background}
        text="Generate"
        textStyle={[
          {
            fontSize: 16,
            textAlign: 'center',
          },
          {
            ...theme.fontConfig.bold,
            color: isDisableButton
              ? theme.disabledButton.text
              : colors.white.color,
          },
        ]}
        outerStyle={
          {
            // width: 200,
          }
        }
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          height: 50,
          // marginRight: 10,
          width: 170,
          borderRadius: 6,
        }}
      />
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingVertical: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  inputFields: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
    width: '80%',
  },
});
