import React, {
  useContext,
  useState,
  useEffect,
  Dispatch,
  SetStateAction,
  useMemo,
} from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  RecommendedProductsParams,
  User,
  getPrincipalWorkspaceDetails,
  getUser,
  useAppSelector,
  useLazyGetUserQuery,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  DropDownOptions,
  InputField,
  SelectDropDown,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { Divider } from 'react-native-paper';
import { isEmpty } from 'lodash';

const mockDivisionList: DropDownOptions[] = [
  {
    id: '6ad1fa40-09a0-4bc5-ac24-b5c907a9e62e',
    mainText: 'Metabolics',
  },
  {
    id: '4e23e247-b18f-4713-975a-7def508bc672',
    mainText: 'Invicta',
  },
  {
    id: 'cdd90f64-349a-481e-9e20-166636af7a90',
    mainText: 'Diabetes Maximus',
  },
  {
    id: '3b7e2eb1-b334-4a1e-8a2e-ed303ddb89f0',
    mainText: 'Hospital Care',
  },
  {
    id: '335a1a40-fca3-4613-ae0c-457fcd04362c',
    mainText: 'Diabetes Primus',
  },
];

const mockCfasList = [
  {
    id: 'a6d3f403-2436-4546-b967-dcdeefed1084',
    mainText: 'CFA-AHPL-HCS-Ghaziabad',
  },
  {
    id: 'd646bb65-aa4f-4dfc-82bd-edbd95201b98',
    mainText: 'CFA AIL GHAZIABAD',
  },
  {
    id: '2127bf62-1e45-46ee-9e90-ca50dace37a6',
    mainText: 'CFA-AHPL-HCS-NAGPUR',
  },
  {
    id: '59e667cc-e5f2-4d8f-81b2-92871fb7ad91',
    mainText: 'CFA-AIL-NAGPUR',
  },
  {
    id: 'cada486f-07b5-4019-8e71-86e412bf7614',
    mainText: 'CFA-AHPL-HCS-Mumbai',
  },
];

const salesDaysList = [
  {
    mainText: '10 Days',
    id: '10',
  },
  {
    mainText: '20 Days',
    id: '20',
  },
  {
    mainText: '30 Days',
    id: '30',
  },
  {
    mainText: '40 Days',
    id: '40',
  },
  {
    mainText: '50 Days',
    id: '50',
  },
  {
    mainText: '60 Days',
    id: '60',
  },
  {
    mainText: '70 Days',
    id: '70',
  },
  {
    mainText: '80 Days',
    id: '80',
  },
  {
    mainText: '90 Days',
    id: '90',
  },
  {
    mainText: '100 Days',
    id: '100',
  },
  {
    mainText: '110 Days',
    id: '110',
  },
  {
    mainText: '120 Days',
    id: '120',
  },
  {
    mainText: '130 Days',
    id: '130',
  },
  {
    mainText: '140 Days',
    id: '140',
  },
  {
    mainText: '150 Days',
    id: '150',
  },
];
interface Props {
  getProducts: (params: RecommendedProductsParams) => void;
  selectedCfa: DropDownOptions | undefined;
  setSelectedCfa: Dispatch<SetStateAction<DropDownOptions | undefined>>;
  pageNo: number;
  pageSize: number;
}
export const OrderGenerationForm = ({
  getProducts,
  selectedCfa,
  setSelectedCfa,
  pageNo,
  pageSize,
}: Props) => {
  const [getUserInfo, getUserInfoResponse] = useLazyGetUserQuery();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [cfaList, setCfaList] = useState<DropDownOptions[]>([]);
  const [divisionList, setDivisionList] = useState<DropDownOptions[]>([]);
  // const isDisableButton = useMemo(() => isEmpty(selectedCfa), [selectedCfa]);
  const isDisableButton = false;
  const { theme } = useContext(ThemeContext);
  const [selectedDivision, setSelectedDivision] = useState<
    DropDownOptions | undefined
  >();

  const [selectedSalesDay, setSelectedSalesDay] = useState<
    DropDownOptions | undefined
  >(salesDaysList[2]);
  const [qtyMultiplier, setQtyMultiplier] = useState('1.5');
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

      setDivisionList(
        getUserInfoResponse.data?.customerCFADivisions
          ?.flatMap((cfa) => cfa.divisions)
          .map((division) => ({
            id: division.id,
            mainText: division.name,
          })) ?? []
      );
    }
  }, [getUserInfoResponse]);

  useEffect(() => {
    if (selectedCfa?.id) {
      getProducts({
        fulFillmentLocationId: selectedCfa?.id || '',
        inventoryDays: selectedSalesDay?.id || '',
        multiplier: qtyMultiplier,
        customerId: selectedPrincipal.inviteId,
        pageNo: pageNo,
        pageSize: pageSize,
      });
    }
  }, [pageNo, pageSize]);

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
            width: '15%',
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
            showCheckIcon={true}
          />
        </View>
        <View style={{ width: '15%', marginTop: 8 }}>
          <InputField
            labelStyle={{
              backgroundColor: '#F1EFE6',
            }}
            label="Qty Multiplier*"
            initialValue={qtyMultiplier}
            onChangeText={(text) => setQtyMultiplier(text)}
            inputHeight={38}
            isPadding={false}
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
            title={'CFA'}
            optionList={cfaList}
            inlineView={true}
            onSelect={(id) => setSelectedCfa(cfaList.find((x) => x.id === id))}
            inputHeight={38}
            showCheckIcon={true}
          />
        </View>
        <View style={{ width: '25%' }}>
          <SelectDropDown
            backgroundColor={'#F1EFE6'}
            title={'Division'}
            optionList={divisionList}
            inlineView={true}
            onSelect={(id) =>
              setSelectedDivision(divisionList.find((x) => x.id === id))
            }
            inputHeight={38}
            showCheckIcon={true}
          />
        </View>
      </View>

      <Button
        variant={isDisableButton ? 'plain' : 'gradient'}
        onPress={() => {
          getProducts({
            fulFillmentLocationId: selectedCfa?.id || '',
            inventoryDays: selectedSalesDay?.id || '',
            multiplier: qtyMultiplier,
            customerId: selectedPrincipal.inviteId,
            pageNo: 1,
            pageSize: 10,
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
        outerStyle={{
          width: '10%',
        }}
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          height: 38,
          borderRadius: 6,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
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
