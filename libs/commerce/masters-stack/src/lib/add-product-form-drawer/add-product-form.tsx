import React, { useContext, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { MenuItem, Select, TextField } from '@mui/material';
import { StyleSheet } from 'react-native';
import { ThemeContext } from '@zonofi/shared';

interface TextInputProps {
  label: string;
  name: string;
}
interface SelectInputProps {
  label: string;
  name: string;
  value: string;
  items: Item[];
}
interface Item {
  label: string;
  value: any;
}
interface SectionProps {
  content: any[];
}
interface ProductDetails {
  title: string;
  description: string;
  upc: string;
  hsn: string;
  division: string;
  collection: string;
}

export const AddProductForm: React.FC<any> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [productDetails, setProductDetails] = useState<ProductDetails>({
    title: '',
    description: '',
    upc: '',
    hsn: '',
    division: '',
    collection: '',
  });

  const onChangeText = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
    name: string
  ) => {
    let details = { ...productDetails };
    //@ts-ignore
    details[name] = e.target.value;
    setProductDetails(details);
  };
  const onSelect = () => {};

  const Section = ({ content }: SectionProps) => {
    return (
      <View style={{ ...styles.section }}>
        {content?.map((item: any) => {
          return item;
        })}
      </View>
    );
  };

  const TextInput = ({ label, name }: TextInputProps) => {
    return (
      <TextField
        variant="outlined"
        inputProps={{ style: { fontSize: 12 } }}
        InputLabelProps={{ style: { fontSize: 12 } }}
        label={label}
        name={name}
        onChange={(e) => onChangeText(e, name)}
        style={{
          ...styles.textInput,
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
      />
    );
  };

  const DropDownInput = ({ label, value, name, items }: SelectInputProps) => {
    return (
      <Select
        label={label}
        value={value}
        name={name}
        inputProps={{ style: { fontSize: 12 } }}
        onChange={onSelect}
        style={{
          ...styles.dropdownInput,
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
      >
        {/* {items?.map((item) => {
          return <MenuItem value={item?.value}>{item?.label}</MenuItem>;
        })} */}
      </Select>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Section
        content={[<TextInput name={'title'} label={'Product Title'} />]}
      />
      <Section
        content={[<TextInput name={'description'} label={'Description'} />]}
      />
      <Section
        content={[
          <TextInput name={'upc'} label={'UPC'} />,
          <TextInput name={'hsn'} label={'HSN Code'} />,
        ]}
      />
      <Section
        content={[
          <TextInput name={'division'} label={'Division'} />,
          //   <TextInput name={'collections'} label={'Collections'} />,
          <DropDownInput
            name={'collections'}
            label={'Collections'}
            value={'value'}
            items={[
              { label: 'Item 1', value: 'item 1' },
              { label: 'Item 2', value: 'item 2' },
              { label: 'Item 3', value: 'item 3' },
            ]}
          />,
        ]}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    flex: 1,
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
  },
});
