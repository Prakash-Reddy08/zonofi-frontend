import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
} from '@mui/material';
import { DrawerTab, SVGS, TabNavigator } from '@zonofi/commerce-design-system';
import { Button, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext, useMemo, useState } from 'react';
import { Text } from 'react-native';
import { ScrollView, StyleSheet, View } from 'react-native';

interface TextInputProps {
  label: string;
  name: string;
  value: string;
  required?: boolean;
}

interface AddDivisionFormProps {
  setFormEdited: (val: boolean) => any;
  closeDrawer: (refreshList: boolean) => void;
}

interface DivisionDetails {
  name: string;
  code: string;
  headerDivision: string;
}

interface Item {
  label: string;
  value: any;
}

interface SelectInputProps {
  label: string;
  name: string;
  value: string;
  items: Item[];
  required?: boolean;
}

export const AddDivisionForm: React.FC<AddDivisionFormProps> = ({
  setFormEdited,
  closeDrawer,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [divisionDetails, setDivisionDetails] = useState<DivisionDetails>({
    name: '',
    code: '',
    headerDivision: '',
  });

  const onChangeText = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
    name: string
  ) => {
    setFormEdited(true);
    setDivisionDetails((prevState) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
  };

  const onSelect = (e: SelectChangeEvent<string>, name: string) => {
    setFormEdited(true);
    setDivisionDetails((prevState) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
  };

  const blockTitle = (title: string) => {
    return (
      <Text
        style={{
          ...styles.blockTitle,
          ...theme.fontConfig.bold,
        }}
      >
        {title}
      </Text>
    );
  };

  const textInput = ({
    label,
    name,
    value,
    required = false,
  }: TextInputProps) => {
    return (
      <TextField
        variant="outlined"
        inputProps={{ style: { fontSize: 13 } }}
        InputLabelProps={{ style: { fontSize: 13 } }}
        label={label}
        name={name}
        value={value}
        id={name}
        key={name}
        required={required}
        onChange={(e) => onChangeText(e, name)}
        style={{
          ...styles.textInput,
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
      />
    );
  };

  const dropDownInput = ({
    label,
    value,
    name,
    items = [],
    required,
  }: SelectInputProps) => {
    return (
      <FormControl
        style={{
          ...styles.dropdownInput,
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
        required={required}
      >
        <InputLabel id="dropdown-label" style={{ fontSize: 13 }}>
          {label}
        </InputLabel>
        <Select
          labelId="dropdown-label"
          label={label}
          value={value}
          name={name}
          id={name}
          key={name}
          onChange={(e) => onSelect(e, name)}
          style={{
            fontSize: 13,
          }}
          MenuProps={{
            style: { zIndex: 99999 },
          }}
        >
          {items?.map((item) => {
            return (
              <MenuItem value={item?.value} style={{ fontSize: 13 }}>
                {item?.label}
              </MenuItem>
            );
          })}
        </Select>
      </FormControl>
    );
  };

  const formOne = () => {
    return (
      <ScrollView style={styles.container}>
        <View style={{ ...styles.block }}>
          {blockTitle('Division Details')}
          <View style={{ ...styles.section }}>
            {textInput({
              name: 'name',
              label: 'Division Name',
              value: divisionDetails?.name,
              required: true,
            })}
          </View>

          <View style={{ ...styles.section }}>
            {textInput({
              name: 'code',
              label: 'Division Code',
              value: divisionDetails?.code,
              required: true,
            })}
          </View>
          <View style={{ ...styles.section }}>
            {dropDownInput({
              name: 'headerDivision',
              label: 'Header Division',
              value: divisionDetails?.headerDivision,
              items: [
                { label: 'Item 1', value: 'item 1' },
                { label: 'Item 2', value: 'item 2' },
                { label: 'Item 3', value: 'item 3' },
              ],
            })}
          </View>
        </View>
      </ScrollView>
    );
  };

  const tabs = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Details"
          icon={
            focus ? <img src={SVGS.DetailsGreen} /> : <img src={SVGS.Details} />
          }
        />
      ),
      tabView: formOne(),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Add Products"
          icon={
            focus ? (
              <img src={SVGS.OtherInfoGreen} />
            ) : (
              <img src={SVGS.OtherInfo} />
            )
          }
        />
      ),
      tabView: <ScrollView></ScrollView>,
    },
  ];

  const isBtnDisabled = useMemo(() => {
    return true;
  }, []);

  const onSubmit = () => {};

  console.log('divisionDetails: ', divisionDetails);

  return (
    <>
      <TabNavigator TabList={tabs} />
      <Button
        text={false ? 'Please Wait...' : 'Save'}
        variant={!isBtnDisabled ? 'gradient' : 'plain'}
        plainColor={colors.chineseWhite.primary}
        gradientColors={Object.values(theme.gradientButton)}
        onPress={onSubmit}
        disabled={isBtnDisabled}
        textStyle={{
          ...theme.fontConfig.regular,
          textAlign: 'center',
          fontSize: 16,
          color: colors.white.color,
        }}
        outerStyle={{
          ...styles.btnOuter,
        }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingVertical: 20,
    flex: 1,
  },
  block: {
    // borderBottomWidth: 1,
    // borderBottomColor: colors.grey.color,
    paddingBottom: 25,
    marginBottom: 25,
  },
  blockTitle: {
    fontSize: 16,
    marginBottom: 25,
    marginLeft: 5,
  },
  section: {
    flex: 1,
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 15,
  },
  textInput: {
    flex: 1,
    marginLeft: 5,
    marginRight: 5,
  },
  dropdownInput: {
    flex: 1,
    marginLeft: 5,
    marginRight: 5,
    fontSize: 13,
  },
  btnOuter: {
    paddingHorizontal: 15,
    marginVertical: 10,
    paddingTop: 10,
    shadowColor: '#000000',
    shadowOffset: { height: -6, width: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
  },
});
