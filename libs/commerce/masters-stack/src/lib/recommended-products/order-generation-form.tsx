import {
  Button,
  DropDownOptions,
  InputField,
  SelectDropDown,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';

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
];

export const OrderGenerationForm = () => {
  const disable = false;
  const { theme } = useContext(ThemeContext);
  const [selectedDivision, setSelectedDivision] = useState<
    DropDownOptions | undefined
  >();
  const [selectedCfa, setSelectedCfa] = useState<DropDownOptions | undefined>();
  const [selectedSalesDay, setSelectedSalesDay] = useState<
    DropDownOptions | undefined
  >(salesDaysList[2]);
  const [qtyMultiplier, setQtyMultiplier] = useState('1.5');

  console.log('selectedDivision ', selectedDivision);
  console.log('selectedCfa ', selectedCfa);
  console.log('selectedSalesDay ', selectedSalesDay);
  console.log('qtyMultiplier ', qtyMultiplier);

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
            showCheckIcon={false}
          />
        </View>
        <View style={{ width: '15%' }}>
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
            optionList={mockCfasList}
            inlineView={true}
            onSelect={(id) =>
              setSelectedCfa(mockCfasList.find((x) => x.id === id))
            }
            inputHeight={38}
            showCheckIcon={false}
          />
        </View>
        <View style={{ width: '25%' }}>
          <SelectDropDown
            backgroundColor={'#F1EFE6'}
            title={'Division'}
            optionList={mockDivisionList}
            inlineView={true}
            onSelect={(id) =>
              setSelectedDivision(mockDivisionList.find((x) => x.id === id))
            }
            inputHeight={38}
            showCheckIcon={false}
          />
        </View>
      </View>

      <Button
        variant={disable ? 'plain' : 'gradient'}
        onPress={() => {
          // Todo
        }}
        disabled={disable}
        gradientColors={Object.values(theme.gradientButton)}
        plainColor={theme.disabledButton.background}
        text="Generate"
        textStyle={{
          ...theme.fontConfig.bold,
          color: disable ? theme.disabledButton.text : colors.white.color,
          fontSize: 16,
        }}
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
    padding: 20,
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
