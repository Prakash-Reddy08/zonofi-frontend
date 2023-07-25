import { MenuItem, TextField } from '@mui/material';
import {
  Button,
  DropDownOptions,
  SelectDropDown,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';

const mockDivisionSelectList: DropDownOptions[] = [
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

const mockDivisionList = [
  {
    divisionId: '6ad1fa40-09a0-4bc5-ac24-b5c907a9e62e',
    divisionName: 'Metabolics',
  },
  {
    divisionId: '4e23e247-b18f-4713-975a-7def508bc672',
    divisionName: 'Invicta',
  },
  {
    divisionId: 'cdd90f64-349a-481e-9e20-166636af7a90',
    divisionName: 'Diabetes Maximus',
  },
  {
    divisionId: '3b7e2eb1-b334-4a1e-8a2e-ed303ddb89f0',
    divisionName: 'Hospital Care',
  },
  {
    divisionId: '335a1a40-fca3-4613-ae0c-457fcd04362c',
    divisionName: 'Diabetes Primus',
  },
];
const mockCfasList = [
  {
    cfaIds: 'a6d3f403-2436-4546-b967-dcdeefed1084',
    cfaName: 'CFA-AHPL-HCS-Ghaziabad',
  },
  {
    cfaIds: 'd646bb65-aa4f-4dfc-82bd-edbd95201b98',
    cfaName: 'CFA AIL GHAZIABAD',
  },
  {
    cfaIds: '2127bf62-1e45-46ee-9e90-ca50dace37a6',
    cfaName: 'CFA-AHPL-HCS-NAGPUR',
  },
  {
    cfaIds: '59e667cc-e5f2-4d8f-81b2-92871fb7ad91',
    cfaName: 'CFA-AIL-NAGPUR',
  },
  {
    cfaIds: 'cada486f-07b5-4019-8e71-86e412bf7614',
    cfaName: 'CFA-AHPL-HCS-Mumbai',
  },
];

const salesDaysList = [
  {
    value: '10 Days',
    label: '10',
  },
  {
    value: '20 Days',
    label: '€',
  },
  {
    value: '30 Days',
    label: '30',
  },
  {
    value: '40 Days',
    label: '40',
  },
];

export const OrderGenerationForm = () => {
  const disable = false;
  const { theme } = useContext(ThemeContext);
  const [selectedIds, setSelectedIds] = useState<DropDownOptions>();
  const sx = {
    '& .MuiInputBase-root': {
      height: 38,
      color: theme.text.primary,
      fontSize: 16,
    },
    '& label': {
      '&.Mui-focused': {
        color: '#5281B0',
      },
      fontFamily: theme.fontConfig.bold.fontFamily,
      color: theme.text.primary,
      fontSize: 14,
    },
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderColor: '#5281B0',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#5281B0',
      },
    },
  };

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
        <TextField
          id="outlined-select-currency"
          select
          required
          label="Sales Days"
          defaultValue="30 Days"
          style={{
            width: '15%',
          }}
          sx={sx}
        >
          {salesDaysList.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Qty Multiplier"
          required
          defaultValue="1.5"
          style={{
            width: '15%',
          }}
          sx={sx}
        ></TextField>

        <Divider
          style={{
            backgroundColor: '#29346280',
            width: 1,
            height: 38,
          }}
        />

        <TextField
          className="cfa"
          label="CFA"
          select
          style={{
            width: '25%',
          }}
          InputLabelProps={{ shrink: true }}
          sx={sx}
        >
          {mockCfasList.map((option) => (
            <MenuItem key={option.cfaIds} value={option.cfaIds}>
              {option.cfaName}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Division"
          select
          style={{
            width: '25%',
          }}
          sx={sx}
          InputLabelProps={{ shrink: true }}
        >
          {mockDivisionList.map((option) => (
            <MenuItem key={option.divisionId} value={option.divisionId}>
              {option.divisionName}
            </MenuItem>
          ))}
        </TextField>
        {/* <View>
          <SelectDropDown
            title={'CFA Selection*'}
            optionList={mockDivisionSelectList}
            inlineView={true}
            onSelect={(id) =>
              setSelectedIds(mockDivisionSelectList.find((x) => x.id === id))
            }
            // @ts-ignore
            initialValue={''}
          />
        </View> */}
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
