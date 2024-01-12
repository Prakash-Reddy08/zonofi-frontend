import React, { useContext, useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { MenuItem, Select, TextField } from '@mui/material';
import { StyleSheet } from 'react-native';
import { Button, ThemeContext, colors } from '@zonofi/shared';
import { Text } from 'react-native';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  usePostProductDetailsMutation,
} from '@zonofi/seller-rtk-store';

interface TextInputProps {
  label: string;
  name: string;
  value: string;
  required?: boolean;
}

interface SelectInputProps {
  label: string;
  name: string;
  value: string;
  items: Item[];
  required?: boolean;
}

interface Item {
  label: string;
  value: any;
}

interface SchemeDetails {
  title: string;
  sku: string;
  upc: string;
  code: string;
  pts: string;
  ptr: string;
  mrp: string;
  uom: string;
  packSize: string;
  boxQty: string;
  minQty: string;
  maxQty: string;
  discount: string;
}

export const AddSchemeForm: React.FC<any> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [schemeDetails, setSchemeDetails] = useState<SchemeDetails>({
    title: '',
    sku: '',
    upc: '',
    code: '',
    pts: '',
    ptr: '',
    mrp: '',
    uom: '',
    packSize: '',
    boxQty: '',
    minQty: '',
    maxQty: '',
    discount: '',
  });
  const [isFormValid, setIsFormValid] = useState(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [createProduct, createProductResponse] =
    usePostProductDetailsMutation();

  const onChangeText = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
    name: string
  ) => {
    setSchemeDetails((prevState) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
  };

  const onSelect = () => {};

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
      <Select
        label={label}
        value={value}
        name={name}
        id={name}
        key={name}
        required={required}
        inputProps={{ style: { fontSize: 13 } }}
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

  const blockTitle = (title: string) => {
    return (
      <Text style={{ ...styles.blockTitle, ...theme.fontConfig.bold }}>
        {title}
      </Text>
    );
  };

  const onSubmit = () => {
    console.log('submitting: ', schemeDetails);
    // createProduct({
    //   workspaceId: selectedPrincipal?.sellerId,
    //   body: {
    //     parentSku: '',
    //     name: '',
    //     productVariants: [],
    //     customFields: undefined,
    //     productAttributes: [],
    //   },
    // });
  };

  useEffect(() => {
    const { title, sku, pts } = schemeDetails;
    if (title && sku && pts) {
      setIsFormValid(true);
    } else {
      setIsFormValid(false);
    }
  }, [schemeDetails]);

  console.log('schemeDetails: ', schemeDetails);

  return (
    <>
      <ScrollView style={styles.container}>
        <View style={{ ...styles.block }}>
          {blockTitle('Scheme Details')}
          <View style={{ ...styles.section }}>
            {textInput({
              name: 'title',
              label: 'Product Title',
              value: schemeDetails?.title,
              required: true,
            })}
          </View>
          <View style={{ ...styles.section }}>
            {textInput({
              name: 'code',
              label: 'Scheme Code',
              value: schemeDetails?.code,
              required: true,
            })}
          </View>
        </View>

        <View style={{ ...styles.block }}>
          {blockTitle('Offer Details')}
          <View style={{ ...styles.section }}>
            {textInput({
              name: 'minQty',
              label: 'Min Qty',
              value: schemeDetails?.minQty,
              required: true,
            })}
            {textInput({
              name: 'maxQty',
              label: 'Max Qty',
              value: schemeDetails?.maxQty,
              required: true,
            })}
            {textInput({
              name: 'discount',
              label: 'Discount',
              value: schemeDetails?.discount,
              required: true,
            })}
          </View>
        </View>

        <View style={{ ...styles.block }}>
          {blockTitle('Product Details')}
          <View style={{ ...styles.section }}>
            {textInput({
              name: 'sku',
              label: 'SKU',
              value: schemeDetails?.sku,
              required: true,
            })}
          </View>
          <View style={{ ...styles.section }}>
            {textInput({
              name: 'pts',
              label: 'PTS',
              value: schemeDetails?.pts,
              required: true,
            })}
            {textInput({
              name: 'ptr',
              label: 'PTR',
              value: schemeDetails?.ptr,
            })}
          </View>
          <View style={{ ...styles.section }}>
            {textInput({
              name: 'mrp',
              label: 'MRP',
              value: schemeDetails?.mrp,
            })}
            {textInput({
              name: 'upc',
              label: 'UPC',
              value: schemeDetails?.upc,
            })}
          </View>
        </View>

        <View style={{ ...styles.block }}>
          {blockTitle('Base Unit & Pack Size')}
          <View style={{ ...styles.section }}>
            {textInput({
              name: 'uom',
              label: 'Base UoM',
              value: schemeDetails?.uom,
            })}
            {textInput({
              name: 'packSize',
              label: 'Pack Size',
              value: schemeDetails?.packSize,
            })}
          </View>

          <View style={{ ...styles.section }}>
            {textInput({
              name: 'boxQty',
              label: 'Box Qty',
              value: schemeDetails?.boxQty,
            })}
          </View>
        </View>
      </ScrollView>
      <Button
        text="Save"
        variant={isFormValid ? 'gradient' : 'plain'}
        plainColor={colors.chineseWhite.primary}
        gradientColors={Object.values(theme.gradientButton)}
        onPress={onSubmit}
        disabled={!isFormValid}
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
    borderBottomWidth: 1,
    borderBottomColor: colors.grey.color,
    paddingBottom: 15,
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
